const fs=require('fs'),http=require('http'),{DatabaseSync}=require('node:sqlite'),{timingSafeEqual}=require('crypto')
const db=new DatabaseSync(require.main===module?'nihongo.sqlite':':memory:')
const DB={prepare(sql){
 const stmt=()=>db.prepare(sql);let params=[]
 return {bind(...v){params=v;return this},first(){return stmt().get(...params)},all(){return {results:stmt().all(...params)}},run(){return stmt().run(...params)}}
},batch:stmts=>stmts.map(s=>s.run())}
crypto.subtle.timingSafeEqual=timingSafeEqual
const source=()=>fs.readFileSync(__dirname+'/Nihongo-Worker.js','utf8')
function getWorker(){
 const f=source().replace('export default {','const worker={').replace('catch{return error(\'No se pudo','catch(e){console.error(e);return error(\'No se pudo')
 return new Function(f+'\nreturn {worker,studio}')()
}
module.exports={getWorker,DB}
if(require.main===module){
 const h=http.createServer(async(req,res)=>{
 try{
 const path=req.url.split('?')[0]
 if(/^\/voz\/[0-9a-f]{14}\.mp3$/.test(path)){
  const mp3=fs.readFileSync(__dirname+path)
  res.writeHead(200,{'Content-Type':'audio/mpeg','Content-Length':mp3.length});res.end(mp3);return
 }
 let chunks=[];for await(let c of req)chunks.push(c)
 let r=await getWorker().worker.fetch(new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers,body:chunks.length?Buffer.concat(chunks):undefined}),{DB})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 }catch(e){console.log(e);res.writeHead(500);res.end('Error')}
 })
 h.listen(8796,'127.0.0.1',()=>console.log('http://127.0.0.1:8796'))

}

