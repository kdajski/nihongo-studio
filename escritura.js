// Coordenadas en longitud de arco para que la velocidad del lápiz no influya.
function sample(path,count=10){
 const lengths=[0]
 for(let i=1;i<path.length;i++)lengths.push(lengths.at(-1)+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]))
 if(!lengths.at(-1))return Array(count).fill(path[0])
 let j=1
 return Array.from({length:count},(_,i)=>{
  const d=lengths.at(-1)*(i/(count-1))
  while(j<path.length-1&&lengths[j]<d)j++
  const t=(d-lengths[j-1])/(lengths[j]-lengths[j-1]||1)
  return path[j].map((x,k)=>path[j-1][k]*(1-t)+x*t)
 })
}
function normalizeDrawing(lines){
 const pts=lines.flat(),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1])
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
 const size=Math.max(w,h,1)
 return lines.map(l=>l.map(([a,b])=>[(a-x-w/2)/(.45*size+.55*w),(b-y-h/2)/(.45*size+.55*h)]))
}
const references=Object.entries(strokes).map(([k,lines])=>[k,normalizeDrawing(lines)])
function recognize(paths){
 if(!paths.length)return []
 const ink=normalizeDrawing(paths.map(path=>sample(path))),points=ink.flat()
 function distance(a,b){return (a[0]-b[0])**2+(a[1]-b[1])**2}
 function cloud(a,b){
  let cost=0
  for(const p of a){
   let best=3
   for(const q of b)best=Math.min(best,distance(p,q))
   cost+=best
  }
  return cost/a.length
 }
 return references.map(([k,ref])=>{
  const diff=Math.abs(ink.length-ref.length)
  if(diff>Math.max(3,ink.length/3))return [k,10+diff]
  const flat=ref.flat()
  let cost=cloud(points,flat)+cloud(flat,points)+.007*diff
  if(!diff){
   let order=0
   for(let i=0;i<points.length;i++)order+=distance(points[i],flat[i])
   cost+=Math.min(.016,.16*order/points.length)
  }else cost+=.011
  return [k,cost]
 }).sort((a,b)=>a[1]-b[1]).slice(0,6).map(x=>x[0])
}
const credit='<small>Trazos adaptados de <a href="https://kanjivg.tagaini.net/" target="_blank" rel="noopener">KanjiVG</a> © Ulrich Apel · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a></small>'
function handwriting(target,free=false,pattern=''){
 const zone=$('drawing')
 zone.innerHTML='<div class="inklayout"><div><canvas id="ink" width="600" height="600" aria-label="Dibuja un kanji por vez"></canvas><div class="split"><button type="button" class="smallbtn" id="undo">Deshacer</button><small id="strokeN"></small><button type="button" id="clear" class="smallbtn">Borrar</button></div></div><div class="stack"><div><h3>Escribe un kanji</h3><p class="soft">Usa el dedo, el ratón o el lápiz. Levántalo entre trazos y elige una sugerencia.</p></div><div class="candidates" id="candidates" aria-live="polite"></div><small>Si no lo reconoce, corrige el último trazo o escríbelo con el teclado. Para compuestos añade un carácter cada vez.</small>'+credit+'</div></div>'
 const cv=$('ink'),ctx=cv.getContext('2d'),lines=[]
 let pointer=null
 function point(e){
  const r=cv.getBoundingClientRect()
  return [600*(e.clientX-r.left)/r.width,600*(e.clientY-r.top)/r.height]
 }
 function paint(){
  ctx.clearRect(0,0,600,600);ctx.lineWidth=17;ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle='#193644'
  for(const line of lines){
   ctx.beginPath();ctx.moveTo(...line[0]);ctx.lineTo(...line[0]);for(const p of line)ctx.lineTo(...p);ctx.stroke()
  }
  $('strokeN').textContent=lines.length+(lines.length===1?' trazo':' trazos')
 }
 function update(){
  paint()
  $('candidates').replaceChildren()
  for(const k of recognize(lines)){
   const b=document.createElement('button');b.type='button';b.textContent=k
   b.onclick=()=>{
    if(target.readOnly)return
    const kanaBetween=pattern[target.selectionStart+1]||''
    target.setRangeText(k+(/[ぁ-ん]/.test(kanaBetween)?kanaBetween:''),target.selectionStart,target.selectionEnd,'end')
    if(!free)target.dispatchEvent(new Event('input',{bubbles:true}))
    lines.length=0;update()
    if(free)showModel(k)
   }
   $('candidates').append(b)
  }
 }
 cv.onpointerdown=e=>{
  if(pointer!==null||target.readOnly||e.button!==0||lines.length>30)return
  e.preventDefault();pointer=e.pointerId;cv.setPointerCapture(pointer);lines.push([point(e)]);paint()
 }
 cv.onpointermove=e=>{if(pointer===e.pointerId){lines.at(-1).push(point(e));paint()}}
 cv.onpointerup=e=>{if(pointer===e.pointerId){lines.at(-1).push(point(e));pointer=null;update()}}
 cv.onpointercancel=cv.onlostpointercapture=e=>{if(pointer===e.pointerId){pointer=null;update()}}
 $('undo').onclick=()=>{if(pointer===null){lines.pop();update()}}
 $('clear').onclick=()=>{if(pointer===null){lines.length=0;update()}}
 update()
}
function showModel(k){
 const lines=strokes[k]
 if(!lines){$('model').textContent='Escribe un kanji del curso para ver el modelo.';return}
 const word=caracteres.find(x=>x.k===k)
 $('model').innerHTML='<div class="row wrap"><svg viewBox="0 0 109 109" width="150" height="150" aria-label="Modelo de '+k+'">'+lines.map((l,i)=>'<polyline pathLength="1" class="stroke" style="animation-delay:'+i*.48+'s" points="'+l.map(p=>p.join(',')).join(' ')+'"/>').join('')+'</svg><div class="stack"><h2>'+k+' · '+lines.length+' trazos</h2>'+(word?'<p>'+word.h+' · '+word.es+(word.context?' · '+word.context:'')+'</p>':'')+'<button id="again" class="smallbtn">Repetir trazado</button></div></div>'
 $('again').onclick=()=>showModel(k)
}
function writing(){
 view.innerHTML=page('手書き','Escritura a mano','Dibuja un carácter para buscarlo o selecciona uno del curso y observa el orden de los trazos.')+
 '<div class="card stack"><div class="row"><input class="full" id="inkText" placeholder="Tu texto" aria-label="Texto reconocido"><button id="erase">Vaciar</button></div><div id="drawing"></div><div class="split"><h3>Modelo de escritura</h3>'+action('Practicar de memoria','kanji','ghost')+'</div><div id="model"></div></div>'+section('Los 110 kanji')+'<div class="stack">'+grupos.map((g,i)=>'<div class="card stack"><strong>'+num(i+1)+' · '+g+'</strong><div class="filters">'+caracteres.filter(x=>x.unit===i+1).map(x=>'<button class="symbol" data-char="'+x.k+'">'+x.k+'</button>').join('')+'</div></div>').join('')+'</div>'
 handwriting($('inkText'),true);showModel('山')
 $('inkText').oninput=e=>{if(e.target.value)showModel(e.target.value.at(-1))}
 $('erase').onclick=()=>{$('inkText').value='';$('clear').click()}
 view.querySelectorAll('[data-char]').forEach(b=>b.onclick=()=>{showModel(b.dataset.char);$('clear').click();$('drawing').scrollIntoView({block:'start'})})
}
