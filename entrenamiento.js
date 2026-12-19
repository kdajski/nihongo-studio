// Las consignas dependen del tipo de tarjeta y del modo real de respuesta.
const goalForms=['la forma de diccionario (no pasado informal)','la forma て (para enlazar acciones)','la forma ない (negativa informal)','la forma た (pasado informal)','la forma cortés ます','la forma condicional たら («si…»)','la forma ても («aunque…»)']
function verbMeaning(c){
 const v=verbs[Number(c.key.slice(4).split('-')[0])]
 const meaning=vocab.find(w=>w.unit===c.unit&&w.h===v.values[4])?.es
 return meaning?' («'+primary(meaning)+'»)':''
}
function taskText(c,multi){
 const choose=multi?'Elige':'Escribe'
 switch(c.m){
  case 'verb':return 'Convierte '+c.q+verbMeaning(c)+' a '+goalForms[c.form]+'. '+choose+' solo el verbo en hiragana.'
  case 'count':return choose+' la lectura completa en hiragana. Incluye la cifra y su contador ('+counting[c.unit-1][0].split(' ').slice(0,-1).join(' ').toLowerCase()+').'
  case 'vocab':return choose+(c.rev?' la palabra en japonés, en hiragana.':' el significado de la palabra en español.')
  case 'kanji':return c.rev?(multi?'Elige la pareja correcta de lectura y kanji.':'Escribe la lectura en hiragana en la primera casilla y el kanji en la segunda.') :
   choose+' en hiragana la lectura '+(c.compound?'de la palabra completa.':'del kanji destacado.')
  case 'part':return 'Elige solo la partícula que falta para expresar la frase en español.'
  case 'contrast':return 'Elige la opción que completa el hueco con el sentido de la traducción.'
  case 'gap':return 'Escribe en japonés solo la parte que falta en ＿＿. Usa la traducción como guía.'
  case 'translation':return 'Traduce la frase completa al '+(c.rev?'japonés. Puedes usar kana o kanji.':'español. Conserva el sentido y el tiempo verbal.')
  case 'audio':return 'Escucha y escribe la frase completa en japonés. Puedes usar kana o kanji y repetir el audio.'
  case 'read':if(c.bonus)return 'Lee la frase en japonés y elige su traducción al español.'
   return 'Lee el texto en japonés y elige la respuesta a la pregunta según lo que dice.'
  case 'listen':return 'Escucha a las dos personas y elige la respuesta correcta en español.'
  case 'talk':return 'Responde a la pregunta en japonés. Expresa lo que dice la frase en español.'
  case 'scene':return choose+' en japonés tu respuesta para cumplir el objetivo de este turno.'
  case 'detect':return 'Busca el error según la traducción. Toca el fragmento incorrecto y elige su sustituto.'
  case 'visual':return 'Mira la escena y elige la frase en japonés que la describe.'
  case 'pizarra':if(!c.pieces)return 'Mira el dibujo y elige qué falta en ＿ para expresar la frase en español.'
  case 'order':return 'Toca los bloques en orden para decir la frase en japonés. Usa todas las piezas.'
  default:return c.prompt
 }
}
function verbGuide(c,exam){
 if(c.m!=='verb')return ''
 const other=verbs.find(v=>v.values[0]===(['たべます','たべる'].includes(c.q)?'よむ':'たべる'))
 return '<small class="verbGuide">'+c.prompt.split(' · ')[0]+' · '+(c.form===4?'Diccionario':'Cortés ます')+' → '+forms[c.form]+
  (exam?'':'<span>Ejemplo con otro verbo　<b lang="ja">'+other.values[c.form===4?0:4]+' → '+other.values[c.form]+'</b></span>')+'</small>'
}
function inputLabel(c){
 return {gap:'Solo el hueco en japonés',verb:'Verbo en hiragana',count:'Lectura en hiragana',kanji:'Lectura en hiragana',vocab:c.rev?'Palabra en hiragana':'Significado en español',scene:'Tu turno en japonés',talk:'Respuesta en japonés',audio:'Dictado en japonés',translation:c.rev?'Frase en japonés':'Frase en español'}[c.m]||'Respuesta'
}

const activityGroups=[
 ['Palabras y escritura',['vocab','kanji','count']],
 ['Gramática en frases',['part','gap','verb','contrast','detect']],
 ['Leer y construir',['visual','pizarra','order','read','translation']],
 ['Escuchar y conversar',['listen','audio','talk','scene']],
 ['Ponerte a prueba',['mix','exam']]
]
const samples={
 vocab:['cat','ねこ → gato'],
 kanji:['fuji','山 → やま · montaña'],
 count:['apple','3つ → みっつ'],
 part:['train','バス ＿ 行きます → で'],
 gap:['study','私は学生 ＿ 。→ です'],
 verb:['walk','Forma て · かきます → かいて'],
 contrast:['school','Escuela como destino · に o で'],
 detect:['pencil','«Soy Ana» · 私のアナです → の por は'],
 visual:['cat','Un gato en la escena → 猫がいます'],
 pizarra:['work','Soy empleado → 私は会社員です'],
 order:['sushi','すし / 食べます / を → すしを食べます'],
 read:['openBook','朝はパンを食べます。¿Qué desayuna?'],
 translation:['school','Voy a clase → 授業に行きます'],
 listen:['ear','Dos amigos quedan. ¿A qué hora?'],
 audio:['ear','Oyes «ohayō» → おはよう'],
 talk:['talk','お元気ですか → はい、元気です'],
 scene:['bag','En la tienda → これはいくらですか'],
 mix:['card','Palabras, huecos y traducción, sin reloj'],
 exam:['clock','5 temas · 20 preguntas · 15 minutos']
}
// Las lecciones de kanji y las categorías de contadores tienen su propia numeración.
const pathGroups=['Palabras','Gramática','Lectura','Diálogos','Retos']
const missions=lessons.map(({unit})=>activityGroups.flatMap(([,modes],group)=>modes.flatMap(mode=>{
 if(['count','kanji'].includes(mode))return []
 const combined=mode==='mix'||mode==='exam'
 const cards=(combined?mixedCards:pool[mode]).filter(c=>c.unit===unit&&(mode==='translation'?c.rev:!c.rev))
 return cards.length?[{mode,title:typeName(mode),group,cards,combined}]:[]
})))
// Ambas direcciones de una palabra o frase dan una sola estrella. Conserva las claves de la ruta anterior.
function starKey(c){
 if(c.m==='vocab')return c.key.slice(0,-1)+'0'
 if(c.m==='translation')return c.key.slice(0,-1)+'1'
 return c.key
}
function starKeys(p,unit,mode){
 const prefix=mode+':'+unit+':'
 return Object.keys(p.path).filter(k=>k.startsWith(prefix)).map(k=>k.slice(prefix.length))
}
function lessonSteps(unit,p){
 return missions[unit-1].map(s=>{
  const {mode,cards,combined}=s
  const won=combined?starKeys(p,unit,mode):null
  const marks=['visual','pizarra'].includes(mode)?p.seals:p.path
  const done=c=>combined?won.includes(starKey(c)):marks[starKey(c)]
  const n=Math.min(2,combined?won.length:cards.filter(done).length)
  return {...s,n,missing:cards.filter(c=>!done(c))}
 })
}
function missionProgress(unit,p){
 const steps=lessonSteps(unit,p),stars=steps.reduce((n,s)=>n+s.n,0)
 const total=steps.length*2,done=steps.filter(s=>s.n===2).length
 const next=(unit===p.last&&steps.find(s=>s.mode===p.stage&&s.n<2))||steps.find(s=>s.n<2)
 return {steps,stars,total,done,complete:stars===total,next}
}
function addPathMark(p,c,round){
 if(!c||['kanji','count'].includes(c.m))return
 const id=starKey(c),unit=c.unit
 if(['visual','pizarra'].includes(c.m))p.seals[id]=true
 else if(!p.path[id]){
  const task=missions[unit-1].find(s=>s.mode===c.m)
  if(task&&task.cards.filter(item=>p.path[starKey(item)]).length<2)p.path[id]=true
 }
 if((round==='exam'||round==='mix')&&starKeys(p,unit,round).length<2)p.path[round+':'+unit+':'+id]=true
}
function recoverPath(p){
 for(const [key,mark] of p.recent)if(mark===1)addPathMark(p,byID.get(key))
}
function missionMeter(unit,link=false){
 const {stars,total,complete}=missionProgress(unit,P)
 const meter='<span class="meterLabel">'+icon(complete?'check':'star')+(complete?'Tema completado':stars+' / '+total+' estrellas')+'</span>'+track(stars*100/total)
 return link?'<a href="#tema/'+unit+'/practica" class="missionMeter card">'+meter+'<span>Ver misiones '+icon('chev')+'</span></a>':'<div class="missionMeter">'+meter+'</div>'
}
function pathCard(unit,board=false){
 const {steps,stars,total,done,complete,next}=missionProgress(unit,P)
 const go=next?'<button class="action" data-path="'+unit+'">'+(stars?'Seguir con ':'Empezar con ')+next.title.toLowerCase()+icon('arrow')+'</button>':
  unit<25?action('Ir al tema '+num(unit+1),'tema/'+(unit+1)):action('Ver curso','curso')
 const title=complete?'¡Tema '+num(unit)+' completado!':board&&location.hash.startsWith('#tema/')?'Tus misiones':lessons[unit-1].title
 const note=complete?'¡Todas las estrellas son tuyas! Puedes repetir las misiones cuando quieras.':
  'Gana dos estrellas por misión. Acierta dos preguntas distintas de cada tipo. Los fallos no te quitan estrellas.'
 return '<section class="card routeCard'+(complete?' winner':'')+'"><div class="split"><span class="micro">Tema '+num(unit)+' · '+done+' / '+steps.length+' misiones</span><strong class="starTotal">'+icon('star')+stars+' / '+total+'</strong></div>'+
 '<h2>'+(complete?zeroPic({pic:'trophy'},unit):'')+title+'</h2>'+track(stars*100/total)+'<p>'+note+'</p>'+
 '<div class="pathLine">'+pathGroups.map((label,i)=>{
  const group=steps.filter(s=>s.group===i),pending=next?.group===i?next:group.find(s=>s.n<2),earned=group.reduce((n,s)=>n+s.n,0)
  return '<button data-path="'+unit+'" data-stage="'+(pending||group[0]).mode+'" class="'+(!pending?'solved':pending===next?'upNext':'')+'">'+zeroPic({pic:['book','pencil','openBook','talk','trophy'][i]},i+1)+'<span>'+label+'</span><small>'+(!pending?'✓ Hecho':earned+' / '+group.length*2)+'</small></button>'
 }).join('')+'</div>'+
 '<div class="row wrap">'+go+(board?action('Ver guía','tema/'+unit,'ghost'):'<button class="ghost" data-board="'+unit+'">Ver misiones '+icon('chev')+'</button>')+'</div></section>'
}
function startPath(unit,stage){
 const {steps,next}=missionProgress(unit,P),s=stage?steps.find(t=>t.mode===stage):next
 if(!s)return
 const items=s.n===2?s.cards:s.missing
 const cards=s.combined?balancedDeck(shuffle(items)):s.mode==='scene'?items:shuffle(items)
 const deck=cards.slice(0,s.n===2?2:2-s.n)
 begin(deck,{m:s.mode,path:unit,items:s.cards,rom:true,minutes:s.mode==='exam'?2:0})
}
function missionStars(n){
 return '<span class="missionStars" role="img" aria-label="'+n+' de 2 estrellas">'+[0,1].map(i=>'<span class="'+(i<n?'earned':'')+'">'+icon('star')+'</span>').join('')+'</span>'
}
function missionResult(unit,mode){
 const step=lessonSteps(unit,P).find(s=>s.mode===mode)
 return '<div class="split missionResult" role="status">'+missionStars(step.n)+'<strong>'+step.title+' · '+(step.n===2?'¡Misión cumplida!':step.n?'Te falta un acierto':'0 / 2 aciertos')+'</strong></div>'
}

function activityCards(unit=0){
 const steps=unit?lessonSteps(unit,P):[]
 const tile=m=>{
  const [,title,sub]=drills.find(t=>t[0]===m)
  const [pic,example]=samples[m],general=['exam','mix'].includes(m)
  const step=steps.find(s=>s.mode===m)
  if(unit&&!step)return ''
  const cards=step?.cards||[]
  const c=(m==='gap'&&cards.find(x=>x.focus.length>1)||m==='order'&&cards[1]||m==='translation'&&cards[2]||m==='pizarra'&&cards[3]||m==='verb'&&cards.find(x=>x.form===1)||cards[0]),href='#'+m+(unit?'/'+unit:'')
  const demo=!unit?example:general?m==='mix'?'Combina ejercicios del tema '+num(unit):'Dos preguntas del tema '+num(unit)+' · 2 min':
    m==='scene'?scenes[c.scene].goal:m==='listen'||m==='read'?c.q:m==='audio'?'Escucha y escribe · '+c.audio:
    m==='verb'?forms[c.form]+' · '+c.q+' → '+c.answer[0]:m==='visual'?c.desc+' → '+c.audio:
    m==='detect'?plain(c.q)+' → '+c.audio:m==='talk'?c.hint+' → '+c.audio:
    m==='contrast'?plain(c.q)+' · '+c.options.map(plain).join(' / '):c.pieces?c.pieces.slice().reverse().map(plain).join(' / ')+' → '+c.audio:plain(c.q)+' → '+primary(c.answer[0])
  const content='<span><strong>'+title+'</strong><small>'+(unit&&m==='exam'?'2 minutos · Corrección al final':sub)+'</small></span>'
  const exampleText='<span class="sample">'+escapeHTML(demo)+'</span>'
  if(!unit)return '<a class="card exerciseTile" href="'+href+'">'+zeroPic({pic},1)+content+icon('chev')+exampleText+'</a>'
  const {n}=step
  return '<article class="card missionTile'+(n===2?' solved':'')+'"><div class="split">'+missionStars(n)+'<small>'+(n===2?'✓ Completada':n?'Falta 1':'0 / 2')+'</small></div>'+
   '<div class="missionArt">'+(general?zeroPic({pic},1):cardPic(c,'previewScene'))+'</div>'+content+
   '<details><summary>Ver ejemplo</summary>'+exampleText+'</details>'+
   '<div class="split"><button data-path="'+unit+'" data-stage="'+m+'" aria-label="'+(n===2?'Repetir':n?'Seguir':'Jugar')+' · '+title+'">'+(n===2?'Repetir':n?'Seguir':'Jugar')+icon(n===2?'error':'arrow')+'</button>'+
   '<a href="'+href+'" class="ghost" aria-label="Configurar '+title+'">Configurar</a></div></article>'
 }
 const groups=activityGroups.map(([name,modes],i)=>{
  const list=modes.map(tile).join(''),group=steps.filter(s=>modes.includes(s.mode))
  if(!list)return ''
  if(!unit)return '<details class="card categories" '+(i===0?'open':'')+'><summary><strong>'+name+'</strong><small>'+modes.length+' tipos</small>'+icon('chev')+'</summary><div class="grid exerciseTiles">'+list+'</div></details>'
  return '<section class="missionGroup">'+section(name,'<small>'+group.filter(s=>s.n===2).length+' / '+group.length+'</small>')+'<div class="grid exerciseTiles">'+list+'</div></section>'
 }).join('')
 if(!unit)return groups
 const left=steps.filter(s=>s.n<2).length
 return '<div class="missionBoard">'+(left?'<label class="row"><input type="checkbox"> Solo misiones pendientes ('+left+')</label>':'')+groups+'</div>'
}
function exerciseTopics(){
 return '<div class="grid topicGrid">'+lessons.map(l=>{
  const {stars,total,complete}=missionProgress(l.unit,P)
  return '<a class="card topicPick" href="#ejercicios/'+l.unit+'">'+zeroPic({pic:topicArt[l.unit-1]},l.unit)+
   '<span><small>Tema '+num(l.unit)+'</small><strong>'+l.title+'</strong><small>'+(complete?'✓ Tema completado':stars+' / '+total+' estrellas')+'</small></span>'+icon('chev')+'</a>'
 }).join('')+'</div>'
}
function exercises(raw){
 const n=Number(raw),unit=Number.isInteger(n)&&lessons[n-1]?n:0
 const topics=raw==='temas'||!!unit
 const tab=(label,link,on)=>'<a href="#ejercicios'+link+'" '+(on?'aria-current="page"':'')+'>'+label+'</a>'
 view.innerHTML=page('練習','Ejercicios',topics?unit?'Cada misión del tema '+num(unit)+' vale dos estrellas.':'Elige una lección para practicar solo lo que has estudiado.':'Sigue las misiones o elige una actividad y combina los temas que quieras.')+
  '<nav class="tabs activityTabs" aria-label="Ejercicios">'+tab('Tipos de ejercicios','',!topics)+tab('Ejercicios por tema','/temas',topics)+'</nav>'+
  (unit?'<div class="split topicTools">'+action('Los 25 temas','ejercicios/temas','ghost')+(unit<25?action('Tema '+num(unit+1),'ejercicios/'+(unit+1),'ghost'):'')+'</div>'+pathCard(unit,true)+extraRounds(unit)+activityCards(unit)+questLink(unit):
  topics?exerciseTopics():compactLinks(quickCards(),shortcut('scene','talk','Diálogos','Practica situaciones reales'),toExam())+activityCards()+shortcuts(reviewTile(),examLink(),shortcut('escritura','pen','Escritura','Dibuja kanji a mano')))
}

function ankiResult({c,mark}){
 return '<article class="card split"><div><strong>'+escapeHTML(c.detail)+'</strong><small>'+(mark?'La sabía':'Para repasar')+'</small></div>'+sound(c.context||c.audio)+'</article>'
}
function drawAnki(){
 const {deck,pos}=S,c=deck[pos]
 const [word,reading,meaning]=c.detail.split('·').map(x=>x.trim())
 const now=Date.now(),days=Math.round((schedule(P.cards[c.key],1,now).due-now)/86400000)
 const goal=c.rev?'Recuerda el kanji y su lectura':'Recuerda la lectura y el significado'
 const front=c.rev?meaning:word
 const note=c.rev?c.hint:c.context?'En la palabra '+c.context:''
 view.innerHTML='<div class="session stack"><div class="split"><button class="ghost" id="quit">← Salir</button><small>Tarjetas Anki · Lección '+c.unit+'</small><strong>'+(pos+1)+' / '+deck.length+'</strong></div>'+
 track(pos*100/deck.length)+'<div class="card quiz memory"><button id="flip" aria-expanded="false" aria-controls="back"><span class="micro">'+goal+'</span><strong'+(c.rev?'':' lang="ja"')+'>'+escapeHTML(front)+'</strong><span>'+escapeHTML(note||'')+'</span><span class="reveal">'+icon('cards')+' Toca para ver la respuesta</span></button>'+
 (c.rev?'<details id="pen"><summary>Dibujar antes de girar</summary><label class="field">Tu intento<input id="sketch" autocomplete="off"></label><div id="drawing"></div><button id="compareInk" class="action">Comparar con la tarjeta</button></details>':'')+
 '<div id="back" class="stack" hidden></div></div>'+(S.settings.quick?action('Personalizar mi mazo','kanji/0/anki','ghost'):'')+'</div>'
 $('quit').onclick=()=>route()
 if(c.rev){
  handwriting($('sketch'),false,c.answer[1])
  $('compareInk').onclick=()=>$('flip').click()
 }
 $('flip').onclick=()=>{
  const back=$('back'),attempt=$('sketch')?.value.trim()
  if($('pen'))$('pen').hidden=true
  $('flip').setAttribute('aria-expanded','true')
  $('flip').hidden=true
  back.hidden=false
  back.innerHTML=cardPic(c,'mini')+'<strong lang="ja">'+escapeHTML(word)+'</strong><div class="row"><b lang="ja">'+escapeHTML(reading)+'</b>'+sound(c.audio)+bookmark(c)+'</div><h2>'+escapeHTML(meaning)+'</h2>'+
   (c.context?'<div class="row">En '+escapeHTML(c.context)+sound(c.context)+'</div>':'')+
   (attempt?'<p>Escribiste <b lang="ja">'+escapeHTML(attempt)+'</b> · '+(attempt===word?'¡Coincide!':'Compara los trazos con el modelo')+'</p>':'')+
   '<div class="ratings"><button id="again">Otra vez<small>En 10 min</small></button><button class="action" id="known">La sabía<small>En '+days+(days===1?' día':' días')+'</small></button></div>'
  $('again').focus({preventScroll:true})
  back.scrollIntoView({block:'nearest'})
  function rate(mark){
   if(S.checked||S.deck[S.pos]!==c)return
   S.checked=true
   const r={c,ans:[],mark}
   record(r);S.results.push(r);nextQuestion()
  }
  $('again').onclick=()=>rate(0)
  $('known').onclick=()=>rate(1)
 }
}
