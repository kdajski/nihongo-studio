const zeroMedal=l=>'<span class="zmedal" aria-label="'+zeroStars(P.zero[l.id])+' de 3 estrellas">'+'★'.repeat(zeroStars(P.zero[l.id]))+'<i>'+'☆'.repeat(3-zeroStars(P.zero[l.id]))+'</i></span>'
function zeroHeader(title,tip,link,label,stat){
 return '<div class="zhead"><div><span class="micro">'+stat+'</span><h1>'+title+'</h1><p>'+tip+'</p>'+action(label,link)+'</div>'+
 '<svg aria-hidden="true" viewBox="0 0 360 224" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle fill="var(--sun)" cx="177" cy="111" r="95"/><path fill="#ffffff85" d="M22 76q2-19 24-19a24 24 0 0 1 43-3q28-6 28 22ZM237 57q2-13 17-13a19 19 0 0 1 36-2q18-1 18 15Z"/><path fill="#73ad94" d="M0 225Q56 92 214 183Q311 121 361 195V225"/><path fill="#488578" d="M0 225Q164 143 360 203V225"/><use href="#ill-tree" x="257" y="77" width="93" height="128"/><use href="#ill-sensei" x="78" y="12" width="195" height="205"/><use href="#ill-flower" x="48" y="160" width="50" height="50"/><use href="#ill-flower" x="268" y="185" width="34" height="34"/></svg></div>'
}
function zeroBanner(){
 const next=zeroNext(),done=zeroLevels.filter(zeroPassed).length
 return '<a href="#cero" class="card zlink">'+zeroPic({pic:'sensei'},1)+'<div><strong>Japonés desde cero</strong><p>'+(done?done+' de '+zeroLast+' niveles · '+(next?next.title:'¡Ruta completada!'):'Aprende a leer y a presentarte con Miko, paso a paso.')+'</p></div>'+icon('arrow')+'</a>'
}
function zeroMap(){
 const next=zeroNext(),done=zeroLevels.filter(zeroPassed).length,stars=zeroLevels.reduce((s,l)=>s+zeroStars(P.zero[l.id]),0)
 const wrong=zeroErrors().length
 view.innerHTML=zeroHeader(!done?'¡Hola, soy Miko!':next?'Seguimos por aquí':'¡Ya puedes presentarte!',!done?'Vamos a leer japonés. Primero verás dibujos y letras que ya conoces. Después, prueba a jugar.':next?'Tu próxima parada es «'+next.title+'». Acierta al menos el 80 % para ganar una estrella.':'Has ganado estrellas en todas las paradas. Es hora de conocer a la clase.',next?'cero/'+next.id:'tema/1',next?done?'Seguir en el nivel '+next.id:'Empezar con las vocales':'Entrar al tema 1','Desde cero · '+done+' / '+zeroLast+' niveles · ★ '+stars)+
 '<div class="ztools">'+action('Ver las letras y dibujar','cero/tabla','ghost')+action(wrong?'Repasar '+wrong+(wrong===1?' fallo':' fallos'):'Practicar a mi ritmo','cero/repaso','ghost')+'</div>'+
 section('Tu viaje','<small>Explora cualquier parada</small>')+
 '<div class="zmap">'+zeroWorlds.map((title,i)=>{
  const levels=zeroLevels.filter(l=>l.area===i),n=levels.filter(zeroPassed).length
  return '<details class="card zworld" '+(i===(next?.area??9)?'open':'')+'><summary><span class="znumber">'+(n===levels.length?icon('check'):num(i+1))+'</span><span><span class="micro">'+(i<8?zeroScripts[+(i>=4)]:'Primeras frases')+'</span>'+title+'</span><small>'+n+' / '+levels.length+'</small>'+icon('chev')+'</summary><div class="zpath">'+levels.map(l=>
   '<a class="zstop '+(l===next?'now':'')+'" href="#cero/'+l.id+'">'+zeroPic(l,l.id)+'<span><small>Nivel '+l.id+'</small><strong>'+l.title+'</strong>'+(l.letters.length?'<span lang="ja">'+l.letters.map(v=>v.jp).slice(0,5).join(' ')+'</span>':'')+'</span>'+(l===next?'<b>'+icon('arrow')+'</b>':zeroMedal(l))+'</a>').join('')+'</div></details>'
 }).join('')+'</div><p class="zfoot">Una estrella al acertar el 80 %, dos al 90 % y tres al 100 %. Solo se guarda tu mejor resultado. '+(user?'Tu cuenta guarda el avance.':'Como invitado, el progreso se queda en este navegador.')+'</p>'
}
function zeroRomaji(){
 return '<label class="row"><input type="checkbox" id="zrom" checked> Ver rōmaji</label>'
}
function zeroLetters(l){
 return '<div class="zletters '+(l.letters[0].jp.length===2?'pairs':'')+'">'+l.letters.map(v=>'<button data-sign="'+v.jp+'" lang="ja"><b>'+v.jp+'</b><span class="zro">'+v.ro+'</span></button>').join('')+'</div>'
}
function zeroBind(){
 $('zrom').onchange=()=>view.querySelector('.zlearn').classList.toggle('noRom',!$('zrom').checked)
 for(const el of view.querySelectorAll('[data-sign]'))el.onclick=()=>{
  const jp=el.dataset.sign
  const {ro}=zeroLevels.flatMap(l=>l.letters).find(v=>v.jp===jp)
  const say=jp==='を'?'お':jp==='ヲ'?'オ':jp
  speak(say)
  const dlg=$('ztrace')
  dlg.innerHTML='<div class="split"><span class="row"><strong lang="ja">'+jp+'</strong><b class="zro">'+ro+'</b>'+sound(say)+'</span><button class="ghost" id="zclose" aria-label="Cerrar">✕</button></div><p>Repasa la forma con el dedo o el ratón. Después, oculta la guía e inténtalo de memoria.</p><div class="zpaper"><span id="zguide" lang="ja">'+jp+'</span><canvas width="640" height="640" aria-label="Espacio de dibujo libre"></canvas></div><div class="split"><label class="row"><input type="checkbox" checked id="zshow"> Guía</label><button id="zclear">Borrar</button><button class="action" id="zdone">Listo</button></div>'
  dlg.showModal()
  $('zshow').onchange=()=>$('zguide').hidden=!$('zshow').checked
  $('zclose').onclick=$('zdone').onclick=()=>dlg.close()
  const canvas=dlg.querySelector('canvas'),ctx=canvas.getContext('2d')
  ctx.strokeStyle=getComputedStyle(canvas).color;ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=17
  function pen(e){
   const b=canvas.getBoundingClientRect(),x=(e.clientX-b.x)*640/b.width,y=(e.clientY-b.y)*640/b.height
   if(e.type==='pointerdown'){canvas.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(x,y)}
   if(canvas.hasPointerCapture(e.pointerId)){ctx.lineTo(x+.1,y+.1);ctx.stroke()}
  }
  canvas.onpointerdown=canvas.onpointermove=pen
  $('zclear').onclick=()=>ctx.clearRect(0,0,640,640)
 }
}
function zeroTable(k){
 const script=+(k==='katakana')
 view.innerHTML='<div class="zlearn session stack">'+page('Taller','Las letras','Pulsa un símbolo para escucharlo y practicar su forma con el dedo. En rōmaji lees el japonés con letras latinas.')+
 '<div class="split"><div class="row">'+zeroScripts.map((s,i)=>'<a class="chip '+(i===script?'sel':'')+'" href="#cero/tabla/'+s.toLowerCase()+'">'+s+'</a>').join('')+'</div>'+zeroRomaji()+'</div>'+
 zeroLevels.filter(l=>l.script===script&&l.letters.length).map((l,i)=>([0,10,15].includes(i)?section(i===0?'Los 46 signos básicos':i===10?'Con rayitas y círculos':'Combinaciones'):'')+zeroLetters(l)).join('')+
 '<dialog id="ztrace" aria-label="Taller de trazos"></dialog>'+action('Volver al mapa','cero')+'</div>'
 zeroBind()
}
function zeroStudy(l){
 view.innerHTML='<div class="zlearn session stack"><div class="split">'+action('Mapa','cero','ghost')+zeroRomaji()+'</div><div class="card stack"><span class="micro">Nivel '+l.id+' · '+(zeroScripts[l.script]||zeroWorlds[l.area])+'</span><h1>'+l.title+'</h1><p>'+l.tip+'</p>'+
 (l.letters.length?zeroLetters(l)+'<small>'+icon('pen')+' Toca una letra para oírla y dibujarla.'+(l.id===1?' El rōmaji te enseña cómo suena con letras latinas.':'')+'</small>':'')+
 '<div class="zwords">'+l.words.map(w=>'<div class="zword">'+zeroPic(w,l.id)+'<div><strong lang="ja">'+w.jp+'</strong><b class="zro">'+w.ro+'</b><p>'+w.es+'</p></div>'+sound(w.jp)+'</div>').join('')+'</div>'+
 '<dialog id="ztrace" aria-label="Taller de trazos"></dialog></div><div class="split zstart"><small>Con un 80 % ganas ★</small><button class="action" id="zplay">Jugar '+icon('arrow')+'</button></div></div>'
 zeroBind()
 $('zplay').onclick=()=>zeroPlay(zeroQuestions(l),l)
}
function zeroReview(){
 const errors=zeroErrors(),tried=zeroLevels.filter(l=>l.id in P.zero)
 const rounds=[['Tus fallos','target',errors],['Lo que has jugado','clock',tried.flatMap(zeroQuestions)],...zeroScripts.map((s,i)=>[s,'pen',zeroLevels.filter(l=>l.script===i).flatMap(zeroQuestions)]),['Primeras frases','audio',zeroLevels.filter(l=>l.script<0).flatMap(zeroQuestions)]]
 view.innerHTML='<div class="session stack">'+page('Entrena con Miko','Repaso','Rondas de hasta diez preguntas. Los fallos desaparecen cuando aciertas y las estrellas se conservan.')+rounds.map(([s,ic,qs],i)=>'<button class="card zlink" data-round="'+i+'" '+(!qs.length?'disabled':'')+'>'+zeroPic({pic:['trophy','watch','cat','camera','friends'][i]},i+1)+'<span>'+s+'<small>'+(qs.length?Math.min(qs.length,10)+' preguntas':i?'Juega un nivel primero':'Todo al día')+'</small></span>'+icon('arrow')+'</button>').join('')+action('Volver al mapa','cero','ghost')+'</div>'
 view.querySelectorAll('[data-round]').forEach(btn=>btn.onclick=()=>zeroPlay(shuffle(rounds[+btn.dataset.round][2]).slice(0,10)))
}
function zeroPlay(deck,level){
 // Alterna leer y reconocer. El montaje final siempre se juega después de las letras.
 if(level)deck=[...shuffle(deck.filter(q=>q.mode!=='build')),...deck.filter(q=>q.mode==='build')]
 let pos=0,score=0,streak=0
 const failed=[]
 function drawZero(){
  stopSpeech();window.scrollTo(0,0)
  const {item:w,mode,options,answer,key,id}=deck[pos],l=zeroLevels[id-1]
  const build=mode==='build',read=mode==='read'
  const prompt={read:'¿Cómo se lee?',sign:'Busca el signo',meaning:'¿Qué significa?',word:'¿Cómo se escribe?',build:'Forma la palabra'}[mode]
  const clue=read||mode==='meaning'?w.jp:mode==='word'?w.es:w.ro
  const tiles=build?shuffle([...w.jp]):[]
  const used=[]
  view.innerHTML='<div class="session zgame stack"><div class="split">'+action('Salir',level?'cero/'+id:'cero/repaso','ghost')+'<b>'+(pos+1)+' / '+deck.length+'</b><small>'+streak+' seguidas</small></div>'+track(100*pos/deck.length)+
   '<div class="card stack"><span class="micro">'+(level?'Nivel '+id:'Repaso')+' · '+prompt+'</span>'+
   '<div class="zcue">'+(w.pic&&mode!=='meaning'?zeroPic(w,id):'')+'<h1 class="'+(read||mode==='sign'?'short':'')+'" lang="'+(read||mode==='meaning'?'ja':'es')+'">'+clue+'</h1>'+(read||mode==='meaning'?sound(w.jp):'')+'</div>'+
   (build?'<p>'+w.es+' · Toca las letras en orden.</p><div class="row wrap zbuild"><strong id="zmade" lang="ja"></strong><button class="ghost" id="zundo">Deshacer</button></div>':'')+
   '<div class="zopts '+(build?'ztiles':'')+'">'+(build?tiles:options).map((x,i)=>'<button data-zchoice="'+i+'">'+x+'</button>').join('')+'</div>'+
   (build?'<button id="zcheck" class="action" disabled>Comprobar</button>':'')+
   (read?'<form class="row" id="ztype"><input aria-label="Escribir en rōmaji" placeholder="O escribe en rōmaji" autocomplete="off" id="zr" required><button>Comprobar</button></form>':'')+
   '<div id="zfeedback" aria-live="polite"></div></div></div>'
  const btns=[...view.querySelectorAll('[data-zchoice]')]
  function assemble(){
   $('zmade').textContent=used.map(i=>tiles[i]).join('')+'＿'.repeat(tiles.length-used.length)
   $('zundo').disabled=!used.length
   $('zcheck').disabled=used.length!==tiles.length
   btns.forEach((b,i)=>b.disabled=used.includes(i))
  }
  let checked=false
  function reply(value){
   if(checked)return
   checked=true
   const correct=value===answer
   if(correct){score++;streak++;delete P.zeroWrong[key]}
   else{failed.push(deck[pos]);streak=0;P.zeroWrong[key]=true}
   save()
   btns.forEach((b,i)=>{
    b.disabled=true
    if(!build&&options[i]===answer)b.classList.add('zright')
    if(!build&&!correct&&options[i]===value)b.classList.add('zmiss')
   })
   if(read)$('ztype').hidden=true
   if(build){$('zundo').disabled=true;$('zcheck').hidden=true}
   const alt=l.letters.find(v=>mode==='read'?v.ro===value:v.jp===value)
   const explain=correct?'':alt?'Has elegido '+alt.jp+' ('+alt.ro+'). '+l.tip:build?'Lee de izquierda a derecha. '+[...w.jp].join(' · ')+' se lee '+w.ro+'.':l.tip
   $('zfeedback').innerHTML='<div class="zreply '+(correct?'yes':'')+'"><strong>'+(correct?(streak>=3?'¡'+streak+' seguidas!':'¡Muy bien!'):'Fíjate en la respuesta')+'</strong><div class="zword">'+zeroPic(w.pic?w:l,id)+'<div><strong lang="ja">'+w.jp+'</strong><b>'+w.ro+'</b>'+(w.es?'<p>'+w.es+'</p>':'')+'</div>'+sound(w.jp)+'</div><p>'+explain+'</p></div><button class="action" id="znext">'+(pos+1===deck.length?'Ver resultado':'Siguiente')+icon('arrow')+'</button>'
   $('znext').onclick=()=>++pos<deck.length?drawZero():endZero()
   $('znext').focus({preventScroll:true})
   $('zfeedback').scrollIntoView({block:'nearest'})
  }
  btns.forEach((b,i)=>b.onclick=()=>{if(build){used.push(i);assemble()}else reply(options[i])})
  if(build){assemble();$('zundo').onclick=()=>{used.pop();assemble()};$('zcheck').onclick=()=>reply($('zmade').textContent)}
  if(read)$('ztype').onsubmit=e=>{
   e.preventDefault()
   const v=$('zr').value.trim().toLowerCase()
   if(!v)return
   const alias={shi:['si'],chi:['ti'],tsu:['tu'],fu:['hu'],wo:['o'],ji:['zi','di'],zu:['du'],sha:['sya'],shu:['syu'],sho:['syo'],cha:['tya'],chu:['tyu'],cho:['tyo']}
   reply(alias[answer]?.includes(v)?answer:v)
  }
 }
 function endZero(){
  stopSpeech()
  const pct=Math.round(100*score/deck.length),stars=zeroStars(pct)
  if(level){P.zero[level.id]=Math.max(P.zero[level.id]||0,pct);save()}
  const next=zeroNext(),done=!next,passed=level&&zeroPassed(level)
  const follow=level&&zeroLevels[level.id]
  const target=!level?'cero/repaso':!passed?'cero/'+level.id:follow?'cero/'+follow.id:done?'tema/1':'cero/'+next.id
  view.innerHTML='<div class="session">'+zeroHeader(!level?'Repaso completado':stars?'¡Nivel superado!':'¡Otra vuelta!',!level?'Has acertado '+score+' de '+deck.length+'.':(stars?'★'.repeat(stars)+' · ':'')+pct+' % de aciertos · Tu récord es '+P.zero[level.id]+' %.',target,!level?'Volver al repaso':!passed?'Repetir nivel':follow?'Nivel '+follow.id+' · '+follow.title:done?'Empezar el tema 1':'Seguir con el nivel '+next.id,score+' de '+deck.length+' aciertos')+
   '<div class="ztools">'+action('Ver el mapa','cero','ghost')+(level&&passed? action('Mejorar mi marca','cero/'+level.id,'ghost'):'')+'</div>'+
   (failed.length?section('Para recordar','<button id="zretry">Repasar fallos</button>')+'<div class="zwords">'+failed.map(({item:w,id})=>'<div class="card zword">'+zeroPic(w.pic?w:zeroLevels[id-1],id)+'<div><strong lang="ja">'+w.jp+'</strong><b>'+w.ro+'</b>'+(w.es?'<p>'+w.es+'</p>':'')+'</div>'+sound(w.jp)+'</div>').join('')+'</div>':'')+'</div>'
  if(failed.length)$('zretry').onclick=()=>zeroPlay(failed)
  window.scrollTo(0,0)
 }
 drawZero()
}
function zeroRoute(raw,tab){
 const menu=[['','Mapa','home'],['tabla','Letras','pen'],['repaso','Repaso','cards'],['salir','Salir','arrow']]
 $('nav').innerHTML=menu.map(([k,label,ic])=>'<a class="nav '+((k||'map')===(raw==='tabla'||raw==='repaso'?raw:'map')?'active':'')+'" href="#'+(k==='salir'?'inicio':k?'cero/'+k:'cero')+'">'+icon(ic)+label+'</a>').join('')
 $('user').innerHTML=''
 if(raw==='tabla')zeroTable(tab)
 else if(raw==='repaso')zeroReview()
 else if(Number.isInteger(+raw)&&zeroLevels[+raw-1])zeroStudy(zeroLevels[+raw-1])
 else zeroMap()
}
