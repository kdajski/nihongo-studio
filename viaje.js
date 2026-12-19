const zeroMedal=l=>'<span class="zmedal" aria-label="'+zeroStars(P.zero[l.id])+' de 3 estrellas">'+'★'.repeat(zeroStars(P.zero[l.id]))+'<i>'+'☆'.repeat(3-zeroStars(P.zero[l.id]))+'</i></span>'
function zeroHeader(title,tip,link,label,stat){
 return '<div class="zhead"><div><span class="micro">'+stat+'</span><h1>'+title+'</h1><p>'+tip+'</p>'+action(label,link)+'</div>'+
 '<svg aria-hidden="true" viewBox="0 0 360 224" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle fill="var(--sun)" cx="177" cy="111" r="95"/><path fill="#ffffff85" d="M22 76q2-19 24-19a24 24 0 0 1 43-3q28-6 28 22ZM237 57q2-13 17-13a19 19 0 0 1 36-2q18-1 18 15Z"/><path fill="#73ad94" d="M0 225Q56 92 214 183Q311 121 361 195V225"/><path fill="#488578" d="M0 225Q164 143 360 203V225"/><use href="#ill-tree" x="257" y="77" width="93" height="128"/><use href="#ill-sensei" x="78" y="12" width="195" height="205"/><use href="#ill-flower" x="48" y="160" width="50" height="50"/><use href="#ill-flower" x="268" y="185" width="34" height="34"/></svg></div>'
}
function zeroRomaji(){
 return '<label class="row"><input type="checkbox" id="zrom" checked> Ver rōmaji</label>'
}
function zeroLetters(letters){
 return '<div class="zletters '+(letters[0].jp.length===2?'pairs':'')+'">'+letters.map(v=>'<button data-sign="'+v.jp+'" lang="ja"><b>'+v.jp+'</b><span class="zro">'+v.ro+'</span></button>').join('')+'</div>'
}
function zeroBind(signs){
 $('zrom').onchange=()=>view.querySelector('.zlearn').classList.toggle('noRom',!$('zrom').checked)
 for(const [i,el] of [...view.querySelectorAll('[data-sign]')].entries())el.onclick=()=>kanaPractice(signs,i)
 markKana()
}
function zeroTable(k){
 const script=+(k==='katakana')
 view.innerHTML='<div class="zlearn session stack">'+page('Taller de trazos',zeroScripts[script],'Toca una letra y pulsa «Ver orden». Después dibújala con el dedo. Un ✓ indica que ya la has escrito correctamente.')+
 '<div class="split"><div class="row">'+zeroScripts.map((s,i)=>'<a class="chip '+(i===script?'sel':'')+'" href="#cero/tabla/'+s.toLowerCase()+'">'+s+'</a>').join('')+'</div>'+zeroRomaji()+'</div><small id="zcount"></small>'+
 zeroLevels.filter(l=>l.script===script&&l.letters.length).map((l,i)=>([0,10,15].includes(i)?section(i===0?'Los 46 signos básicos':i===10?'Con rayitas y círculos':'Combinaciones'):'')+zeroLetters(l.letters)).join('')+
 section(script?'Signos pequeños y vocal larga':'Signos pequeños')+zeroLetters(smallKana[script])+
 '<dialog id="ztrace" aria-label="Taller de trazos"></dialog>'+action('Volver al mapa',zeroHome(script))+'</div>'
 zeroBind(kanaRow(script))
}
function zeroStudy(l){
 const signs=l.letters.length?l.letters:l.area<8?smallKana[+l.kata]:[]
 const parts=missionParts(l),step=parts.findIndex(p=>!partPassed(p))
 view.innerHTML='<div class="zlearn session stack"><div class="split">'+action('Mapa',islandMap(l.area),'ghost')+zeroRomaji()+'</div><div class="card stack"><span class="micro">'+islands[l.area][0]+' · Nivel '+l.number+'</span><h1>'+l.title+'</h1><p>'+l.tip+'</p>'+
 (signs.length?zeroLetters(signs)+'<small>'+icon('pen')+' Toca una letra para oírla y trazarla.'+(l.id===1?' El rōmaji muestra el sonido con letras latinas.':'')+'</small>':'')+
 (!zeroPassed(l)&&step>=0?'<button class="action launchPart" data-task="'+step+'">Jugar misión '+(step+1)+' · '+parts[step].title+icon('arrow')+'</button>':'')+
 '<div class="zwords">'+l.words.map(w=>'<div class="zword">'+zeroPic(w,l.id)+'<div><strong lang="ja">'+w.jp+'</strong><b class="zro">'+w.ro+'</b><p>'+w.es+'</p></div>'+sound(w.jp)+'</div>').join('')+'</div>'+
 '<dialog id="ztrace" aria-label="Taller de trazos"></dialog></div>'+partButtons(l,parts,signs)+(signs.length?'<small id="zcount"></small>':'')+
 '<div class="split zstart"><small>Con un 80 % superas cada misión. También puedes hacer el nivel completo de una vez.</small><button id="zplay">Jugar todo '+icon('arrow')+'</button></div></div>'
 zeroBind(signs)
 view.querySelectorAll('[data-task]').forEach(b=>b.onclick=()=>playPart(l,parts,parts[+b.dataset.task]))
 if(signs.length){
  const next=()=>signs.findIndex(v=>!P.kana[v.jp])
  const update=()=>$('inkBonus').textContent=next()<0?'✓ Todos los trazos completados':'Prueba con '+signs[next()].jp+' · Opcional'
  $('bonusInk').onclick=()=>kanaPractice(signs,Math.max(0,next()))
  $('ztrace').addEventListener('close',()=>{if($('inkBonus'))update()})
  update()
 }
 $('zplay').onclick=()=>zeroPlay(zeroQuestions(l),l)
}
function zeroReview(kata){
 const path=zeroPath(kata),errors=zeroErrors(kata),tried=path.filter(l=>l.id in P.zero)
 const rounds=[['Tus fallos','trophy',errors],['Lo que has jugado','watch',tried.flatMap(zeroQuestions)],[zeroScripts[+kata],kata?'camera':'cat',path.filter(l=>l.area<8).flatMap(zeroQuestions)]]
 if(!kata)rounds.push(['Primeras frases','friends',path.filter(l=>l.area>=8).flatMap(zeroQuestions)])
 view.innerHTML='<div class="session stack">'+page('Entrena con Miko',kata?'Repaso de katakana':'Repaso','Rondas de hasta diez preguntas. Los fallos desaparecen cuando aciertas y las estrellas se conservan.')+rounds.map(([s,pic,qs],i)=>'<button class="card zlink" data-round="'+i+'" '+(!qs.length?'disabled':'')+'>'+zeroPic({pic},i+1)+'<span>'+s+'<small>'+(qs.length?Math.min(qs.length,10)+(qs.length===1?' pregunta':' preguntas'):i?'Juega un nivel primero':'Todo al día')+'</small></span>'+icon('arrow')+'</button>').join('')+action('Volver al mapa',zeroHome(kata),'ghost')+'</div>'
 view.querySelectorAll('[data-round]').forEach(btn=>btn.onclick=()=>zeroPlay(shuffle(rounds[+btn.dataset.round][2]).slice(0,10)))
}
function zeroPlay(deck,level,game={}){
 const {area,part}=game,initial=coinTotal(P)
 const kata=zeroLevels[deck[0].id-1].kata
 // Alterna leer y reconocer. El montaje final siempre se juega después de las letras.
 if(level&&!part)deck=[...shuffle(deck.filter(q=>q.mode!=='build')),...deck.filter(q=>q.mode==='build')]
 let pos=0,score=0,streak=0
 const failed=[]
 function drawZero(){
  stopSpeech();window.scrollTo(0,0)
  const {item:w,mode,options,answer,key,id}=deck[pos],l=zeroLevels[id-1]
  const build=mode==='build',read=mode==='read'
  const prompt={read:'¿Cómo se lee?',sign:'Busca el signo',meaning:'¿Qué significa?',word:'¿Cómo se escribe?',build:'Forma la palabra'}[mode]
  const clue=read||mode==='meaning'?w.jp:mode==='word'?w.es:w.ro
  const scene=deck[pos].scene,listen=part?.kind==='sign'
  const tiles=build?shuffle([...w.jp]):[]
  const used=[]
  view.innerHTML='<div class="session zgame stack"><div class="split">'+action('Salir',level?'cero/'+id:area!==undefined?islandMap(area):zeroReviewLink(kata),'ghost')+'<b>'+(pos+1)+' / '+deck.length+'</b><small>'+streak+' seguidas</small></div>'+track(100*pos/deck.length)+
   '<div class="card stack"><span class="micro">'+(area!==undefined?islands[area][2]:part?part.title:level?'Nivel '+l.number:'Repaso')+' · '+(listen?'Audio':scene?'Elige la respuesta':prompt)+'</span>'+
   (scene?'<div class="zcue tripScene">'+zeroPic(w,id)+'<h1>'+scene+'</h1></div>':listen?
    '<div class="tripListen"><h1>¿Qué signo oyes?</h1><button class="action" data-say="'+w.jp+'">'+icon('audio')+' Volver a escuchar</button><details><summary>Ver pista en rōmaji</summary><b>'+w.ro+'</b></details></div>':
    '<div class="zcue">'+(w.pic&&mode!=='meaning'?zeroPic(w,id):'')+'<h1 class="'+(read||mode==='sign'?'short':'')+'" lang="'+(read||mode==='meaning'?'ja':'es')+'">'+clue+'</h1>'+(read||mode==='meaning'?sound(w.jp):'')+'</div>')+
   (part&&read?'<details class="tripHint"><summary>Una pista de Miko</summary><p>'+l.letters.map(v=>v.jp+' · '+v.ro).join('　')+'</p></details>':'')+
   (build?'<p>'+w.es+' · Toca las letras en orden.</p><div class="row wrap zbuild"><strong id="zmade" lang="ja"></strong><button class="ghost" id="zundo">Deshacer</button></div>':'')+
   '<div class="zopts '+(build?'ztiles':'')+'">'+(build?tiles:options).map((x,i)=>'<button data-zchoice="'+i+'">'+x+'</button>').join('')+'</div>'+
   (build?'<button id="zcheck" class="action" disabled>Comprobar</button>':'')+
   (read?'<form class="row" id="ztype"><input aria-label="Escribir en rōmaji" placeholder="O escribe en rōmaji" autocomplete="off" id="zr" required><button>Comprobar</button></form>':'')+
   '<div id="zfeedback" aria-live="polite"></div></div></div>'
  if(listen)speak(w.jp)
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
   if(listen)stopSpeech()
   const tip=view.querySelector('.tripHint')
   if(tip)tip.hidden=true
   if(correct){score++;streak++;delete P.zeroWrong[key]}
   else{failed.push(deck[pos]);streak=0;P.zeroWrong[key]=true}
   P.dates[days()]=(P.dates[days()]||0)+1
   P.mode='zero'
   if(pos+1===deck.length){
    const pct=Math.round(100*score/deck.length)
    if(area!==undefined)P.journey['w'+area]=Math.max(P.journey['w'+area]||0,score)
    else if(part)keepPart(level,part,game.parts,pct)
    else if(level)P.zero[level.id]=Math.max(P.zero[level.id]||0,pct)
   }
   save()
   btns.forEach((b,i)=>{
    b.disabled=true
    if(!build&&options[i]===answer)b.classList.add('zright')
    if(!build&&!correct&&options[i]===value)b.classList.add('zmiss')
   })
   if(read)$('ztype').hidden=true
   if(build){$('zundo').disabled=true;$('zcheck').hidden=true}
   const alt=l.letters.find(v=>mode==='read'?v.ro===value:v.jp===value)
   const explain=correct?'':scene?'Miko te da una pista. '+w.jp+' se lee '+w.ro+' y significa «'+w.es+'».':alt?'Has elegido '+alt.jp+' ('+alt.ro+'). '+l.tip:build?'Lee de izquierda a derecha. '+[...w.jp].join(' · ')+' se lee '+w.ro+'.':l.tip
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
  const gain=coinTotal(P)-initial
  if(area!==undefined)return challengeResult(area,score,gain)
  if(part)return partResult(level,game,pct,score,deck.length,gain)
  const next=zeroNext(kata),passed=level&&zeroPassed(level)
  const follow=level&&zeroPath(kata)[level.number]
  const ready=level&&canVisit(level.area)&&!hasStamp(level.area)
  const target=ready?islandTest(level.area):!level?zeroReviewLink(kata):!passed?'cero/'+level.id:follow?'cero/'+follow.id:next?'cero/'+next.id:kata?'cero':'tema/1'
  const label=ready?'Jugar el reto del mundo':!level?'Volver al repaso':!passed?'Repetir nivel':follow?'Nivel '+follow.number+' · '+follow.title:next?'Seguir con el nivel '+next.number:kata?'Volver a Desde cero':'Empezar el tema 1'
  view.innerHTML='<div class="session">'+zeroHeader(!level?'Repaso completado':stars?'¡Nivel superado!':'¡Otra vuelta!',!level?'Has acertado '+score+' de '+deck.length+'.':(stars?'★'.repeat(stars)+' · ':'')+pct+' % de aciertos · Tu récord es '+P.zero[level.id]+' %.',target,label,score+' de '+deck.length+' aciertos')+
   reward(gain,kata)+'<div class="ztools">'+action('Ver el mapa',zeroHome(kata),'ghost')+(level&&passed? action('Mejorar mi marca','cero/'+level.id,'ghost'):'')+'</div>'+
   (failed.length?section('Para recordar','<button id="zretry">Repasar fallos</button>')+'<div class="zwords">'+failed.map(({item:w,id})=>'<div class="card zword">'+zeroPic(w.pic?w:zeroLevels[id-1],id)+'<div><strong lang="ja">'+w.jp+'</strong><b>'+w.ro+'</b>'+(w.es?'<p>'+w.es+'</p>':'')+'</div>'+sound(w.jp)+'</div>').join('')+'</div>':'')+'</div>'
  if(failed.length)$('zretry').onclick=()=>zeroPlay(failed)
  window.scrollTo(0,0)
 }
 drawZero()
}
function zeroRoute(raw,tab){
 const level=Number.isInteger(+raw)&&zeroLevels[+raw-1]
 const area=Number(tab)-1,isWorld=['mundo','reto'].includes(raw)&&Number.isInteger(area)&&!!islands[area]
 const kata=level?level.kata:isWorld?routesZero[1].includes(area):raw==='katakana'||(['tabla','repaso','pasaporte','tienda'].includes(raw)&&tab==='katakana')
 const menu=[[level?islandMap(level.area):isWorld?islandMap(area):zeroHome(kata),'Mapa','home'],[kata?'cero/tabla/katakana':'cero/tabla','Letras','pen'],[zeroReviewLink(kata),'Repaso','cards'],['inicio','Salir','arrow']]
 const active=raw==='tabla'?1:raw==='repaso'?2:0
 $('nav').innerHTML=menu.map(([href,label,ic],i)=>'<a class="nav '+(i===active?'active':'')+'" '+(i===active?'aria-current="page"':'')+' href="#'+href+'">'+icon(ic)+label+'</a>').join('')
 document.querySelector('.brand').href='#'+zeroHome(kata)
 if(raw==='tienda')mikoShop(kata)
 else if(isWorld&&raw==='reto')challengePage(area)
 else if(isWorld)zeroMap(kata,area)
 else if(raw==='pasaporte')passportPage(kata)
 else if(raw==='tabla')zeroTable(tab)
 else if(raw==='repaso')zeroReview(kata)
 else if(level)zeroStudy(level)
 else zeroMap(kata)
}
