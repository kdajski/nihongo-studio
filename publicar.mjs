import {readFile} from 'node:fs/promises'
const account=process.env.CLOUDFLARE_ACCOUNT_ID?.trim()
const token=process.env.CLOUDFLARE_API_TOKEN?.trim()
const id=process.env.D1_ID?.trim()
if(!token||!/^[a-f0-9]{32}$/i.test(account)||!/^[a-f0-9-]{36}$/i.test(id))throw Error('Revisa los secretos de despliegue.')
const root='https://api.cloudflare.com/client/v4/accounts/'+account+'/workers/scripts/nihongo-studio'
async function api(path,method='GET',body){
 const headers={Authorization:'Bearer '+token}
 if(typeof body==='string')headers['Content-Type']='application/json'
 const r=await fetch(root+path,{method,headers,body,redirect:'error'})
 const data=await r.json()
 if(!r.ok||!data.success)throw Error(method+' '+path+' · HTTP '+r.status+' · '+data.errors?.map(e=>e.code+' '+e.message).join(', '))
 return data.result
}
const form=new FormData()
form.set('metadata',JSON.stringify({main_module:'worker.js',compatibility_date:'2025-11-01',bindings:[{name:'DB',type:'d1',id}]}))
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
