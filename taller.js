// El modelo y el lápiz usan la misma cuadrícula de 109 unidades.
// Comparar en el orden de escritura distingue trazos parecidos como los de シ y ツ.
function kanaFit(input,model){
 const ref=sample(model,25),ink=sample(input,25)
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
 const length=v=>v.slice(1).reduce((s,p,i)=>s+dist(p,v[i]),0)
 const len=length(ref),ratio=length(ink)/len
 const tolerance=Math.min(11,5.4+len*.088)
 const start=dist(ink[0],ref[0]),end=dist(ink.at(-1),ref.at(-1))
 let total=0,reverse=0,worst=0,dx=0,dy=0
 for(const [i,p] of ink.entries()){
  const d=dist(p,ref[i])
  total+=d*d;worst=Math.max(worst,d)
  reverse+=dist(p,ref.at(-1-i))**2
  dx+=p[0]-ref[i][0];dy+=p[1]-ref[i][1]
 }
 // Restar el desplazamiento medio permite pequeños desvíos con el dedo.
 const mean=total/ink.length
 const shape=Math.sqrt(Math.max(0,mean-(dx/ink.length)**2-(dy/ink.length)**2))
 const cost=Math.max(Math.sqrt(mean)/tolerance,worst/(tolerance*1.95),start/(tolerance*1.5),end/(tolerance*1.65),shape/Math.min(9,3+len*.075))
 const backwards=reverse<.58*total&&reverse/ink.length<tolerance**2*1.8
 return {cost,ratio,backwards,start,tolerance,ok:!backwards&&cost<=1&&ratio>=.56&&ratio<=1.58}
}
function checkKanaStroke(model,index,path){
 const expected=model[index]
 if(!expected||path.length<2)return 'short'
 const fit=kanaFit(path,expected)
 if(fit.backwards)return 'reverse'
 for(const [j,line] of model.entries()){
  if(j===index)continue
  const alt=kanaFit(path,line)
  if(alt.ok&&(!fit.ok||alt.cost<fit.cost*.65))return j>index?'order':'repeat'
 }
 if(fit.ok)return 'ok'
 if(fit.start>fit.tolerance*1.5)return 'start'
 return fit.ratio<.56?'short':fit.ratio>1.58?'long':'shape'
}
const kanaHints={
 reverse:'Va al revés. Empieza en el punto y sigue el sentido del modelo.',
 order:'Ese trazo va después. Prueba primero el que está marcado.',
 repeat:'Ya hiciste ese trazo. Sigue con el siguiente.',
 start:'Prueba a empezar más cerca del punto de salida.',
 short:'Un poco más largo. Llega al final antes de levantar el dedo.',
 long:'Prueba a parar antes. Levanta el dedo entre trazos.',
 shape:'Casi. Fíjate en la curva y en dónde termina el trazo.'
}
const smallKana=[
 [['っ','pausa','きって'],['ゃ','ya','きゃ'],['ゅ','yu','きゅ'],['ょ','yo','きょ']],
 [['ッ','pausa','ベッド'],['ャ','ya','キャ'],['ュ','yu','キュ'],['ョ','yo','キョ'],['ー','larga','ケーキ']]
].map(row=>row.map(([jp,ro,say])=>({jp,ro,say})))
function kanaRow(kata){
 return [...zeroPath(kata).flatMap(l=>l.letters),...smallKana[+kata]]
}
function kanaVoice(v){
 return v.say||v.jp
}
function kanaPractice(signs,at){
 const dlg=$('ztrace')
 let part=0,pointer=null,active=[],lines=[],failed=[],tip='',guide=true,frame=0,prize=false
 const cancel=()=>{cancelAnimationFrame(frame);frame=0}
 const close=()=>{cancel();stopSpeech()}
 dlg.onclose=close
 function open(){
  cancel()
  const v=signs[at],jp=v.jp[part],model=kanaStrokes[jp],n=model.length
  const say=kanaVoice(v)
  const next=at+1<signs.length?signs[at+1]:null
  const pair=v.jp.length===2,more=part+1<v.jp.length
  const caption=pair?'Signo '+(part+1)+' de 2 · '+jp:v.say?'En '+say:'Escritura'
  lines=[];active=[];failed=[];tip='';pointer=null;prize=false
  const points=line=>line.map(p=>p.join(',')).join(' ')
  const thumb=i=>'<svg aria-hidden="true" viewBox="0 0 109 109">'+model.map((line,j)=>'<polyline class="'+(j===i?'now':j<i?'before':'after')+'" points="'+points(line)+'"/>').join('')+'<circle cx="'+model[i][0][0]+'" cy="'+model[i][0][1]+'" r="6"/></svg>'
  dlg.innerHTML='<div class="split ztop"><div class="row"><strong lang="ja">'+v.jp+'</strong><b class="zro">'+v.ro+'</b>'+sound(say)+'</div><button class="ghost" id="zclose" aria-label="Cerrar">✕</button></div>'+
   '<div class="split zsub"><small>'+caption+'</small><button class="ghost" id="zplayInk">▷ Ver orden</button></div>'+
   '<div class="zsteps" id="zsteps">'+model.map((_,i)=>'<button aria-label="Ver trazo '+(i+1)+'" type="button" data-step="'+i+'"><span>'+(i+1)+'</span>'+thumb(i)+'</button>').join('')+'</div>'+
   '<div class="zpaper"><svg id="zguide" viewBox="0 0 109 109" aria-hidden="true"></svg><canvas width="640" height="640" aria-label="Practicar '+jp+' en '+n+' trazos"></canvas></div>'+
   '<div class="split zsub"><label class="row"><input type="checkbox" id="zshow" '+(guide?'checked':'')+'> Guía</label><button class="ghost" id="zundoInk">Deshacer</button><button class="ghost" id="zclear">Borrar</button></div>'+
   '<div id="zresult" role="status"></div><div class="row zbuttons"><button id="zdone">Cerrar</button><button class="action" id="zadvance" hidden></button></div>'+credit
  if(!dlg.open)dlg.showModal()
  dlg.scrollTop=0
  speak(say)
  const canvas=dlg.querySelector('canvas'),ctx=canvas.getContext('2d')
  const board=$('zguide'),steps=$('zsteps'),result=$('zresult'),advance=$('zadvance')
  const style=getComputedStyle(canvas),color=name=>style.getPropertyValue('--'+name).trim()
  ctx.setTransform(640/109,0,0,640/109,0,0)
  ctx.lineWidth=4.2;ctx.lineJoin=ctx.lineCap='round'
  function paint(){
   ctx.clearRect(0,0,109,109)
   for(const path of [...lines,failed,active]){
    if(!path.length)continue
    ctx.strokeStyle=color(path===failed?'red':path===active?'ink':'green')
    ctx.beginPath();ctx.moveTo(...path[0]);ctx.lineTo(...path[0])
    for(const p of path)ctx.lineTo(...p)
    ctx.stroke()
   }
  }
  function guideAt(i){
   board.innerHTML=model.map((line,j)=>'<polyline class="'+(j===i?'target':j<i?'past':'after')+'" points="'+points(line)+'"/>').join('')+
    (model[i]?'<circle r="3.6" cx="'+model[i][0][0]+'" cy="'+model[i][0][1]+'"/>':'')
   for(const b of steps.children)b.setAttribute('aria-current',String(+b.dataset.step===i))
  }
  function update(){
   cancel()
   const i=lines.length,finished=i===n
   steps.hidden=!guide
   board.style.visibility=guide?'visible':'hidden'
   guideAt(i);paint()
   $('zundoInk').disabled=!i&&!failed.length
   $('zclear').disabled=!i&&!failed.length
   result.className=finished?'passed':tip?'retry':''
   const explanation=tip?(guide?tip:'Repite este trazo. Activa la guía para ver dónde empieza y cómo se hace.'):
    i?'¡Bien! Levanta el dedo entre trazos.':guide?'Empieza en el punto. Levanta el dedo al terminar cada trazo.':'Escribe de memoria, un trazo cada vez.'
   result.innerHTML=finished?'<b>✓ '+jp+' correcto</b> '+(more?'Ahora toca el signo pequeño.':'¡Has completado '+v.jp+'!'+(prize?' +1 moneda':'')):
    '<b>Trazo '+(i+1)+' de '+n+'</b> '+explanation
   advance.hidden=!finished
   if(finished)advance.textContent=more?'Seguir con '+v.jp[part+1]:next?'Siguiente · '+next.jp:'Terminar'
  }
  function play(start=0,single=false){
   if(pointer!==null)return
   cancel()
   $('zplayInk').textContent='Detener'
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   let i=start,t0
   function tick(t){
    if(!dlg.open||!dlg.isConnected)return
    if(t0===undefined){
     t0=t;guideAt(i);board.style.visibility='visible';canvas.style.opacity=0
     const path=document.createElementNS('http://www.w3.org/2000/svg','polyline')
     path.setAttribute('points',points(model[i]))
     path.setAttribute('pathLength','1')
     path.setAttribute('class','demo')
     path.style.strokeDasharray='1'
     board.append(path)
     result.className=''
     result.innerHTML='<b>Trazo '+(i+1)+' de '+n+'</b> '+(i===0?'Observa dónde empieza.':'Continúa en este sentido.')
    }
    const elapsed=t-t0,ms=Math.min(1450,420+model[i].length*15)
    board.lastElementChild.style.strokeDashoffset=reduced?0:1-Math.min(elapsed/ms,1)
    if(elapsed>ms+360){
     if(single||++i===n){restore();return}
     t0=undefined
    }
    frame=requestAnimationFrame(tick)
   }
   tick(performance.now())
  }
  function restore(){
   canvas.style.opacity=1
   $('zplayInk').textContent='▷ Ver orden'
   update()
  }
  $('zplayInk').onclick=()=>frame?restore():play()
  for(const btn of steps.children)btn.onclick=()=>play(+btn.dataset.step,true)
  $('zshow').onchange=e=>{guide=e.target.checked;tip='';failed=[];restore()}
  $('zclose').onclick=$('zdone').onclick=()=>{close();dlg.close()}
  $('zclear').onclick=()=>{if(pointer===null){lines=[];failed=[];tip='';restore()}}
  $('zundoInk').onclick=()=>{if(pointer===null){if(!failed.length)lines.pop();failed=[];tip='';restore()}}
  advance.onclick=()=>{
   if(more)part++
   else if(next){at++;part=0}
   else return dlg.close()
   open()
  }
  function point(e){
   const b=canvas.getBoundingClientRect()
   return [109*(e.clientX-b.left)/b.width,109*(e.clientY-b.top)/b.height]
  }
  canvas.onpointerdown=e=>{
   if(frame)restore()
   if(pointer!==null||lines.length===n||e.button!==0)return
   e.preventDefault();pointer=e.pointerId;canvas.setPointerCapture(pointer)
   failed=[];tip='';active=[point(e)];paint()
  }
  canvas.onpointermove=e=>{
   if(pointer!==e.pointerId)return
   active.push(point(e));paint()
  }
  canvas.onpointercancel=canvas.onlostpointercapture=e=>{
   if(pointer===e.pointerId){pointer=null;active=[];update()}
  }
  canvas.onpointerup=e=>{
   if(pointer!==e.pointerId)return
   pointer=null;active.push(point(e))
   const verdict=checkKanaStroke(model,lines.length,active)
   if(verdict==='ok'){
    lines.push(active)
    if(lines.length===n&&!more&&!P.kana[v.jp]){
     P.kana[v.jp]=true;prize=true;save()
     markKana()
    }
   }else{failed=active;tip=kanaHints[verdict]}
   active=[];update()
  }
  restore()
 }
 open()
}
function markKana(){
 const buttons=[...view.querySelectorAll('[data-sign]')]
 let count=0
 for(const btn of buttons){
  const done=!!P.kana[btn.dataset.sign]
  btn.classList.toggle('mastered',done)
  if(done)count++
 }
 if($('zcount'))$('zcount').textContent=count+' / '+buttons.length+' practicados'
}
