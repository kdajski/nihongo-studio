// Entrada alternativa de Nihongo Studio. Solo se publica esta carpeta en Cloudflare Pages.
const publicOrigin='https://nihongo-studio-kd.pages.dev'
const studioOrigin='https://nihongo-studio.konraddajski.workers.dev'

export default {
 async fetch(request,env){
  const url=new URL(request.url)
  const {pathname}=url
  const post=request.method==='POST'
  const audio=/^\/voz\/[a-f0-9]{14}\.mp3$/.test(pathname)
  if(url.origin!==publicOrigin)return new Response('Dirección no disponible',{status:404})
  if(post){
   // Validar el origen real antes de enviar la petición al dominio principal.
   if(!/^\/api\/(login|register|logout|save)$/.test(pathname)||
      request.headers.get('Origin')!==publicOrigin||
      request.headers.get('Content-Type')?.split(';')[0]!=='application/json'){
    return new Response('Solicitud inválida',{status:403})
   }
  }else if(!['GET','HEAD'].includes(request.method)||(!audio&&pathname!=='/'&&pathname!=='/favicon.ico')){
   return new Response(null,{status:404})
  }
  const headers=new Headers()
  if(post){
   headers.set('Origin',studioOrigin)
   headers.set('Content-Type','application/json')
  }
  if(audio){
   for(const name of ['Range','If-Range','If-None-Match','If-Modified-Since']){
    if(request.headers.has(name))headers.set(name,request.headers.get(name))
   }
  }else{
   const session=request.headers.get('Cookie')?.split(/;\s*/).find(c=>/^__Host-nihongo=[a-f0-9]{64}$/.test(c))
   if(session)headers.set('Cookie',session)
  }
  const method=post?'POST':audio?request.method:'GET'
  const target=new Request(studioOrigin+pathname+(audio?url.search:''),{
   method,headers,body:post?request.body:null,redirect:'manual'
  })
  const response=await (env.STUDIO?env.STUDIO.fetch(target):fetch(target))
  if(response.status>=300&&response.status<400&&response.status!==304){
   return new Response('Servicio no disponible',{status:502})
  }
  const result=new Response(request.method==='HEAD'?null:response.body,response)
  if(!audio)result.headers.set('Cache-Control','private, no-store')
  result.headers.set('X-Robots-Tag','noindex')
  return result
 }
}
