const assert=require('node:assert/strict')
const fs=require('node:fs')
const {getWorker,DB}=require('./local.cjs')
const {worker,login}=getWorker()
const project=login?'lnd':'nihongo'
const base='https://'+project+'-studio.konraddajski.workers.dev'
const backup='https://'+project+'-studio-kd.pages.dev'
const original=request=>worker.fetch(request,{DB})
const source=fs.readFileSync(__dirname+'/pages/_worker.js','utf8')
const pages=new Function('fetch','Request',source.replace('export default {','return {'))(
 request=>{
  assert.equal(new URL(request.url).origin,base)
  assert.ok(!request.headers.get('cookie')?.includes('irrelevant'))
  return original(request)
 },
 class extends Request {constructor(url,init){super(url,{...init,duplex:'half'})}}
)
const send=(host,path='',data,token='',origin=host)=>{
 const req=new Request(host+'/'+path,{headers:{Origin:origin,Cookie:'irrelevant=1; '+token,'Content-Type':'application/json'},method:data?'POST':'GET',body:data?JSON.stringify(data):undefined})
 return host===base?original(req):pages.fetch(req,{})
}
const check=async()=>{
 if(login){
  const line=login.match(/const accountHost=.*?;/)[0]
  const scope=new Function('location',line+'return accountHost')
  for(const url of [base,backup])assert.equal(scope(new URL(url)),new URL(base).host)
  assert.equal(scope(new URL('http://localhost:8787')),'localhost:8787')
  assert.ok(login.includes("'LND:v1:'+accountHost+':'"))
 }
 const credentials={name:'LocalMirror',proof:'a'.repeat(64)}
 assert.equal((await send(backup,'api/register',credentials,'','https://other.invalid')).status,403)
 assert.equal((await send(backup,'/unexpected')).status,404)
 assert.equal((await send(backup,'api/register',credentials)).status,200)
 const auth=async host=>{
  const res=await send(host,'api/login',credentials)
  assert.equal(res.status,200)
  const cookie=res.headers.get('set-cookie')
  assert.ok(cookie.startsWith('__Host-'+project+'=')&&cookie.includes('HttpOnly')&&cookie.includes('Secure'))
  return cookie.split(';')[0]
 }
 const a=await auth(base),b=await auth(backup)
 assert.notEqual(a,b)
 const marker=project==='lnd'?{draft:{sample:'testMirror'}}:{known:{'山':true}}
 const entry={id:1,version:0,progress:{last:12,...marker}}
 for(const [from,to,x,y] of [[base,backup,a,b],[backup,base,b,a]]){
  assert.equal((await send(from,'api/save',entry,x)).status,200)
  const page=await send(to,'',null,y)
  assert.match(page.headers.get('cache-control'),/no-store/)
  const text=await page.text()
  assert.ok(text.includes(JSON.stringify(JSON.stringify(entry.progress))))
  assert.equal((await send(to,'api/save',entry,y)).status,409)
  entry.version++;entry.progress.last++
 }
 assert.equal((await send(backup,'api/logout',{},b)).status,200)
 assert.equal((await send(backup,'api/save',entry,b)).status,401)
 console.log(project,'Pages y Worker comparten cuenta, protegen el origen y sincronizan en ambos sentidos')
}
check().catch(e=>{console.error(e);process.exitCode=1})
