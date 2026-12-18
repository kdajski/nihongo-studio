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
  case 'read':return 'Lee el texto en japonés y elige la respuesta a la pregunta según lo que dice.'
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
const pathSteps=[['vocab','Palabras'],['visual','Dibujos'],['order','Ordenar'],['translation','Traducir']]
function lessonSteps(unit,p){
 return pathSteps.map(([mode,title])=>{
  const cards=pool[mode].filter(c=>c.unit===unit&&(mode==='translation'?c.rev:!c.rev))
  const done=c=>mode==='visual'?p.seals[c.key]:p.path[c.key]
  const n=Math.min(2,cards.filter(done).length)
  return {mode,title,n,missing:cards.filter(c=>!done(c)),cards}
 })
}
function addPathMark(p,c){
 if(!['vocab','order','translation'].includes(c.m)||!!c.rev!==(c.m==='translation'))return
 if(!p.path[c.key]&&lessonSteps(c.unit,p).find(s=>s.mode===c.m).n<2)p.path[c.key]=true
}
function pathCard(unit){
 const steps=lessonSteps(unit,P),total=steps.reduce((n,s)=>n+s.n,0)
 const next=steps.find(s=>s.n<2)
 const go=next?'<button class="action" data-path="'+unit+'">'+(total?'Seguir con ':'Empezar con ')+next.title.toLowerCase()+icon('arrow')+'</button>':
  unit<25?action('Ir al tema '+num(unit+1),'ejercicios/'+(unit+1)):action('Repasar errores','errores')
 return '<section class="card routeCard"><div class="split"><span class="micro">'+(next?'Ruta recomendada':'¡Ruta completada!')+' · Tema '+num(unit)+'</span><b>'+total+' / 8</b></div>'+
 '<h2>'+lessons[unit-1].title+'</h2><p>Consigue dos aciertos distintos en cada paso. Puedes empezar por cualquiera.</p>'+
 '<div class="pathLine">'+steps.map((s,i)=>'<button data-path="'+unit+'" data-stage="'+i+'" class="'+(s.n===2?'solved':s===next?'upNext':'')+'">'+zeroPic({pic:['book','cat','card','talk'][i]},i+1)+'<span>'+s.title+'</span><small>'+(s.n===2?'✓ Hecho':s.n+' / 2')+'</small></button>').join('')+'</div>'+
 '<div class="row wrap">'+go+action('Ver guía','tema/'+unit,'ghost')+'</div></section>'
}
function startPath(unit,stage){
 const steps=lessonSteps(unit,P),s=steps[stage]||steps.find(t=>t.n<2)
 if(!s)return
 if(P.last!==unit){P.last=unit;save()}
 const deck=s.n===2?shuffle(s.cards).slice(0,2):s.missing.slice(0,2-s.n)
 begin(deck,{m:s.mode,path:unit,items:s.cards,rom:true})
}

function activityCards(unit=0){
 const tile=m=>{
  const [,title,sub]=drills.find(t=>t[0]===m)
  const [pic,example]=samples[m],general=['exam','mix'].includes(m)
  if(unit&&['kanji','count'].includes(m))return ''
  const cards=unit?(general?mixedCards:pool[m]).filter(c=>c.unit===unit):[]
  if(unit&&!cards.length)return ''
  const c=(m==='gap'&&cards.find(x=>x.focus.length>1)||m==='order'&&cards[1]||m==='translation'&&cards[4]||m==='pizarra'&&cards[3]||m==='verb'&&cards.find(x=>x.form===1)||cards[0]),href='#'+m+(unit?'/'+unit:'')
  const demo=!unit?example:general?m==='mix'?'Combina ejercicios del tema '+num(unit):'Simulacro solo del tema '+num(unit):
    m==='scene'?scenes[c.scene].goal:m==='listen'||m==='read'?c.q:m==='audio'?'Escucha y escribe · '+c.audio:
    m==='verb'?forms[c.form]+' · '+c.q+' → '+c.answer[0]:m==='visual'?c.desc+' → '+c.audio:
    m==='detect'?plain(c.q)+' → '+c.audio:m==='talk'?c.hint+' → '+c.audio:
    m==='contrast'?plain(c.q)+' · '+c.options.map(plain).join(' / '):c.pieces?c.pieces.slice().reverse().map(plain).join(' / ')+' → '+c.audio:plain(c.q)+' → '+primary(c.answer[0])
  return '<a class="card exerciseTile" href="'+href+'">'+(unit&&!general?cardPic(c,'previewScene'):zeroPic({pic},1))+
   '<span><strong>'+title+'</strong><small>'+sub+'</small></span>'+icon('chev')+
   '<span class="sample">'+escapeHTML(demo)+'</span></a>'
 }
 return activityGroups.map(([name,modes])=>{
  const list=modes.map(tile).join('')
  return list?section(name)+'<div class="grid exerciseTiles">'+list+'</div>':''
 }).join('')
}
function exerciseTopics(){
 return '<div class="grid topicGrid">'+lessons.map(l=>{
  const total=lessonSteps(l.unit,P).reduce((n,s)=>n+s.n,0)
  return '<a class="card topicPick" href="#ejercicios/'+l.unit+'">'+zeroPic({pic:['me','bag','yen','clock','train','meal','gift','home','heart','under','n3','fast','swim','window','camera','wash','note','piano','fuji','friends','thought','mom','turn','help','umbrella'][l.unit-1]},l.unit)+
   '<span><small>Tema '+num(l.unit)+'</small><strong>'+l.title+'</strong><small>'+(total===8?'✓ Ruta completada':total+' / 8 en la ruta')+'</small></span>'+icon('chev')+'</a>'
 }).join('')+'</div>'
}
function exercises(raw){
 const n=Number(raw),unit=Number.isInteger(n)&&lessons[n-1]?n:0
 const topics=raw==='temas'||!!unit
 if(unit&&P.last!==unit){P.last=unit;save()}
 const tab=(label,link,on)=>'<a href="#ejercicios'+link+'" '+(on?'aria-current="page"':'')+'>'+label+'</a>'
 view.innerHTML=page('練習','Ejercicios',topics?unit?'Aquí tienes las actividades del tema '+num(unit)+' y una ruta para empezar.':'Elige una lección para practicar solo lo que has estudiado.':'Sigue la ruta corta o elige una actividad y combina los temas que quieras.')+
  '<nav class="tabs activityTabs" aria-label="Ejercicios">'+tab('Tipos de ejercicios','',!topics)+tab('Ejercicios por tema','/temas',topics)+'</nav>'+
  (unit?'<div class="split topicTools">'+action('Los 25 temas','ejercicios/temas','ghost')+(unit<25?action('Tema '+num(unit+1),'ejercicios/'+(unit+1),'ghost'):'')+'</div>'+pathCard(unit)+questLink(unit)+activityCards(unit):
  topics?exerciseTopics():pathCard(P.last)+activityCards()+section('Para repasar')+'<div class="row wrap">'+action('Plan del profesor','profesor','ghost')+action('Kanji pendientes','repaso','ghost')+action('Mis errores','errores','ghost')+'</div>')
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
 '<div id="back" class="stack" hidden></div></div></div>'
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
  back.innerHTML=cardPic(c,'mini')+'<strong lang="ja">'+escapeHTML(word)+'</strong><div class="row"><b lang="ja">'+escapeHTML(reading)+'</b>'+sound(c.audio)+'</div><h2>'+escapeHTML(meaning)+'</h2>'+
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
