// Se mantiene la numeración de siempre en las URL y en los datos de las cuentas.
const worlds=['Primeros encuentros','Un día en Japón','La vida en la ciudad','Experiencias y planes','Conversaciones cotidianas']
const worldUnits=i=>lessons.slice((i-1)*5,i*5)
const worldPics=['train','home','town','fuji','talk']
const wordList=[...pool.vocab,...pool.kanji,...pool.translation].filter(c=>!c.rev)
const favoriteCard=c=>c&&['kanji','vocab','translation'].includes(c.m)?byID.get(c.key.slice(0,-1)+'0'):null
const topicArt=['me','bag','yen','clock','train','meal','gift','home','heart','under','n3','fast','swim','window','camera','wash','note','piano','fuji','friends','thought','mom','turn','help','umbrella']
const courseModes=['course','zero','exam']
const dateIndex=date=>Math.floor(Date.parse(date+'T00:00:00Z')/86400000)
function streaks(dates,today){
 const active=Object.keys(dates).filter(k=>dates[k]>0).map(dateIndex).filter(n=>Number.isFinite(n)&&n<=dateIndex(today)).sort((a,b)=>a-b)
 let best=0,current=0,last
 for(const d of active){
  current=last===d-1?current+1:1
  best=Math.max(best,current)
  last=d
 }
 return {best,current:last>=dateIndex(today)-1?current:0}
}
function trophies(p,today){
 const {best}=streaks(p.dates,today)
 const topics=lessons.filter(l=>missionProgress(l.unit,p).complete).length
 const games=Object.values(p.worlds).filter(v=>v>=4).length
 return [
  ['Primer paso','Responde una pregunta','walk',Object.values(p.dates).some(n=>n>0)],
  ['En marcha','Estudia tres días seguidos','fire',best>=3],
  ['Semana redonda','Estudia siete días seguidos','sun',best>=7],
  ['Primera cima','Completa un tema','fuji',topics>=1],
  ['Explorador','Supera el reto de un mundo','trophy',games>=1],
  ['Dominio del curso','Completa los 25 temas y los cinco retos','stamp',topics===25&&games===5],
  ['A por el diez','Consigue al menos el 90 % en un simulacro de 10 preguntas o más','diary',!!p.examMedal||p.exam.some(e=>e.n>=10&&e.score/e.n>=.9)],
  ['Lector de kana','Supera los 29 niveles de la ruta inicial','sensei',zeroPath().every(z=>p.zero[z.id]>=80)]
 ]
}
function startingMode(p){
 if(courseModes.includes(p.mode))return p.mode
 if(p.recent.length||Object.keys(p.cards).length||Object.keys(p.seen).length||Object.keys(p.path).length||p.last!==1)return 'course'
 if(Object.keys(p.zero).length||Object.keys(p.kana).length)return 'zero'
 return Object.keys(p.dates).length?'course':''
}
function worldDeck(i){
 return worldUnits(i).map(l=>{
  const list=mixedCards.filter(c=>c.unit===l.unit)
  return list[Math.floor(Math.random()*list.length)]
 })
}
function revisionDay(plan,today){
 const left=dateIndex(plan.date)-dateIndex(today)
 const elapsed=Math.max(0,dateIndex(today)-dateIndex(plan.start))
 const n=plan.units.length
 const count=left<=1?n:Math.min(n,Math.max(1,Math.ceil(n/Math.max(1,left+elapsed-1))))
 const units=Array.from({length:count},(_,i)=>plan.units[(i+(count===n?0:elapsed*count))%n])
 return {left,units}
}
function revisionCards(p,today){
 const {units}=revisionDay(p.calendar,today)
 const count=Math.max(10,units.length)
 const choices=units.map(unit=>{
  const list=shuffle(mixedCards.filter(c=>c.unit===unit))
  return list.sort((a,b)=>(p.wrong[b.key]||0)-(p.wrong[a.key]||0))
 })
 return Array.from({length:count},(_,i)=>choices[i%choices.length].shift()).filter(Boolean)
}
const grammarNorm=s=>norm(plain(s)).replace(/[〜～~*・]/g,'')
function grammarMatches(l,q){
 const g=guides[l.unit-1]
 const keys=[l.pattern,l.title,l.explain,l.note,g.goal,...g.steps.flat(),...l.examples.map(e=>e.jp)]
 const term=grammarNorm(q)
 if(/^\d+$/.test(term))return l.unit===Number(term)
 return keys.some(k=>k&&grammarNorm(k).includes(term))
}

function shortcut(href,pic,title,copy,button=''){
 const tag=button?'button':'a'
 return '<'+tag+' class="card shortcut" '+(button?'data-do="'+button+'"':'href="#'+href+'"')+'>'+zeroPic({pic},1)+
  '<span><strong>'+title+'</strong><small>'+copy+'</small></span>'+icon('chev')+'</'+tag+'>'
}
const shortcutRow=(cards,style)=>'<div class="grid shortcutGrid '+style+'">'+cards.join('')+'</div>'
const shortcuts=(...cards)=>shortcutRow(cards,'')
const compactLinks=(...cards)=>shortcutRow(cards,'compact')
const quickCards=()=>shortcut('','fuji','Kanji rápido','5 tarjetas · Kanji → lectura','quick')
const toExam=()=>shortcut('exam','clock','Simulacro','Elige temas y dificultad')
const fromZero=()=>shortcut('cero','sensei','Desde cero','Hiragana, katakana y trazos')
const examLink=()=>shortcut('plan','diary','Examen próximo',P.calendar?'Revisar mi calendario':'Organiza el estudio por días')
const openBook=()=>shortcut('gramatica','openBook','Gramática','Busca una estructura o una duda')
function reviewTile(){
 const due=pending().length,errors=missed().length
 return shortcut('profesor','diary','Repaso de hoy',errors||due?errors+(errors===1?' error':' errores')+' · '+due+(due===1?' kanji pendiente':' kanji pendientes'):'Practica con tu profesor personal')
}
function hero(tag,title,copy,cta){
 return '<div class="hero daily">'+art+'<div><span class="micro">'+tag+'</span><h1>'+title+'</h1><p>'+copy+'</p>'+cta+'</div></div>'
}
function nextButton(label,name){return '<button class="action" data-do="'+name+'">'+label+icon('arrow')+'</button>'}
function followTopic(unit,mode=''){
 P.last=unit;P.stage=mode;P.mode='course';save()
}
function welcome(){
 view.innerHTML=hero('はじめまして · Bienvenida','¿Por dónde empezamos?','Puedes cambiar de ruta cuando quieras.','')+
 shortcuts(shortcut('','sensei','Empiezo desde cero','Conoce a Miko y aprende las vocales','beginner'),
 shortcut('curso/elegir','openBook','Ya estudio japonés','Elige tu tema entre las 25 lecciones'),
 shortcut('plan','clock','Tengo un examen','Prepara un plan a tu medida'))+
 (user||localOnly?'':'<p class="welcomeNote">¿Ya tienes cuenta? <button class="ghost" data-do="account">Entra y recupera tu progreso</button></p>')
}
function home(){
 const mode=startingMode(P)
 if(!mode)return welcome()
 const progress=missionProgress(P.last,P),step=progress.next,l=lessons[P.last-1]
 const plan=P.calendar&&revisionDay(P.calendar,days())
 const count=P.dates[days()]||0,streak=streaks(P.dates,days()).current
 const z=nextJourney(false)
 let top,link='tema/'+P.last+'/practica',meter='Tema '+num(P.last)+' · '+progress.stars+' de '+progress.total+' estrellas'
 if(mode==='zero'&&z){
  top=hero(z.level?'Desde cero · Nivel '+z.level.number:'Desde cero · Reto del mundo',z.title,z.level?.number===1?'Aprende あ・い・う・え・お con Miko.':z.level?'Sigue jugando para conseguir el sello de este mundo.':'Resuelve cuatro de cinco situaciones para ganar tu sello.',action('Seguir con Miko',z.link))
  link='cero';meter=zeroPath().filter(zeroPassed).length+' de 29 niveles'
 }else if(mode==='exam'&&plan&&plan.left>=0){
  const done=P.calendar.done===days()
  top=hero(examCountdown(plan.left),done?'¡Ronda de hoy completada!':'Prepara tu examen',
   (plan.units.length===1?'Tema ':'Temas ')+plan.units.map(num).join(', ')+(done?' · Puedes repetir la ronda o probar un simulacro.':' · Empieza por lo que más te cuesta.'),
   done?nextButton('Probar simulacro · 15 min','trial'):nextButton('Empezar mi ronda','revision'))
  meter='Examen · '+formatDate(P.calendar.date);link='plan'
 }else if(step){
  const guidance=step.n?'Te falta un acierto. ':progress.stars?'Gana dos estrellas en esta misión. ':''
  const cta=!progress.stars&&!P.stage? action('Estudiar el tema','tema/'+l.unit):'<button class="action" data-path="'+P.last+'" data-stage="'+step.mode+'">'+(step.n?'Ganar la segunda estrella':'Empezar misión')+icon('arrow')+'</button>'
  const started=progress.stars||P.stage
  top=hero('Tema '+num(l.unit)+' · '+(started?l.title:'Mundo '+Math.ceil(l.unit/5)),started?step.title:l.title,
   guidance+(started?drills.find(d=>d[0]===step.mode)[2]+'.':guides[l.unit-1].goal),cta)
 }else{
  const next=lessons.find(x=>x.unit>P.last&&!completed(x.unit))||lessons.find(x=>!completed(x.unit))
  top=hero('Tema '+num(l.unit)+' · '+l.title,'¡Tema completado!',next?'Siguiente parada · '+next.title:'Has ganado todas las estrellas del curso.',next?'<button class="action" data-follow="'+next.unit+'">Empezar tema '+num(next.unit)+icon('arrow')+'</button>':action('Ver mis logros','progreso'))
 }
 const zero=mode==='zero'&&z
 view.innerHTML=top+'<section class="todayGrid"><div class="card"><div class="split"><h3>Tu objetivo de hoy</h3><b>'+count+' / '+P.goal+'</b></div>'+track(100*count/P.goal)+
 '<div class="split"><small>'+meter+'</small>'+action(link==='cero'?'Ver mapa':link==='plan'?'Ver plan':'Ver misiones',link,'ghost')+'</div></div>'+
 (zero?shortcut('cero/repaso','diary','Repasar con Miko','Letras y palabras que ya has visto'):reviewTile())+'</section>'+
 section('Atajos','<a class="streak" href="#progreso">'+icon('star')+streak+(streak===1?' día':' días')+' de racha</a>')+
 (zero?shortcuts(shortcut('cero/tabla','pencil','Letras y trazos','Practica a mano'),shortcut('cero/katakana','book','Katakana','Ruta opcional'),shortcut('curso/elegir','school','Pasar al curso','Elegir tema')):
 shortcuts(quickCards(),shortcut('curso','openBook','Consultar otro tema','Sin perder tu misión actual'),toExam()))+
 '<div class="row wrap todayLinks">'+(zero?wallet(false):'')+action('Cambiar mi ruta','empezar','ghost')+(P.calendar&&link!=='plan'?action('Mi examen','plan','ghost'):'')+action('Mi diccionario','diccionario','ghost')+'</div>'
}
function morePage(){
 view.innerHTML=page('Nihongo Studio','Más','Tus herramientas, resultados y preferencias.')+
 shortcuts(fromZero(),shortcut('cero/tienda','sensei','Tienda de Miko',coins(P)+' monedas · Mi armario'),shortcut('escritura','pencil','Escritura a mano','Dibuja y reconoce kanji'),shortcut('kanji','card','Kanji','Mazos, Anki y escritura'),
 openBook(),shortcut('diccionario','book','Mi diccionario','Palabras, kanji y expresiones'),shortcut('scene','talk','Diálogos','Practica en situaciones reales'),
 toExam(),examLink(),shortcut('progreso','trophy','Progreso','Rachas, logros y resultados'),
 shortcut('ayuda','help','Ayuda','Cómo estudiar y resolver dudas'),shortcut('empezar','map','Cambiar mi ruta','Desde cero, curso o examen'))+
 section('Preferencias')+'<div class="row wrap">'+nextButton('Audio','soundPrefs')+nextButton('Colores','theme')+nextButton('Mi cuenta','account')+'</div>'
}
function quickKanji(){
 const available=pool.kanji.filter(c=>!c.rev)
 const priority=c=>P.cards[c.key]?.due<=Date.now()?0:!P.cards[c.key]?1:2
 const deck=shuffle(available).sort((a,b)=>priority(a)-priority(b)||a.unit-b.unit).slice(0,5)
 begin(deck,{m:'kanji',anki:true,items:available,rom:true,quick:true})
}
function badges(){
 const today=days(),{best,current}=streaks(P.dates,today)
 const achievements=trophies(P,today)
 return section('Tus logros','<b>'+achievements.filter(t=>t[3]).length+' / '+achievements.length+'</b>')+
 '<p>Racha actual · '+current+(current===1?' día':' días')+'　 Mejor racha · '+best+(best===1?' día':' días')+'</p>'+
 '<div class="grid shortcutGrid">'+achievements.map(([title,desc,pic,won])=>'<div class="card shortcut '+(won?'unlocked':'locked')+'">'+zeroPic({pic},1)+'<span><strong>'+title+'</strong><small>'+desc+'</small><small>'+(won?'✓ Conseguido':'Pendiente')+'</small></span></div>').join('')+'</div>'
}
function worldsPage(pick){
 const progress=lessons.map(l=>missionProgress(l.unit,P))
 const stars=progress.reduce((n,t)=>n+t.stars,0),total=progress.reduce((n,t)=>n+t.total,0)
 const current=Math.ceil(P.last/5)
 view.innerHTML=page(progress.filter(t=>t.complete).length+' / 25 temas · '+stars+' / '+total+' estrellas',pick?'Elige tu tema':'Curso',
 pick?'Elige dónde quieres empezar. Podrás cambiarlo cuando quieras.':'Explora los cinco mundos sin perder tu misión actual.')+
 (pick?'':compactLinks(shortcut('tema/'+P.last+'/practica',topicArt[P.last-1],'Tema '+num(P.last)+' · Misiones',lessons[P.last-1].title),fromZero(),openBook()))+
 '<div class="split course-tools"><input type="search" placeholder="Número, tema o gramática" aria-label="Buscar en el curso" id="searchCourse"><label class="row"><input id="unread" type="checkbox"> Solo pendientes</label></div><div class="stack" id="courseList"></div>'
 function filter(){
  const q=norm($('searchCourse').value).replace(/^tema(?=\d+$)/,'')
  $('courseList').innerHTML=worlds.map((title,i)=>{
   const w=i+1,list=worldUnits(w)
   const visible=list.filter(l=>(!$('unread').checked||!progress[l.unit-1].complete)&&(!q||grammarMatches(l,q)))
   if(!visible.length)return ''
   const won=P.worlds[w]>=4,count=list.filter(l=>progress[l.unit-1].complete).length
   return '<details class="card world" '+(q||$('unread').checked||current===w?'open':'')+'><summary>'+zeroPic({pic:worldPics[i]},w)+'<span><small>Mundo '+w+' · Temas '+num(w*5-4)+'–'+num(w*5)+'</small><strong>'+title+'</strong><small>'+count+' / 5 temas'+(won?' · ✓ Reto superado':'')+'</small></span>'+icon('chev')+'</summary>'+
    (pick?'<div class="grid shortcutGrid">'+visible.map(l=>'<button class="card shortcut" data-follow="'+l.unit+'">'+zeroPic({pic:topicArt[l.unit-1]},l.unit)+'<span><strong>'+num(l.unit)+' · '+l.title+'</strong><small>'+rich(l.pattern)+'</small></span>'+icon('chev')+'</button>').join('')+'</div>':lessonGrid(visible))+
    (pick?'':'<div class="split worldEnd"><div><strong>Reto del mundo '+w+'</strong><small>Una pregunta por tema · Consigue 4 de 5'+(P.worlds[w]!==undefined?' · Récord '+P.worlds[w]+'/5':'')+'</small></div><button class="action" data-world="'+w+'">'+(won?'Repetir':'Jugar')+icon('arrow')+'</button></div>')+'</details>'
  }).join('')||'<p role="status">No hay temas con esos filtros.</p>'
 }
 $('searchCourse').oninput=$('unread').onchange=filter;filter()
}

function bookmark(c){
 const item=favoriteCard(c)
 if(!item)return ''
 const saved=!!P.favorites[item.key],label=saved?'Quitar del diccionario':'Guardar en mi diccionario'
 return '<button type="button" class="bookmark" data-fav="'+escapeHTML(item.key)+'" aria-label="'+label+'" title="'+label+'" aria-pressed="'+saved+'">'+icon('star')+'</button>'
}
function dictionary(){
 const names={vocab:'Palabras',kanji:'Kanji',translation:'Expresiones'}
 view.innerHTML=page('ことば · Biblioteca','Mi diccionario','Pulsa la estrella para guardar palabras, kanji y expresiones. También puedes hacerlo en el curso y al corregir tus respuestas.')+
 '<div class="card stack"><div class="row wrap libraryTools"><input id="lookup" type="search" placeholder="Busca en español o japonés" aria-label="Buscar en el diccionario"><select id="category" aria-label="Tipo de ficha"><option value="">Todo</option>'+Object.entries(names).map(([m,title])=>'<option value="'+m+'">'+title+'</option>').join('')+'</select></div>'+
 '<div class="split"><label class="row"><input type="checkbox" id="savedOnly"> Solo guardados</label><button class="action" data-do="practiceSaved" id="practiceSaved"></button></div></div>'+
 '<div class="split section"><h2 id="matches" aria-live="polite"></h2><small id="saveCount"></small></div><div class="card glossary" id="definitions"></div><button id="loadMore" class="full">Ver más</button>'
 let limit=20
 function filter(){
  const q=norm(kana($('lookup').value)),m=$('category').value
  const match=wordList.filter(c=>(!m||m===c.m)&&(!$('savedOnly').checked||P.favorites[c.key])&&(!q||norm(kana([c.detail,c.q,c.syn?.join(' '),c.context].join(' '))).includes(q)))
  const total=Object.keys(P.favorites).length
  $('matches').textContent=match.length+(match.length===1?' resultado':' resultados')
  $('saveCount').textContent=total+(total===1?' ficha guardada':' fichas guardadas')
  $('practiceSaved').disabled=!total
  $('practiceSaved').textContent='Practicar guardados'+(total?' · '+Math.min(total,10):'')
  $('definitions').innerHTML=match.slice(0,limit).map(c=>'<div class="vrow entry">'+cardPic(c,'mini')+'<div><a class="source" href="#'+(c.m==='kanji'?'kanji/'+c.unit:'tema/'+c.unit+(c.m==='vocab'?'/vocabulario':'/ejemplos'))+'">'+courseLabel(c)+'</a><strong lang="ja">'+ruby(c.q)+(c.m==='kanji'?' · '+c.audio:'')+'</strong><p>'+(c.m==='kanji'?c.detail.split('·').at(-1)+(c.context?' · '+c.context:''):[...c.answer,...(c.syn||[])].join(' · '))+'</p></div><div class="entryButtons">'+answerSound(c)+bookmark(c)+'</div></div>').join('')||
  '<p>'+(total||!$('savedOnly').checked?'No hay coincidencias. Prueba otra búsqueda.':'Guarda tu primera ficha con la estrella. Desmarca «Solo guardados» para explorar el diccionario.')+'</p>'
  $('loadMore').hidden=match.length<=limit
 }
 for(const id of ['lookup','category','savedOnly'])$(id).oninput=()=>{limit=20;filter()}
 $('loadMore').onclick=()=>{limit+=20;filter()}
 $('definitions').onchange=filter
 filter()
}
function grammar(){
 view.innerHTML=page('文法 · Curso','Gramática','Busca una estructura, una palabra clave o un número de tema.')+
 '<input type="search" id="grammarQuery" aria-label="Buscar en gramática" placeholder="Ej. permiso, てもいいです, pasado…"><div class="row wrap tools">'+['は','に','で','てください','permiso','condicional'].map(s=>'<button data-term="'+s+'">'+s+'</button>').join('')+'</div><p role="status" id="grammarCount"></p><div class="stack" id="grammarResults"></div>'
 function show(){
  const q=$('grammarQuery').value
  const found=lessons.filter(l=>grammarMatches(l,q))
  $('grammarCount').textContent=found.length+(found.length===1?' tema':' temas')
  $('grammarResults').innerHTML=found.map(l=>{
   const e=l.examples.find(e=>grammarNorm(e.jp).includes(grammarNorm(q)))||l.examples[0]
   return '<article class="card stack"><div class="split"><span class="micro">Tema '+num(l.unit)+' · '+l.title+'</span>'+action('Ver guía','tema/'+l.unit,'ghost')+'</div><h2 lang="ja">'+rich(l.pattern)+'</h2><p>'+rich(l.explain)+'</p><div class="split sampleSentence"><div><b lang="ja">'+ruby(e.jp)+'</b><p>'+e.es+'</p></div>'+sound(plain(e.jp))+'</div><div class="row wrap">'+action('Probar con huecos','gap/'+l.unit,'ghost')+action('Ver misiones','tema/'+l.unit+'/practica','ghost')+'</div></article>'
  }).join('')||'<p>Prueba con otra forma o con el número del tema.</p>'
 }
 $('grammarQuery').oninput=show
 view.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>{$('grammarQuery').value=b.dataset.term;show()})
 show()
}

const formatDate=iso=>new Date(iso+'T00:00:00Z').toLocaleDateString('es-ES',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'})
const examCountdown=n=>n<0?'El examen ya pasó':n===0?'Hoy es el examen':n===1?'Mañana es el examen':'Faltan '+n+' días para el examen'
function examPlanPage(){
 const plan=P.calendar,today=days(),left=plan?revisionDay(plan,today).left:-1
 const picked=new Set(plan?.units||[P.last])
 const calendar=plan&&left>=0?'<section class="card stack studyDays"><h2>'+examCountdown(left)+'</h2><p>Empieza por los errores de los temas de hoy. La víspera repasarás todos los temas elegidos.</p>'+
  '<div class="row wrap">'+nextButton(plan.done===today?'Repetir mi ronda':'Empezar mi ronda','revision')+'<button data-do="trial">Simulacro de 15 min</button></div>'+
  Array.from({length:Math.min(7,left+1)},(_,i)=>{
   const date=new Date((dateIndex(today)+i)*86400000).toISOString().slice(0,10)
   const {units}=revisionDay(plan,date)
   return '<div class="split"><b>'+(i?'':plan.done===today?'✓ Hoy · ':'Hoy · ')+formatDate(date)+'</b><span>'+(date===plan.date?'Examen · ':'')+(units.length===1?'Tema ':'Temas ')+units.map(num).join(', ')+'</span></div>'
  }).join('')+(left>=7?'<small>Próximos 7 días · Examen el '+formatDate(plan.date)+'</small>':'')+
  '</section>':''
 view.innerHTML=page('試験 · Calendario','Mi examen',plan&&left<0?'El examen ya pasó. Puedes cambiar la fecha o quitar el plan.':'Reparte los temas entre los días disponibles y practica a tu ritmo.')+calendar+
 '<form class="card stack" id="planForm"><h2>'+(plan?'Ajustar mi plan':'Preparar mi plan')+'</h2><label class="field">Fecha del examen<input id="examDate" type="date" min="'+today+'" max="9999-12-31" required value="'+(plan&&left>=0?plan.date:'')+'"></label><div class="split"><strong>Temas del examen</strong><button type="button" id="allUnits">Seleccionar todos</button></div><div class="pickTopics">'+
 lessons.map(l=>'<button type="button" title="'+l.title+'" aria-label="Tema '+num(l.unit)+' · '+l.title+'" data-unit="'+l.unit+'">'+num(l.unit)+'</button>').join('')+'</div><small id="pickedCount" role="status"></small><div class="row wrap"><button class="action" id="planSave">Guardar y usar en Hoy</button>'+(plan?'<button type="button" data-do="unplan">Quitar plan</button>':'')+'</div></form>'+action('Solo quiero un simulacro','exam','ghost')
 function update(){
  view.querySelectorAll('[data-unit]').forEach(b=>b.setAttribute('aria-pressed',String(picked.has(+b.dataset.unit))))
  $('allUnits').textContent=picked.size===25?'Quitar todos':'Seleccionar todos'
  $('pickedCount').textContent=picked.size===1?lessons[[...picked][0]-1].title:picked.size?picked.size+' temas seleccionados':'Elige al menos un tema.'
  $('planSave').disabled=!picked.size
 }
 view.querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>{
  const n=+b.dataset.unit
  if(picked.has(n))picked.delete(n);else picked.add(n)
  update()
 })
 $('allUnits').onclick=()=>{if(picked.size===25)picked.clear();else lessons.forEach(l=>picked.add(l.unit));update()}
 $('planForm').onsubmit=e=>{
  e.preventDefault()
  const date=$('examDate').value,units=[...picked].sort((a,b)=>a-b)
  if(date<days()||!units.length)return toast('Revisa la fecha y los temas.')
  const unchanged=plan&&plan.date===date&&String(plan.units)===String(units)
  P.calendar=unchanged?plan:{date,units,start:days()};P.mode='exam';save();route()
 }
 update()
}
function studyClick(e){
 const b=e.target.closest('button')
 if(!b)return
 const {fav,world,follow,do:task}=b.dataset
 if(b.dataset.roundtype)return playChallenge(+b.dataset.lesson,b.dataset.roundtype)
 if(fav){
  if(P.favorites[fav])delete P.favorites[fav];else P.favorites[fav]=true
  save()
  if($('definitions'))$('definitions').dispatchEvent(new Event('change'))
  else b.outerHTML=bookmark(byID.get(fav))
  return
 }
 if(follow){
  followTopic(+follow)
  if(location.hash.split('/').slice(0,2).join('/')==='#tema/'+follow)route()
  else location.hash='tema/'+follow
 }
 if(world)begin(worldDeck(+world),{m:'world',world:+world,items:mixedCards,rom:true})
 if(task==='beginner'){P.mode='zero';save();location.hash='cero'}
 if(task==='quick')quickKanji()
 if(task==='practiceSaved'){
  const items=wordList.filter(c=>P.favorites[c.key])
  begin(shuffle(items).slice(0,10),{items,m:'saved',rom:true})
 }
 if(task==='unplan'){P.calendar=null;if(P.mode==='exam')P.mode='course';save();route()}
 if(task==='revision'&&P.calendar)begin(revisionCards(P,days()),{m:'revision',day:days(),items:mixedCards,rom:true})
 if(task==='trial'&&P.calendar){
  const items=mixedCards.filter(c=>P.calendar.units.includes(c.unit))
  begin(blockDeck(shuffle(items)).slice(0,Math.max(15,P.calendar.units.length)),{m:'exam',minutes:15,items,rom:true})
 }
 if(['soundPrefs','theme','account'].includes(task))$(task).click()
}
