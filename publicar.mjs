import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
const account=process.env.CLOUDFLARE_ACCOUNT_ID?.trim()
const token=process.env.CLOUDFLARE_API_TOKEN?.trim()
const id=process.env.D1_ID?.trim()
if(!token||!/^[a-f0-9]{32}$/i.test(account)||!/^[a-f0-9-]{36}$/i.test(id))throw Error('Revisa los secretos de despliegue.')
const root='https://api.cloudflare.com/client/v4/accounts/'+account+'/workers/scripts/nihongo-studio'
async function api(path,method='GET',body,uploadToken){
 const headers={Authorization:'Bearer '+(uploadToken||token)}
 if(typeof body==='string')headers['Content-Type']='application/json'
 const r=await fetch((uploadToken?root.split('/scripts/')[0]:root)+path,{method,headers,body,redirect:'error'})
 const data=await r.json()
 if(!r.ok||!data.success)throw Error(method+' '+path+' · HTTP '+r.status+' · '+data.errors?.map(e=>e.code+' '+e.message).join(', '))
 return data.result
}
async function uploadAudio(){
 const manifest={},blobs=new Map()
 for(const name of new Set(Object.values(JSON.parse(await readFile('voz.json','utf8'))))){
  if(!/^[a-f0-9]{14}$/.test(name))throw Error('Nombre de audio inválido')
  const path='voz/'+name+'.mp3',bytes=await readFile(path)
  const hash=createHash('sha256').update(bytes).digest('hex').slice(0,32)
  blobs.set(hash,bytes)
  manifest['/'+path]={hash,size:bytes.length}
 }
 const {jwt,buckets}=await api('/assets-upload-session','POST',JSON.stringify({manifest}))
 if(!jwt||!Array.isArray(buckets))throw Error('No se pudo preparar el audio')
 if(!buckets.length)return {jwt}
 let completion
 for(const hashes of buckets){
  const files=new FormData()
  for(const hash of hashes)files.set(hash,new Blob([blobs.get(hash).toString('base64')],{type:'audio/mpeg'}),hash)
  const result=await api('/assets/upload?base64=true','POST',files,jwt)
  if(result.jwt)completion=result.jwt
 }
 if(!completion)throw Error('Faltan archivos de voz')
 return {jwt:completion}
}
const assets=await uploadAudio()
const form=new FormData()
form.set('metadata',JSON.stringify({assets,main_module:'worker.js',compatibility_date:'2025-11-01',bindings:[{name:'DB',type:'d1',id}]}))
form.set('worker.js',new Blob([await readFile('Nihongo-Worker.js')],{type:'application/javascript+module'}),'worker.js')
await api('','PUT',form)
const current=await api('/settings')
if(!current.bindings?.some(b=>b.type==='d1'&&b.name==='DB'&&b.id===id))throw Error('Comprueba la vinculación DB.')
if(!(await api('/subdomain')).enabled)await api('/subdomain','POST',JSON.stringify({enabled:true,previews_enabled:false}))
// Comprobar la respuesta anónima exacta sin enviar las credenciales de Cloudflare al sitio.
const site='https://nihongo-studio.konraddajski.workers.dev/'
const expected=(await readFile('Nihongo-Studio.html','utf8')).replace('/*ACCOUNT*/null','null')
let result='Sin respuesta'
for(let attempt=0;attempt<15;attempt++){
 if(attempt)await new Promise(resolve=>setTimeout(resolve,4000))
 try{
  const response=await fetch(site,{redirect:'error',signal:AbortSignal.timeout(6000)})
  if(response.ok&&await response.text()===expected){result='OK';break}
  result=response.ok?'Se sigue recibiendo otra versión':'HTTP '+response.status
 }catch{result='No se pudo acceder al sitio'}
}
if(result!=='OK')throw Error('No se pudo verificar el despliegue. '+result)
console.log('Nihongo Studio publicado con DB y HTML verificado en',site,process.env.GITHUB_SHA||'local')
