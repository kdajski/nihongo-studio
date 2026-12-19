const art=/*ART*/
const user=/*ACCOUNT*/null
const $=id=>document.getElementById(id)
const view=$('view')
document.body.insertAdjacentHTML('afterbegin',dibujos.defs)
const lessonPic=(unit,i,style='')=>dibujos.scene(dibujos.guidesArt[unit-1][i],unit,'',style)
const cardPic=(c,style='')=>dibujos.scene(dibujos.of(c),c.unit,c.desc||'',style)
function exercisePic(c,exam){
 if(exam)return ''
 if(c.m==='visual'||c.m==='pizarra')return cardPic(c,'picturePrompt')
 const optional=['vocab','audio','listen','kanji','verb','count','read'].includes(c.m)
 const pic=cardPic(c,'exercisePic')
 return optional?'<details class="pictureHint"><summary>Ver pista visual</summary>'+pic+'</details>':pic
}
const sceneVoice=(scene,reply=false)=>[2,4].includes(scene)?reply?'D':'C':reply?'B':'A'
const clips=/*CLIPS*/
function comparePictures(unit){
 const cards=pool.visual.filter(c=>c.unit===unit)
 const panel=(c,i)=>'<div class="comparePic" data-panel="'+i+'" '+(i?'hidden':'')+'>'+cardPic(c)+
  '<div class="split"><b lang="ja">'+ruby(c.options[i%3])+'</b>'+sound(c.audio)+'</div><p>'+escapeHTML(c.desc)+'</p></div>'
 return '<section class="card comparePics"><h2>Mira qué cambia</h2><div class="row">'+cards.map((c,i)=>
  '<button class="chip" data-picture="'+i+'" aria-pressed="'+(i===0)+'">Escena '+(i+1)+'</button>').join('')+
  '</div><div aria-live="polite">'+cards.map(panel).join('')+'</div></section>'
}
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
 star:'M12 2l3 6.5 7 .9-5 5 .9 7-5.9-3.5L6 21.4l1-7-5-5 7-.9Z',
 palette:'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3.7 2 2 0 0 1 1-3.7h3a3 3 0 0 0 3-3C21 6.5 17 3 12 3ZM7 12h.2M10 8h.2M15 8h.2',
 home:'M3 11 12 3l9 8v10h-6v-7H9v7H3z',book:'M12 6Q6 3 2 5v15q4-2 10 1 6-3 10-1V5q-5-2-10 1v15',
 cards:'M5 18l-3-1L6 3l12 3m-9 3h12v13H9zM12 13h6m-6 4h3',pen:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
 chart:'M4 21V10m8 11V3m8 18V7',error:'M4 8a9 9 0 1 1-1 7M4 3v5h5m3 0v5l3 2',
 target:'M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4 9-9m-4 0v4h4',
 exam:'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6',user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0',
 arrow:'M4 12h16m-7-7 7 7-7 7',chev:'M9 5l7 7-7 7',audio:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14',
 help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.1',
 check:'M4 12l5 5L20 6',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2'
}
const icon=n=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'
const navigation=[['inicio','Hoy','home'],['curso','Curso','book'],['ejercicios','Ejercicios','pen'],['profesor','Repaso','target'],['mas','Más','user']]
const action=(text,target,style='action')=>'<a class="'+style+'" href="#'+target+'">'+text+icon('arrow')+'</a>'
const page=(tag,title,sub)=>'<div class="page"><span class="micro">'+tag+'</span><h1>'+title+'</h1><p>'+sub+'</p></div>'
const section=(title,extra='')=>'<div class="section split"><h2>'+title+'</h2>'+extra+'</div>'
const track=p=>'<div class="track"><i style="width:'+Math.min(100,p)+'%"></i></div>'
const days=()=>{const d=new Date();return [d.getFullYear(),num(d.getMonth()+1),num(d.getDate())].join('-')}
let P={easy:false,known:{},extra:{},owned:{},look:{},journey:{},mode:'',stage:'',favorites:{},worlds:{},calendar:null,examMedal:false,path:{},kana:{},zero:{},zeroWrong:{},seals:{},last:1,goal:15,seen:{},cards:{},wrong:{},stats:{},dates:{},exam:[],recent:[],furigana:true}
let localOnly=location.protocol==='file:',notice,timer,S,saving=false,dirty=false,blocked=false
try{Object.assign(P,JSON.parse(user?user.progress:localStorage.getItem('nihongo_guest_v2')||'{}'))}catch{blocked=true}
recoverPath(P)
applyLook()
$('easy').onclick=toggleReading
updateReading()
const completed=unit=>missionProgress(unit,P).complete
function toast(msg){$('toast').textContent=msg;clearTimeout(notice);notice=setTimeout(()=>$('toast').textContent='',4000)}
async function post(path,payload){
 const r=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:path==='save'&&JSON.stringify(payload).length<30000})
 const data=await r.json()
 if(!r.ok)throw Error(data.error||'No se pudo guardar.')
 return data
}
async function save(){
 if(!user){try{localStorage.setItem('nihongo_guest_v2',JSON.stringify(P))}catch{toast('El navegador no permite guardar el progreso.')};return}
 dirty=true
 if(blocked||saving)return
 saving=true
 $('sync').textContent='Guardando…'
 try{
  while(dirty){
   dirty=false
   const data=await post('save',{id:user.id,progress:P,version:user.version})
   user.version=data.version
  }
  $('sync').textContent='Guardado'
 }catch(e){blocked=true;$('sync').textContent='Sin guardar';toast(e.message+' Abre tu perfil para exportar.')}
 finally{saving=false}
}
window.addEventListener('beforeunload',e=>{if(user&&(blocked||saving)||examRunning()){e.preventDefault();e.returnValue=''}})
function profile(){
 const dialog=$('modal')
 dialog.innerHTML='<div class="split"><h2>'+(user?escapeHTML(user.name):'Tu cuenta')+'</h2><button class="ghost" id="close" aria-label="Cerrar">✕</button></div><br><div class="stack">'+(user?
 '<p>Tu progreso se guarda en tu cuenta. Si cambias de dispositivo, entra con el mismo usuario.</p><button id="export">Exportar progreso</button><button id="logout">Cerrar sesión</button>':
 localOnly?'<p>La versión descargada guarda el progreso en este navegador. Las cuentas están disponibles en la web.</p>':
 '<p>Entra para guardar el progreso en la nube. El registro copia tu progreso de invitado.</p><form id="auth" class="stack"><label class="field">Usuario<input required maxlength="24" pattern="[a-zA-Z0-9_\\-]{3,24}" title="Entre 3 y 24 letras sin tildes, números, guiones o guiones bajos" autocomplete="username" id="name"></label><label class="field">Contraseña<input id="pass" type="password" required autocomplete="current-password"></label><small>Usa una contraseña única. No hay recuperación por correo.</small><button class="action full" value="login">Iniciar sesión</button><button value="register">Crear cuenta</button></form>')+'<div class="err" role="alert" id="msg"></div></div>'
 $('close').onclick=()=>dialog.close();dialog.showModal()
 if(user){
  $('export').onclick=()=>{const a=document.createElement('a');a.download='nihongo-progreso.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(P)]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
  $('logout').onclick=async()=>{if(examRunning()){if(!leaveExam())return;route()}if(saving)return toast('Espera al guardado.');if(blocked&&!confirm('Hay cambios sin guardar. ¿Cerrar sesión de todos modos?'))return;try{await post('logout',{});blocked=false;location.reload()}catch(e){$('msg').textContent=e.message}}
 }else if(!localOnly)$('auth').onsubmit=async e=>{
  e.preventDefault()
  if(examRunning()){if(!leaveExam())return;route()}
  const name=$('name').value,op=e.submitter?.value||'login',enc=new TextEncoder()
  const lock=busy=>e.target.querySelectorAll('button').forEach(b=>b.disabled=busy)
  lock(true);$('msg').textContent='Un momento…'
  try{
   const key=await crypto.subtle.importKey('raw',enc.encode($('pass').value),'PBKDF2',false,['deriveBits'])
   const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('nihongo-v1:'+name.toLowerCase()),iterations:600000},key,256)
   const proof=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
   await post(op,{name,proof,...(op==='register'?{progress:P}:{})})
   location.reload()
  }catch(err){lock(false);$('msg').textContent=err.message}
 }
}
$('account').onclick=profile
const palettes={momiji:'Momiji · Arce',matcha:'Matcha · Té verde',fuji:'Fuji · Azul',sakura:'Sakura · Cerezo',yoru:'Yoru · Noche'}
function setPalette(key){
 const root=document.documentElement
 root.dataset.palette=Object.hasOwn(palettes,key)?key:'momiji'
 document.querySelector('meta[name="theme-color"]').content=getComputedStyle(root).getPropertyValue('--paper').trim()
 $('palettes').querySelectorAll('button[data-palette]').forEach(b=>b.setAttribute('aria-pressed',String(root.dataset.palette===b.dataset.palette)))
}
let savedPalette
try{savedPalette=localStorage.getItem('nihongo_palette')}catch{}
setPalette(savedPalette)
$('theme').innerHTML=icon('palette')+'<span>Colores</span>'
$('theme').onclick=()=>{
 const dlg=$('palettes')
 dlg.innerHTML='<div class="split"><h2 id="paletteTitle">Paleta de colores</h2><button class="ghost" aria-label="Cerrar" id="closePalette">✕</button></div><p>Elige una para verla al instante. Se guarda en este navegador.</p>'+
 Object.entries(palettes).map(([k,name])=>'<button class="palette" data-palette="'+k+'"><span aria-hidden="true"><i></i><i></i><i></i><i></i></span>'+name+icon('check')+'</button>').join('')+'<button class="action full" id="applyPalette">Listo</button>'
 setPalette(document.documentElement.dataset.palette)
 dlg.querySelectorAll('.palette').forEach(b=>b.onclick=()=>{
  setPalette(b.dataset.palette)
  try{localStorage.setItem('nihongo_palette',b.dataset.palette)}catch{toast('El navegador no permite guardar la paleta.')}
 })
 $('closePalette').onclick=$('applyPalette').onclick=()=>dlg.close()
 dlg.showModal()
}
function missed(){return Object.keys(P.wrong).map(k=>byID.get(k)).filter(Boolean)}
function pending(){return pool.kanji.filter(x=>P.cards[x.key]?.due<=Date.now())}
function stats(){
 const one=(ico,n,label,c)=>'<div class="row card"><span class="badge c'+c+'">'+icon(ico)+'</span><div><strong>'+n+'</strong><small>'+label+'</small></div></div>'
 return '<div class="grid stats">'+one('target',(P.dates[days()]||0)+' / '+P.goal,'Objetivo diario',0)+one('book',lessons.filter(l=>completed(l.unit)).length+' / 25','Temas completados',1)+one('cards',pending().length,'Kanji pendientes',2)+'</div>'
}
const questItems=unit=>[...pool.visual,...pool.pizarra].filter(c=>c.unit===unit)
const questCount=unit=>questItems(unit).filter(c=>P.seals[c.key]).length
function questLink(unit){
 const n=questCount(unit),all=Object.keys(P.seals).length
 const target=n===12?(lessons.find(l=>l.unit>unit&&questCount(l.unit)<12)||lessons.find(l=>questCount(l.unit)<12))?.unit:unit
 return '<div class="card zlink quest">'+zeroPic({pic:n===12?'trophy':'stamp'},unit)+'<div><strong>'+(n===12?'¡Reto ilustrado superado!':'Reto ilustrado · Tema '+unit)+'</strong><p>'+n+' / 12 sellos · '+all+' de 300 en el curso</p>'+track(n*100/12)+'</div>'+action(target&&target!==unit?'Ir al reto '+target:n===12?'Jugar otra vez':n?'Seguir el reto':'Ganar sellos','reto/'+(target||unit))+'</div>'
}
function playQuest(unit){
 const items=questItems(unit),missing=items.filter(c=>!P.seals[c.key])
 const deck=missing.length?missing:shuffle(items)
 begin(deck.slice(0,4),{m:'reto',quest:unit,items,rom:true})
}
function teacher(){
 const {weak,strong}=strengths(P)
 const left=Math.max(0,P.goal-(P.dates[days()]||0))
 const total=readyCards(P,Date.now()).length
 const size=Math.min(30,Math.max(left||total||5,1))
 const printGroup=g=>'<div class="skill"><strong>'+escapeHTML(skillName(g.c))+'</strong><p>'+
 (g.n?String(g.points).replace('.',',')+' de '+g.n+' puntos recientes':'Con fallos de rondas anteriores')+
 (g.misses?' · '+g.misses+(g.misses===1?' fallo pendiente':' fallos pendientes'):'')+'</p>'+
 (g.n?track(g.points/g.n*100):'')+'<div class="row wrap">'+action('Entrenar',g.c.m==='scene'?'scene':g.c.m+'/'+g.c.unit,'ghost')+
 (specialDeck(g.c)?'':action('Ver la guía','tema/'+g.c.unit,'ghost'))+'</div></div>'
 const lead=weak[0]?.c
 const upcoming=Object.values(P.cards).map(x=>x.due).filter(d=>d>Date.now()).sort((a,b)=>a-b)[0]
 view.innerHTML=page('先生　/　Profesor personal','Repaso',lead?'Te propongo reforzar '+escapeHTML(skillName(lead))+'.':P.recent.length?'Sigue consolidando lo aprendido con una ronda variada.':'Empieza por el tema '+num(P.last)+'. Con cada respuesta ajustaré las siguientes preguntas.')+
 compactLinks(shortcut('errores','pencil','Mis errores',missed().length+' para repasar'),shortcut('repaso','card','Kanji pendientes',pending().length+' para hoy'),shortcut('progreso','trophy','Progreso','Rachas, logros y resultados'))+
 '<div class="guide"><div class="stack"><div class="card planCard"><div class="split"><h2>Repaso diario</h2>'+action('Ajustar objetivo','progreso','ghost')+'</div><p>'+(P.dates[days()]||0)+' de '+P.goal+' respuestas hoy</p>'+track(100*(P.dates[days()]||0)/P.goal)+
 '<div class="row wrap">'+numberField('Preguntas en esta ronda','planSize',size,30)+'<label class="row"><input type="checkbox" id="withVoice" checked> Incluir audio pendiente</label></div>'+
 '<div id="planList" aria-live="polite"></div><button class="action full" id="startPlan">Empezar mi repaso '+icon('arrow')+'</button>'+
 '<small id="planNote"></small></div><div class="card stack"><h2>Cómo se adapta</h2>'+
 '<p>Uso tus fallos pendientes y los resultados de tus últimas 100 respuestas. Si fallas, te propongo una pregunta guiada del mismo tema cuando hay otra disponible. Tras dos aciertos seguidos puedes pasar a escribir sin opciones.</p>'+
 '<p>Los fallos vuelven a los 10 minutos. Si aciertas, los repasos se separan 1, 3 y 7 días. Los kanji siguen su propio calendario hasta los 60 días.</p>'+
 (upcoming?'<small>Próximo repaso programado · '+new Date(upcoming).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'})+'</small>':'')+'</div></div>'+
 '<div class="stack"><div class="card stack"><h2>Qué reforzar</h2>'+(weak.length?weak.slice(0,3).map(printGroup).join(''):'<p>Sin dificultades repetidas por ahora. Practica para afinar el plan.</p>')+'</div>'+
 (strong.length?'<div class="card stack"><h2>Se te da bien</h2>'+strong.slice(0,2).map(printGroup).join('')+'</div>':'')+
 '<div class="note"><strong>Tu siguiente paso</strong><p>'+escapeHTML(guides[(lead&&!specialDeck(lead)?lead.unit:P.last)-1].goal)+'</p>'+action('Abrir la explicación','tema/'+(lead&&!specialDeck(lead)?lead.unit:P.last),'ghost')+'</div></div></div>'
 function build(){
  const n=Number($('planSize').value)
  const plan=planLesson(P,Math.min(30,n),Date.now(),days(),$('withVoice').checked)
  const due=Math.min(plan.deck.length,plan.due.length)
  const extra=plan.deck.filter(c=>plan.reasons.get(c.key).startsWith('Refuerzo')).length
  $('planList').innerHTML=[['Repasos pendientes',due],['Refuerzo de dificultades',extra],['Práctica variada',plan.deck.length-due-extra]].map(([label,num])=>'<div class="split"><span>'+label+'</span><strong>'+num+'</strong></div>').join('')
  $('startPlan').disabled=!$('planSize').checkValidity()||!plan.deck.length
  $('planNote').textContent=!$('planSize').checkValidity()?'Elige entre 1 y 30 preguntas.':!plan.deck.length?'Vuelve cuando toque tu próximo repaso o elige otro tema.':plan.due.length>due?'Quedarán '+(plan.due.length-due)+' repasos para otra ronda.':plan.deck.length<n?'He acortado la ronda para evitar repeticiones.':'La ronda se ajusta a tus respuestas.'
  return plan
 }
 $('planSize').oninput=$('withVoice').onchange=build;build()
 $('startPlan').onclick=()=>{
  const plan=build()
  if(plan.deck.length)begin(plan.deck,{m:'profesor',items:plan.deck,plan,rom:true})
 }
}
function examReport(results){
 const groups={}
 for(const r of results)(groups[r.c.unit]??=[]).push(r)
 return '<div class="card stack examReport"><h2>Resultado por tema</h2>'+Object.entries(groups).map(([k,rs])=>{
  const sum=rs.reduce((n,x)=>n+x.mark,0)
  return '<div><div class="split"><strong>'+num(k)+' · '+lessons[k-1].title+'</strong><span>'+sum+' / '+rs.length+'</span></div>'+track(100*sum/rs.length)+'</div>'
 }).join('')+'</div>'
}


function sceneMenu(unit){
 const list=scenes.filter(s=>s.unit===unit)
 const options=list.length?list:scenes
 view.innerHTML=page('会話　/　Tres turnos','Conversaciones simuladas','Elige una situación. Escucha a la otra persona y responde en japonés para cumplir el objetivo de cada turno.')+
 '<div class="row wrap tools">'+field('Cómo quieres responder','sceneMode',['Elegir una frase','Escribir en japonés'])+furigana()+(list.length?action('Todas las escenas','scene','ghost'):'')+'</div>'+
 '<div class="grid scenarios">'+options.map(s=>'<article class="card stack"><div class="split"><span class="badge c'+scenes.indexOf(s)%6+'" lang="ja">'+s.sign+'</span><span class="micro">Tema '+num(s.unit)+'</span></div>'+dibujos.scene(dibujos.locations[scenes.indexOf(s)],s.unit)+'<h2>'+s.name+'</h2><p>'+s.goal+'</p><button class="action" data-scene="'+scenes.indexOf(s)+'">Empezar '+icon('arrow')+'</button></article>').join('')+'</div>'
 bindFur()
 view.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>{
  const story=scenes[+b.dataset.scene]
  begin(story.turns,{m:'scene',items:story.turns,story,manual:$('sceneMode').value==='1',rom:true})
 })
}
function scenePrompt(c){
 const story=scenes[c.scene]
 const history=story.turns.slice(0,c.turn).map(t=>'<div class="bubble split"><span lang="ja">'+ruby(t.q)+'</span>'+sound(plain(t.q),sceneVoice(c.scene))+'</div><div class="bubble reply split"><span lang="ja">'+ruby(t.options[0])+'</span>'+answerSound(t)+'</div>').join('')
 return '<div class="story"><div class="split"><b>'+story.name+'</b><small>Turno '+(c.turn+1)+' de 3</small></div><p>'+story.goal+'</p>'+
 (history?'<details open><summary>Diálogo modelo hasta aquí</summary><div>'+history+'</div></details>':'')+
 '<div class="bubble"><small>'+story.role+'</small><div class="split"><span lang="ja">'+ruby(c.q)+'</span>'+sound(plain(c.q),sceneVoice(c.scene))+'</div></div><strong>Tu turno</strong><p>'+taskText(c,!S.settings.manual)+'</p><p>'+c.hint+'</p></div>'
}
function transcript(c){
 return '<details class="transcript"><summary>Ver transcripción</summary>'+c.dialog.map((line,i)=>'<div class="row"><b>'+(i%2?'B':'A')+'</b><span lang="ja">'+ruby(line)+'</span>'+sound(plain(line),i%2?'B':'A')+'</div>').join('')+'</details>'
}
const audioCredits='<span class="credits">Grabaciones de <a href="https://huggingface.co/datasets/arsalan-anwari/kana-sounds" target="_blank" rel="noopener">Kana Sounds</a> (FUN Japanese Learning, selección de Arsalan Anwari) y <a href="https://github.com/kanjialive/kanji-data-media/tree/master/examples-audio" target="_blank" rel="noopener">Kanji alive</a> (volumen ajustado) · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Voces sintéticas de <a href="https://voicevox.hiroshiba.jp/nemo/term/" target="_blank" rel="noopener">VOICEVOX Nemo</a> (男声1、女声1、男声2、女声2).</span>'
function listeningPrompt(c){
 return '<div class="listening"><span class="micro">'+c.title+'</span><div class="row wrap"><button class="action" id="playTalk">'+icon('audio')+' Escuchar</button><button id="slowTalk">Lento</button><button class="ghost" id="stopTalk">Parar</button></div><small id="playNotice" role="status">Puedes escuchar tantas veces como quieras.</small><h2>'+c.q+'</h2>'+transcript(c)+'</div>'
}
let speechId=0
let player
const voiceRates=[.8,1,1.2]
let voiceRate=1,voiceMode='auto'
try{
 const rate=Number(localStorage.getItem('nihongo_speed'))
 if(voiceRates.includes(rate))voiceRate=rate
 const source=localStorage.getItem('nihongo_voice')
 if(['web','device'].includes(source))voiceMode=source
}catch{}
const jpVoices=()=>window.speechSynthesis?.getVoices().filter(v=>v.lang.toLowerCase().startsWith('ja')).sort((a,b)=>Number(b.localService)-Number(a.localService))||[]
$('theme').insertAdjacentHTML('beforebegin','<button class="ghost" id="soundPrefs" aria-label="Audio, voz y velocidad" title="Voz y velocidad">'+icon('audio')+'<span>Audio</span></button>')
$('soundPrefs').onclick=()=>{
 stopSpeech()
 const dlg=$('modal'),native=jpVoices().length>0
 dlg.innerHTML='<div class="stack"><div class="split"><h2>Voz y velocidad</h2><button class="ghost" id="closeSound" aria-label="Cerrar">✕</button></div>'+
  '<p>Escoge el ritmo para todo el curso. Lo recordaremos en este navegador.</p>'+
  '<div class="speeds" role="group" aria-label="Velocidad">'+voiceRates.map((n,i)=>'<button data-rate="'+n+'" aria-pressed="'+(n===voiceRate)+'">'+['Pausada','Estudio','Ágil'][i]+'<small>'+String(n).replace('.',',')+'×</small></button>').join('')+'</div>'+
  (native?'<label class="field">Voz japonesa<select id="chooseVoice"><option value="auto">Automática · Grabaciones y voces web</option><option value="web">Voz de la web</option><option value="device">Voz del dispositivo</option></select></label>':'<p>Usamos el audio de la web. No necesitas instalar una voz japonesa.</p>')+
  '<div class="soundTest"><b lang="ja">わたしはがくせいです。</b><small>Soy estudiante.</small><button id="sampleVoice" class="ghost">'+icon('audio')+' Probar el sonido</button></div><small>En los diálogos cada personaje conserva su voz. Escucha una presentación.</small><button id="sampleTalk">'+icon('audio')+' Probar las dos voces</button><details><summary>Créditos de las voces</summary>'+audioCredits+'</details><button id="saveSound" class="action full">Listo</button></div>'
 function preview(){
  try{localStorage.setItem('nihongo_speed',voiceRate);localStorage.setItem('nihongo_voice',voiceMode)}catch{}
  speak('わたしはがくせいです。')
 }
 for(const button of dlg.querySelectorAll('[data-rate]'))button.onclick=()=>{
  voiceRate=Number(button.dataset.rate)
  for(const b of dlg.querySelectorAll('[data-rate]'))b.setAttribute('aria-pressed',String(b===button))
  preview()
 }
 if(native){
  $('chooseVoice').value=voiceMode
  $('chooseVoice').onchange=e=>{voiceMode=e.target.value;preview()}
 }
 $('sampleVoice').onclick=preview
 $('sampleTalk').onclick=()=>speak(pool.listen[0].audio,.86,'AB')
 $('saveSound').onclick=$('closeSound').onclick=()=>dlg.close()
 dlg.addEventListener('close',stopSpeech,{once:true})
 dlg.showModal()
}
function stopSpeech(){
 speechId++;window.speechSynthesis?.cancel()
 if(player){player.onended=player.onerror=null;player.pause()}
}
function pronounce(text,rate,id,end,fail,role=''){
 const file=clips[role+'|'+text]||clips[text]
 const voices=jpVoices()
 const speed=voiceRate*(rate<.8 ? .76 : 1)
 function recorded(){
  if(id!==speechId)return
  if(!file||!window.Audio)return fail()
  player??=new Audio()
  player.src='voz/'+file+'.mp3?v=3'
  player.preservesPitch=true
  player.playbackRate=speed
  player.onended=()=>{if(id===speechId)end()}
  player.onerror=()=>{if(id===speechId)fail()}
  player.play().catch(e=>{if(id===speechId&&e.name!=='AbortError')fail()})
 }
 if(file&&window.Audio&&(role||!voices.length||voiceMode!=='device'))return recorded()
 if(!voices.length||!window.SpeechSynthesisUtterance)return fail()
 const u=new SpeechSynthesisUtterance(text)
 u.lang='ja-JP';u.rate=Math.max(.46,.72*speed);u.voice=voices[role==='B'&&voices.length>1?1:0]
 u.onerror=e=>{if(id===speechId&&!['canceled','interrupted'].includes(e.error))recorded()}
 u.onend=()=>{if(id===speechId)end()}
 speechSynthesis.speak(u)
}
function playTalk(c,rate){
 stopSpeech()
 const note=$('playNotice'),id=speechId
 function play(i){
  if(id!==speechId||!note.isConnected)return
  if(i>=c.dialog.length){note.textContent='Fin del diálogo. Puedes volver a escucharlo.';return}
  note.textContent='Habla '+(i%2?'B':'A')+' · '+(i+1)+' de '+c.dialog.length
  pronounce(plain(c.dialog[i]),rate,id,()=>setTimeout(()=>play(i+1),430),()=>{note.textContent='No se pudo cargar el audio. Comprueba tu conexión o abre la transcripción.'},i%2?'B':'A')
 }
 play(0)
}
const examLevels=['Mixto','Difícil','Redacción']
function examPool(level,audio=true){
 if(!level)return mixedCards
 const full=[...pool.translation.filter(c=>c.rev),...pool.talk,...(audio?pool.audio:[])]
 return level===2?full:full.concat(pool.gap,pool.verb,pool.vocab.filter(c=>c.rev))
}
function optionCards(title,id,items){
 return '<div class="pickGroup" role="group" aria-label="'+title+'"><strong>'+title+'</strong><input type="hidden" id="'+id+'" value="0"><div>'+items.map(([name,detail,pic],i)=>'<button type="button" data-pick="'+id+'" value="'+i+'" aria-pressed="'+(i===0)+'">'+zeroPic({pic},i+1)+'<span>'+name+'<small>'+detail+'</small></span></button>').join('')+'</div></div>'
}
function kanjiUnit(i,name){
 const signs=pool.kanji.filter(x=>x.unit===i+1&&!x.rev&&!x.compound).slice(0,3).map(x=>x.q).join(' ')
 return zeroPic({pic:['fuji','n3','clock','girl','school','turn','cow','big','walk','talk','town'][i]},i+1)+'<span><small>'+num(i+1)+'</small>'+name+'<b lang="ja">'+signs+'</b></span>'+icon('check')
}
function kanjiSetup(){
 return optionCards('Baraja','kind',[['Individuales','山 · montaña','fuji'],['Compuestos','火山 · volcán','fire'],['Ambos','Combina los dos','books']])+
 optionCards('Orden','order',[['Repaso espaciado','Las vencidas primero','clock'],['Aleatorio','Baraja las fichas','card'],['Solo pendientes','Las que ya tocan','diary']])+
 optionCards('Dirección','dir',[['Leer','山 → やま','openBook'],['Escribir','Montaña → やま y 山','pen'],['Mezclada','En ambos sentidos','arrow']])+
 optionCards('Respuesta','method',[['Seis opciones','Elige la correcta','ok'],['Teclado','Escribe tu respuesta','pc'],['Dibujar kanji','Usa el dedo o el ratón','pencil'],['Tarjetas Anki','Gira y puntúate','card']])+
 '<small id="ankiNote" hidden>Piensa la respuesta y toca la tarjeta. Al escribir desde el español puedes dibujar antes de girar. Marca «Otra vez» o «La sabía» para programar tu repaso.</small><small id="drawNote" hidden>Al dibujar se activa la dirección Español → Hiragana y kanji.</small>'
}
function examSetup(){
 return '<div class="card stack">'+optionCards('Dificultad del simulacro','difficulty',[
  [examLevels[0],'Combina escritura, opciones y ordenar.','board'],
  [examLevels[1],'Escribe en japonés. Incluye vocabulario, huecos, verbos y frases.','pencil'],
  [examLevels[2],'Solo frases completas. Traduce, contesta y escribe al dictado.','diary']
 ])+'<div class="stack" id="examExtras" hidden><label class="row"><input type="checkbox" id="includeAudio" checked> Incluir dictados</label><p>Sin opciones ni fichas para ordenar. La corrección compara tus respuestas con los modelos al final. Puedes desactivar el conversor de rōmaji si usas un teclado japonés.</p></div></div>'
}
function detectPrompt(c,exam){
 return '<div class="detect"><div class="row wrap">'+c.fragments.map((piece,i)=>'<button type="button" lang="ja" data-fragment="'+i+'" aria-pressed="false">'+(ruby(piece,exam))+'</button>').join('')+'</div><p>'+c.hint+'</p><small role="status" id="findPrompt">1 · Selecciona la parte que cambiarías.</small></div>'
}
function bindDetect(c){
 const parts=[...view.querySelectorAll('[data-fragment]')]
 const answers=view.querySelector('.answers')
 answers.hidden=true
 for(const btn of parts)btn.onclick=()=>{
  if(S.checked)return
  parts.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
  answers.hidden=false
  $('findPrompt').textContent='2 · Elige con qué lo sustituirías.'
 }
}
function examBar(){
 return '<div class="card stack blocksCard"><h2>Exámenes por bloques</h2><p>Elige cinco temas consecutivos. Con 20 preguntas practicarás cuatro de cada tema. Puedes cambiar la cantidad y el tiempo.</p><div class="filters">'+Array.from({length:5},(_,i)=>'<button type="button" data-block="'+(i+1)+'" aria-pressed="false">'+groupName(i+1)+'</button>').join('')+'</div></div>'
}
function planOutro(){
 const weak=strengths(P).weak[0]?.c
 return '<div class="card stack planOutro"><h2>Para tu próxima ronda</h2><p>'+
 (weak?'Sigue con '+escapeHTML(skillName(weak))+'. Los fallos de esta ronda vuelven a los 10 minutos.':'Vas al día con tus dificultades. Prueba otro tema o sigue tu calendario de repaso.')+'</p>'+
 '<div class="row wrap">'+action('Volver a mi plan','profesor','ghost')+(weak?action('Practicar ahora',weak.m+'/'+weak.unit):'')+'</div></div>'
}
function tutorHint(c){
 const clue={
  vocab:c.rev?'Recuerda la primera sílaba. Empieza por «'+c.audio[0]+'».':'La palabra de referencia en español empieza por «'+c.answer[0][0]+'».',
  kanji:'La lectura de referencia tiene '+primary(c.answer[0]).length+' signos en hiragana. '+(c.context?'Piensa en la palabra '+c.context+'.':'Fíjate en si se trata de un carácter o de una palabra compuesta.'),
  count:'Identifica primero qué se cuenta. Comprueba si el número cambia de lectura al unirse a '+counting[c.unit-1]?.[0]+'.',
  read:'Busca en el texto la oración que habla de lo que se pregunta. Comprueba si aparece una negación, un cambio de hora o una segunda propuesta.',
  listen:'Escucha primero la última respuesta. Repite el diálogo a velocidad lenta y comprueba si alguien corrige un dato anterior.',
  audio:'Separa primero las partículas y la terminación. La frase comienza por «'+c.audio.slice(0,1)+'».',
  verb:'Busca el grupo del verbo. '+(c.prompt.startsWith('Grupo III')?'Ten en cuenta los irregulares する y くる.':c.prompt.startsWith('Grupo II')?'Parte de la raíz que queda al quitar る.':'Mira la última sílaba del diccionario antes de decidir cómo cambia la terminación.'),
  order:'Empieza por «'+plain(c.pieces?.[0]||'')+'». Busca después el verbo o el cierre de la frase.',
  detect:'Lee la frase en voz alta. Compara los enlaces antes del verbo y la terminación con lo que pide el español.',
  visual:'Mira qué cambia entre las tres frases. Comprueba los objetos, la dirección de las flechas y quién está hablando.',
  scene:'En tu turno, busca las palabras que cumplen el objetivo de la escena. Escucha otra vez la pregunta del interlocutor.'
 }[c.m]||lessons[c.unit-1].explain
 return '<details class="hintCard"><summary>Pedir una pista</summary><p>'+escapeHTML(clue)+'</p>'+(specialDeck(c)?'':'<a href="#tema/'+c.unit+'" target="_blank" rel="noopener">Consultar el tema '+num(c.unit)+' ↗</a>')+'</details>'
}

function lessonGrid(ls){return '<div class="grid">'+ls.map(l=>'<a class="card lesson" href="#tema/'+l.unit+'">'+lessonPic(l.unit,0,'cover')+'<div class="split"><span class="micro">Tema '+num(l.unit)+'</span>'+(completed(l.unit)?'<span class="done">'+icon('check')+' Completado</span>':P.seen[l.unit]?'<small>Leído</small>':'')+'</div><h3>'+l.title+'</h3><p>'+guides[l.unit-1].goal+'</p><b lang="ja">'+rich(l.pattern)+'</b><small>'+vocab.filter(w=>w.unit===l.unit).length+' palabras · '+l.examples.length+' ejemplos · '+questCount(l.unit)+'/12 sellos</small>'+missionMeter(l.unit)+'</a>').join('')+'</div>'}
function answerSound(c){
 return sound(c.context||c.audio,c.m==='scene'?sceneVoice(c.scene,true):c.m==='talk'?'B':c.m==='listen'?'AB':'')
}
function sound(text,role=''){return '<button type="button" class="ghost" aria-label="Escuchar en japonés" data-role="'+role+'" data-say="'+escapeHTML(text)+'">'+icon('audio')+'</button>'}
function speak(text,rate=.86,role=''){
 stopSpeech()
 pronounce(text,rate,speechId,()=>{},()=>toast('No se pudo reproducir el audio. Comprueba tu conexión y toca de nuevo.'),role)
}
window.speechSynthesis?.getVoices()
view.addEventListener('click',e=>{const el=e.target.closest('[data-say]');if(el)speak(el.dataset.say,el.dataset.slow?0.6:.86,el.dataset.role)})
function furigana(){return '<label class="row"><input type="checkbox" id="fur" '+(P.furigana?'checked':'')+'> Furigana</label>'}
function bindFur(){if($('fur'))$('fur').onchange=e=>{P.furigana=e.target.checked;document.documentElement.classList.toggle('hide',!P.furigana);save()}}

const rich=s=>ruby(escapeHTML(s).replace(/\*([^*]+)\*/g,'<strong>$1</strong>'),false,true)
const sections=['Guía','Ejemplos','Vocabulario','Ejercicios']
const tabs=['guia','ejemplos','vocabulario','practica']
function conjugations(unit){
 const col=({14:1,15:1,16:1,17:2,18:0,19:3,20:0,25:5})[unit]
 if(col===undefined)return ''
 const rows=['かう','まつ','かえる','かく','およぐ','はなす','よぶ','よむ','いく','ある','たべる','する','くる'].map(s=>verbs.find(v=>v.values[0]===s))
 const cols=unit===25?[0,5,6]:col===0?[4,0,2,3]:[0,4,col]
 return '<details class="conjugations"><summary>Tabla de conjugación · '+forms[col]+'</summary><div tabindex="0" role="region" aria-label="Tabla de verbos"><table><thead><tr><th>Grupo</th>'+cols.map(c=>'<th>'+forms[c]+'</th>').join('')+'</tr></thead><tbody>'+rows.map(v=>'<tr><td>'+v.g+'</td>'+cols.map(c=>'<td lang="ja"'+(c===col?' class="focusForm"':'')+'>'+v.values[c]+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="soft">Grupo I con excepciones como いく y ある. En el grupo II se sustituye る. El grupo III incluye する y くる.</p></details>'
}
function guide(l,g){
 const sample=g.parts.map(([s])=>plain(s)).join('')+'。'
 return '<div class="guide"><div class="stack"><div class="card model"><div class="split"><span class="micro">Frase paso a paso</span>'+sound(sample)+'</div>'+lessonPic(l.unit,0,'cover')+'<div class="pieces">'+
 g.parts.map(([s,label],i)=>'<div class="tone'+i+'"><b lang="ja">'+ruby(s)+'</b><span>'+label+'</span></div>').join('')+
 '</div><div class="meaning">'+g.translation+'</div></div><div class="card steps"><h2>Cómo se construye</h2><ol>'+
 g.steps.map(([caption,s],i)=>'<li><h3>'+rich(caption)+'</h3>'+lessonPic(l.unit,i+1,'stepPic')+'<p>'+rich(s)+'</p></li>').join('')+
 '</ol>'+conjugations(l.unit)+'<div class="pictureLink">'+action('Practicar con dibujos','visual/'+l.unit,'ghost')+'</div></div></div><div class="stack guide-side"><div class="card quick"><div class="row"><span class="miniIcon">'+icon('target')+'</span><h2>Prueba rápida</h2></div>'+lessonPic(l.unit,4,'quickPic')+'<p>'+rich(g.question)+'</p><div id="options" class="stack">'+
 shuffle(g.options).map((s,i)=>'<button data-answer="'+escapeHTML(s)+'"><span>'+('ABC'[i])+'</span><b>'+rich(s)+'</b></button>').join('')+
 '</div><div id="why" role="status"></div></div><div class="note"><strong>'+icon('book')+' Recuerda</strong><p>'+rich(l.note)+'</p></div>'+comparePictures(l.unit)+'</div></div>'
}
function bindQuick(g){
 const switches=view.querySelectorAll('[data-picture]')
 for(const btn of switches)btn.onclick=()=>{
  stopSpeech()
  for(const other of switches)other.setAttribute('aria-pressed',String(other===btn))
  for(const panel of view.querySelectorAll('[data-panel]'))panel.hidden=panel.dataset.panel!==btn.dataset.picture
 }
 const opts=[...$('options').querySelectorAll('button')]
 for(const option of opts)option.onclick=()=>{
  const ok=option.dataset.answer===g.key
  for(const other of opts){
   other.disabled=true
   if(other.dataset.answer===g.key)other.classList.add('good')
   else if(other===option)other.classList.add('bad')
  }
  $('why').innerHTML='<div class="'+(ok?'good':'bad')+'"><strong>'+(ok?'¡Correcto!':'La respuesta es '+rich(g.key))+'</strong><p>'+rich(g.reason)+'</p></div><button class="ghost" id="againQuick">Volver a probar</button>'
  $('againQuick').onclick=()=>{
   $('why').replaceChildren()
   for(const btn of shuffle(opts)){btn.disabled=false;btn.className='';$('options').append(btn)}
   ;[...$('options').children].forEach((btn,i)=>btn.firstChild.textContent='ABC'[i])
   $('options').firstChild.focus()
  }
 }
}
function examples(l,g){
 let dialog=0
 const line=(jp,es,role)=>'<div class="vrow"><div><div class="reading" lang="ja">'+ruby(jp.replace(/\[(.*?)\]/g,'<mark>$1</mark>'))+'</div><p class="translation">'+es+'</p></div>'+sound(plain(jp),role)+bookmark(pool.translation.find(c=>!c.rev&&c.unit===l.unit&&c.q===jp))+'</div>'
 return '<div class="split tools"><h2>En contexto</h2><label class="row"><input type="checkbox" checked id="translate"> Ver español</label></div><div class="examples stack">'+
 l.examples.map((e,i)=>'<div class="card illustrated">'+dibujos.scene(dibujos.phrases[l.unit-1][i],l.unit)+'<div><span class="micro">'+num(i+1)+(e.ask?' · Diálogo':' · Frase')+'</span>'+(e.ask?line(e.ask,g.questions[dialog++],'A'):'')+line(e.jp,e.es,e.ask?'B':'')+(e.tip?'<small>'+e.tip+'</small>':'')+'</div></div>').join('')+'</div>'
}
function glossary(terms,unit){
 return '<div class="split tools"><input type="search" id="searchWords" placeholder="Buscar en japonés o español" aria-label="Buscar vocabulario">'+action('Practicar palabras','vocab/'+unit,'ghost')+'</div><div class="split wrap wordNav"><strong>Esencial · '+terms.length+'</strong><button class="ghost" id="jumpExtras"></button></div><div class="card glossary">'+
 terms.map(w=>'<div class="vrow">'+dibujos.scene(dibujos.word(unit,w.h),unit,'','mini')+'<div><b lang="ja">'+w.h+'</b><p>'+w.es.split('/').join(' · ')+'</p></div>'+sound(w.h)+bookmark(pool.vocab.find(c=>!c.rev&&c.unit===unit&&c.q===w.h))+'</div>').join('')+'<p id="noWords" hidden>No hay palabras que coincidan.</p></div>'+wordExtras(unit)
}
function reader(unit,tab){
 const l=lessons[unit-1],g=guides[unit-1],terms=vocab.filter(w=>w.unit===unit)
 const idx=Math.max(0,tabs.indexOf(tab))
 const target=i=>'tema/'+unit+'/'+tabs[i]

 const link=(u,dir)=>u>0&&u<=25?'<a class="stepLink '+dir+'" href="#tema/'+u+'" aria-label="Tema '+u+'" title="'+lessons[u-1].title+'">'+icon('chev')+'</a>':''
 view.innerHTML='<div id="reader"><div class="split booktop"><div class="row">'+link(unit-1,'back')+'<a href="#curso" class="micro">Tema '+num(unit)+' de 25</a>'+link(unit+1,'forward')+'</div>'+furigana()+'</div><h1>'+l.title+'</h1><p class="goal">'+g.goal+'</p>'+
 (P.last!==unit||startingMode(P)!=='course'?'<button class="ghost follow" data-follow="'+unit+'">Estudiar este tema en Hoy '+icon('arrow')+'</button>':'')+
 (idx!==3?missionMeter(unit,true):'')+
 '<div class="tabs">'+sections.map((s,i)=>'<a href="#'+target(i)+'" '+(i===idx?'aria-current="page"':'')+'>'+icon(['book','cards','audio','pen'][i])+s+([1,2].includes(i)?'<span>'+(i===1?l.examples.length:terms.length)+'</span>':'')+'</a>').join('')+'</div>'+
 (idx===0?guide(l,g):idx===1?examples(l,g):idx===2?glossary(terms,unit):pathCard(unit,true)+extraRounds(unit)+activityCards(unit))+
 (idx===0||idx===3?questLink(unit):'')+
 '<div class="split footLesson">'+(idx<3?action('Ver '+sections[idx+1].toLowerCase(),target(idx+1)):'')+
 (completed(unit)?action(unit===25?'Volver al curso':'Continuar al tema '+num(unit+1),unit===25?'curso':'tema/'+(unit+1)):
  '<button class="'+(idx<3?'ghost':'action')+'" data-path="'+unit+'">Siguiente misión '+icon('arrow')+'</button>')+'</div></div>'
 bindFur()
 if(idx===0)bindQuick(g)
 if(idx===1)$('translate').onchange=e=>$('reader').classList.toggle('jpOnly',!e.target.checked)
 if(idx===2)bindTerms(terms)

}
function progress(){
 const total=Math.max(Object.values(P.dates).reduce((a,v)=>a+v,0),Object.values(P.stats).reduce((a,v)=>a+v.n,0))
 view.innerHTML=page('Tu actividad','Progreso',total+' respuestas guardadas · '+Object.keys(P.dates).length+(Object.keys(P.dates).length===1?' día de práctica':' días de práctica'))+stats()+badges()+section('Objetivo diario')+'<form class="row wrap" id="goal"><input aria-label="Preguntas al día" required type="number" min="1" max="500" value="'+P.goal+'"><span>preguntas al día</span><button>Guardar</button></form>'+section('Aciertos por actividad')+'<div id="chart" class="card">'+(total?Object.entries(P.stats).map(([m,v])=>'<div class="row"><div style="width:60%">'+typeName(m)+track(100*v.sum/v.n)+'</div><small class="end">'+v.sum+' / '+v.n+' · '+Math.round(100*v.sum/v.n)+'%</small></div>').join(''):'Tus resultados aparecerán aquí al practicar.')+'</div>'+section('Últimos simulacros')+P.exam.map(e=>'<div class="vrow">'+escapeHTML(e.day)+' · '+examLevels[e.difficulty||0]+(e.block?' · '+groupName(e.block):'')+'<b>'+e.score+' / '+e.n+'</b></div>').join('')+action('Hacer simulacro','exam','ghost')
 $('goal').onsubmit=e=>{e.preventDefault();P.goal=Number(e.target.elements[0].value);save();progress()}
}
const field=(label,id,opts)=>'<label class="field">'+label+'<select id="'+id+'">'+opts.map((op,i)=>'<option value="'+i+'">'+op+'</option>').join('')+'</select></label>'
const numberField=(label,id,n,max=300)=>'<label class="field">'+label+'<input type="number" id="'+id+'" min="1" max="'+max+'" required value="'+n+'"></label>'
const unitNames=m=>m==='kanji'?grupos:m==='count'?counting.map(x=>x[0]):lessons.map(l=>l.title)
function setup(m,unit,anki=false){
 const isK=m==='kanji',count=m==='count',exam=m==='exam',verb=m==='verb',hasDir=['kanji','vocab','translation'].includes(m)
 const selectable=isK||count||verb||m==='vocab'
 const names=unitNames(m)
 const picked=new Set(unit&&unit<=names.length?[unit]:names.map((_,i)=>i+1))
 const all=exam||m==='mix'?mixedCards:pool[m]
 const available=new Set(all.map(x=>x.unit))
 view.innerHTML=(unit&&!isK&&!count&&lessons[unit-1]?'<a class="ghost" href="#ejercicios/'+unit+'">← Ejercicios del tema '+num(unit)+'</a>':'')+page('Ejercicios　/　練習',typeName(m),{
  kanji:'Elige tus lecciones y cómo responder. También puedes girar tarjetas Anki o dibujar con el dedo.',
  vocab:'Rondas libres de vocabulario. Los sinónimos registrados suman medio punto.',
  audio:'Escucha la frase a velocidad normal o lenta. Si el móvil no tiene voz japonesa, se usa el audio de la web.',
  verb:'Elige los temas de origen de los verbos y la forma que quieres practicar.',
  exam:'Tres dificultades con tiempo. Verás la corrección razonada al terminar.',
  pizarra:'Lee la escena y completa la frase o coloca sus piezas en orden. Después de cada intento podrás comparar lo que has escrito con el modelo.',
  visual:'Elige la frase japonesa que describe la escena. La chica de rojo es quien habla y las flechas indican la dirección o el orden de las acciones.',
  detect:'Busca el fragmento incorrecto según la traducción. Después, elige cómo corregirlo.',
  listen:'Escucha conversaciones en japonés a velocidad normal o lenta. Puedes consultar el texto si lo necesitas.',
  mix:'Alterna hasta diez tipos de actividad sin reloj. Al fallar, compara tu respuesta y prueba otra frase del tema.',
  order:'Toca los bloques en orden para construir la frase en japonés. Puedes cambiar de idea antes de comprobarla.',
  read:'Busca la información en el texto. Después de responder verás qué palabras justifican la solución.',
  contrast:'Elige entre tres formas parecidas. Si fallas, verás qué cambia con la opción que has elegido.',
  talk:'Lee la intervención, escucha la pregunta y responde en japonés siguiendo la pista.',
  part:'Busca la partícula adecuada según el significado. Los temas sin esta práctica quedan desactivados.',
  count:'Practica las lecturas especiales según el objeto, el día o la hora.',
  gap:'Completa el hueco en japonés. Después podrás ver la frase entera y su explicación.',
  translation:'Compara tu versión con la traducción propuesta. Puedes aceptar otras soluciones válidas.'
 }[m])+
 (isK?'<button class="quickAnki" id="quickAnki">'+zeroPic({pic:'card'},1)+'<span>Anki rápido · 5 tarjetas<small>山 → やま · montaña　/　Personaliza tu mazo más abajo</small></span>'+icon('arrow')+'</button>':'')+
 '<form class="stack '+(isK?'ksetup':'')+'" id="prefs">'+(exam?examSetup()+examBar():'')+'<div class="card stack"><div class="split"><h3>'+(count?'Categorías':isK?'Lecciones de kanji':'Temas del curso')+'</h3><div class="filters"><button class="chip" type="button" id="all">Todos</button>'+(isK?'<button type="button" class="chip" id="no2">Sin números</button>':'')+'<button type="button" class="chip" id="none">Ninguno</button></div></div><div class="'+(isK?'kgrid':count?'filters':'unitgrid')+'">'+names.map((name,i)=>'<button type="button" title="'+name+'" '+(isK?'':'aria-label="'+num(i+1)+' · '+name+'" ')+'data-u="'+(i+1)+'" '+(available.has(i+1)?'':'disabled')+'>'+(isK?kanjiUnit(i,name):num(i+1)+(count?' · '+name:''))+'</button>').join('')+'</div><small id="range"></small></div><div class="card stack">'+(isK?kanjiSetup():'')+'<div class="row wrap">'+
 (hasDir&&!isK?field('Dirección','dir',[m==='vocab'?'Hiragana → Español':'Japonés → Español',m==='vocab'?'Español → Hiragana':'Español → Japonés','Mezclada']):'')+
 (verb?field('Forma','form',['Todas',...forms]):'')+
 (selectable&&!isK?field('Respuesta','method',['Seis opciones','Escribir']):'')+
 numberField('Preguntas','size',exam?20:10)+(exam?numberField('Minutos','minutes',15,180):'')+'</div>'+
 '<div class="row wrap">'+furigana()+'<label class="row"><input type="checkbox" id="rom" checked> Rōmaji → hiragana al escribir</label></div>'+
 (isK?'<small>Con kanji individuales responde con la lectura del carácter destacado. Por ejemplo, en 食べる corresponde た. También puedes responder con la palabra entera cuando aparece su terminación.</small>':'')+
 '<div class="split"><span id="amount"></span><button class="action" id="begin">Empezar '+icon('arrow')+'</button></div></div></form><div id="preview"></div>'
 bindFur()
 if(anki)$('method').value='3'
 if(isK)$('quickAnki').onclick=quickKanji
 const value=id=>Number($(id)?.value||0)
 function list(){
  const source=exam?examPool(value('difficulty'),$('includeAudio').checked):all
  return source.filter(x=>picked.has(x.unit)&&(!hasDir||value('dir')===2||Number(x.rev)===value('dir'))&&(!exam||value('difficulty')||!x.rev)&&
   (!verb||!value('form')||x.form===value('form')-1)&&(!isK||(value('kind')===2||Number(!!x.compound)===value('kind'))&&(value('order')!==2||P.cards[x.key]?.due<=Date.now())))
 }
 function update(){
  if(isK){
   const draw=value('method')===2
   if(draw)$('dir').value='1'
   $('dir').disabled=draw
   $('drawNote').hidden=!draw
   $('ankiNote').hidden=value('method')!==3
  }
  if(exam)$('examExtras').hidden=!value('difficulty')
  for(const b of view.querySelectorAll('[data-pick]')){
   b.setAttribute('aria-pressed',String(b.value===$(b.dataset.pick).value))
   b.disabled=$(b.dataset.pick).disabled
  }
  if(exam)view.querySelectorAll('[data-block]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.block===examGroup(picked))))
  const set=list(),n=Math.max(0,Math.min(set.length,value('size')))
  $('prefs').querySelectorAll('[data-u]').forEach(b=>{const on=picked.has(+b.dataset.u)&&!b.disabled;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',String(on))})
  const active=names.filter((_,i)=>picked.has(i+1)&&available.has(i+1))
  $('range').textContent=active.length<=3?active.join(' · '):active.length+' bloques seleccionados'
  $('amount').textContent=set.length?n+' de '+set.length+' preguntas disponibles':isK&&value('order')===2?'No tienes repasos vencidos.':'Selecciona otro bloque para practicar.'
  $('begin').disabled=!set.length
  if(isK){
   const entries=[...new Map(set.map(x=>[x.detail,x])).values()]
   $('preview').innerHTML=section('Explora el mazo')+'<details class="card"><summary>'+entries.length+' fichas · Mostrar lecturas y significados</summary>'+entries.map(x=>'<div class="vrow kpreview">'+cardPic(x,'mini')+'<span>'+x.detail+(x.context?'　('+x.context+')':'')+'</span>'+sound(x.context||x.audio)+bookmark(x)+'</div>').join('')+'</details>'
  }
 }
 $('prefs').onclick=e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  if(btn.dataset.pick){$(btn.dataset.pick).value=btn.value;update();return}
  const n=+btn.dataset.u,id=btn.id
  if(btn.dataset.block){const first=+btn.dataset.block*5-4;picked.clear();for(let i=0;i<5;i++)picked.add(first+i)}
  else if(n){picked.has(n)?picked.delete(n):picked.add(n)}
  else if(['all','none','no2'].includes(id)){picked.clear();if(id!=='none')names.forEach((_,i)=>{if(i!==1||id!=='no2')picked.add(i+1)})}
  else return
  update()
 }
 $('prefs').oninput=update;update()
 $('prefs').onsubmit=e=>{
  e.preventDefault()
  const items=list(),random=shuffle(items)
  if(isK&&value('order')===0){
   const priority=x=>!P.cards[x.key]?1:P.cards[x.key].due<=Date.now()?0:2
   random.sort((a,b)=>priority(a)-priority(b))
  }
  const block=exam?examGroup(picked):0
  const deck=block?blockDeck(random):exam||m==='mix'||m==='pizarra'?balancedDeck(random):random
  begin(deck.slice(0,value('size')),{m,items,block,difficulty:value('difficulty'),draw:value('method')===2,anki:isK&&value('method')===3,manual:!!value('method')||!!value('difficulty'),rom:$('rom').checked,minutes:value('minutes')})
 }
}
function begin(deck,settings){
 if(!deck.length)return toast('No hay preguntas pendientes.')
 if(settings.extra||settings.path)followTopic(settings.extra||settings.path,settings.m)
 else if((settings.quest||settings.m==='mix'||Object.hasOwn(pool,settings.m))&&!specialDeck(deck[0])&&settings.items.every(c=>c.unit===deck[0].unit))followTopic(deck[0].unit,settings.m)
 S={deck,settings,pos:0,results:[],start:Date.now(),checked:false}
 clearInterval(timer);window.scrollTo(0,0);draw()
 if(settings.minutes)timer=setInterval(tick,500)
}
function tick(){
 if(!S?.settings.minutes||S.finished)return
 const sec=Math.ceil(S.settings.minutes*60-(Date.now()-S.start)/1000)
 if(sec<=0){finish(true);return}
 if($('clock'))$('clock').textContent=Math.floor(sec/60)+':'+num(sec%60)
}
function inputBox(label,i,jp){
 return '<label class="field">'+label+'<input class="response" data-jp="'+Number(jp)+'" autocomplete="off" autocapitalize="off" spellcheck="false" id="answer'+i+'" placeholder="'+(jp&&S.settings.rom?'Puedes escribir en rōmaji':label)+'"></label>'
}

function orderBlocks(c,exam){
 const picked=[],bank=$('bank'),line=$('formed')
 let tokens=shuffle(c.pieces)
 if(tokens.join('')===c.pieces.join(''))tokens.push(tokens.shift())
 function update(){
  $('next').disabled=picked.length<c.pieces.length
  $('clearOrder').disabled=!picked.length
  $('orderProgress').textContent=picked.length+' / '+c.pieces.length+' bloques'
 }
 for(const s of tokens){
  const btn=document.createElement('button')
  btn.type='button';btn.lang='ja';btn.innerHTML=ruby(s,exam)
  btn.onclick=()=>{
   if(S.checked)return
   if(btn.parentNode===bank){picked.push(btn);line.append(btn)}
   else{picked.splice(picked.indexOf(btn),1);bank.append(btn)}
   update();btn.focus({preventScroll:true})
  }
  btn.dataset.piece=plain(s)
  bank.append(btn)
 }
 $('clearOrder').onclick=()=>{bank.append(...picked);picked.length=0;update()}
 update()
 return ()=>picked.map(b=>b.dataset.piece).join(' ')
}
const orderMarkup='<div class="builder"><div class="split"><small id="orderProgress" role="status"></small><button type="button" class="ghost" id="clearOrder">Reiniciar</button></div><div id="formed" class="blocks" aria-label="Tu frase" role="group"></div><div id="bank" class="blocks" aria-label="Bloques disponibles" role="group"></div><small>Pulsa para añadir un bloque. Vuelve a pulsarlo para quitarlo.</small></div>'
function comparison({c,ans}){
 const show=v=>Array.isArray(v)?escapeHTML(v[0])+'<b>'+escapeHTML(v[1]||'＿')+'</b>'+escapeHTML(v[2]):escapeHTML(v||'Sin respuesta')
 const values=c.answer.map((a,i)=>compareAnswer(a,ans[i]))
 const column=(k,title)=>'<div class="'+k+'"><small>'+title+'</small>'+values.map(v=>show(v[k])).join(' · ')+'</div>'
 return '<div class="compare">'+column('actual','Tu respuesta')+column('expected',c.review?'Modelo':'Solución')+'</div>'
}
function correction(r){
 const {c,mark}=r
 const detail=(c.dialog?transcript(c):'')+'<div class="modelLine">'+(modelReading(c))+'</div>'
 const rule='<p>'+(c.m==='kanji'?escapeHTML(answerRule(c)):rich(answerRule(c)))+'</p>'
 if(mark===1)return detail+'<details><summary>Ver explicación</summary>'+rule+'</details>'
 const label=c.m==='listen'?'Qué debes escuchar':c.m==='read'?'La pista en el texto':c.m==='vocab'||c.m==='kanji'?'Cómo recordarlo':'Cómo se hace'
 return comparison(r)+'<p class="why">'+escapeHTML(diagnose(r))+'</p><div class="method"><strong>'+label+'</strong>'+rule+(c.source||c.dialog||c.m==='scene'||c.m==='visual'?detail:'')+'</div>'
}
function reinforce(c,box){
 if(['kanji','count'].includes(c.m))return
 const extra=shuffle(pool.contrast.filter(x=>x.unit===c.unit&&x.source!==c.source&&!S.deck.some(v=>v.source===x.source)))[0]
 if(!extra)return
 const panel=document.createElement('details')
 panel.className='reinforce'
 panel.innerHTML='<summary>Otro ejemplo del tema</summary><p>'+extra.hint+'</p><div lang="ja" class="reading">'+ruby(extra.q)+'</div><div class="row wrap"></div><div role="status"></div><small>Ensayo sin puntos</small>'
 for(const opt of choices(extra,[])){
  const b=document.createElement('button')
  b.type='button';b.lang='ja';b.innerHTML=ruby(opt)
  b.onclick=()=>{
   const r={c:extra,ans:[plain(opt)],mark:grade(extra,[plain(opt)])}
   panel.querySelectorAll('button').forEach(el=>{el.disabled=true})
   panel.querySelector('[role=status]').textContent=(r.mark?'¡Correcto! ':'La solución es '+extra.focus+'. '+diagnose(r)+' ')+answerRule(extra)
  }
  panel.querySelector('.row').append(b)
 }
 box.append(panel)
}
function report(r){
 const {c,mark}=r
 const title=typeName(c.m)+' · '+(c.m==='count'?counting[c.unit-1][0]:c.m==='kanji'?'Lección '+c.unit:'Tema '+c.unit)
 return '<article class="card correction">'+cardPic(c,'reportPic')+'<div class="split"><strong>'+title+'</strong><span class="chip '+(mark===1?'good':mark?'partial':'bad')+'">'+(mark===1?'Acierto':mark?'Parcial':'Repasar')+' · '+String(mark).replace('.',',')+'</span></div>'+
 (c.passage?'<p class="passage" lang="ja">'+ruby(c.passage)+'</p>':'')+'<div class="split"><h3>'+ruby(c.q||c.audio)+'</h3>'+answerSound(c)+'</div>'+(c.hint?'<p>'+escapeHTML(c.hint)+'</p>':'')+
 (mark===1?'<p>Tu respuesta · '+escapeHTML(r.ans.join(' · '))+'</p>':'')+correction(r)+
 (mark!==1&&!['kanji','count'].includes(c.m)?'<a class="ghost" href="#tema/'+c.unit+'" target="_blank" rel="noopener">Consultar el tema '+num(c.unit)+' ↗</a>':'')+'</article>'
}

const score=()=>S.results.reduce((n,r)=>n+r.mark,0)
function draw(){
 stopSpeech()
 window.scrollTo(0,0)
 const {deck,pos,settings:o}=S
 S.checked=false
 if(o.anki)return drawAnki()
 const c=deck[pos],k=c.m==='kanji',audio=c.m==='audio',order=!!c.pieces,multi=!!c.options&&!(c.m==='scene'&&o.manual)||c.m==='part'||(!o.manual&&['kanji','vocab','count','verb'].includes(c.m))
 const pair=c.answer.length===2,opts=multi?choices(c,o.items):[]
 const hasKana=!order&&!multi&&c.jp
 const custom=c.m==='detect'?detectPrompt(c,o.minutes):c.m==='scene'?scenePrompt(c):c.m==='listen'?listeningPrompt(c):''
 const title=(o.extra?'Extra · ':o.path?'Misión · ':'')+(o.quest?'Reto ilustrado':typeName(c.m))+' · '+(c.m==='count'?counting[c.unit-1][0]:k?'Lección '+c.unit:'Tema '+c.unit)
 view.innerHTML='<div class="session stack"><div class="split"><button class="ghost" id="quit">← Salir</button><small>'+title+'</small>'+(o.minutes?'<b class="num" id="clock"></b>':furigana())+'</div><div class="card quiz"><div class="split"><strong>Pregunta '+(pos+1)+' de '+deck.length+'</strong><small id="score">'+(o.minutes?examLevels[o.difficulty||0]:score()+(score()===1?' punto':' puntos'))+'</small></div><div id="bar">'+track(100*pos/deck.length)+'</div>'+(o.plan?'<p class="coachCue">'+icon('target')+' '+escapeHTML(o.plan.reasons.get(c.key))+'</p>':'')+'<div class="question"><p class="taskText">'+escapeHTML(taskText(c,multi))+'</p>'+verbGuide(c,o.minutes)+exercisePic(c,o.minutes)+(c.m==='visual'?'':custom||(
 (audio?'<div class="row"><button class="action" data-say="'+c.audio+'">'+icon('audio')+' Escuchar</button><button data-say="'+c.audio+'" data-slow="1">Lento</button></div>':
 (c.passage?'<div class="passage" lang="ja">'+(ruby(c.passage,o.minutes))+'</div>':'')+'<h2 class="'+(k&&!c.rev||c.m==='count'?'big':'')+'">'+(ruby(c.q,o.minutes))+'</h2>')+
 (c.hint?'<p>'+c.hint+'</p>':'')+(c.context&&!c.rev?'<small>En '+c.context+' · '+c.detail.split(' · ').at(-1)+'</small>':'')+(pair&&c.context&&/^[一-龠][ぁ-ん]+$/.test(c.context)?'<small>El kanji va delante de '+c.context.slice(1)+'</small>':'')+(c.m==='talk'?sound(plain(c.q),'A'):c.passage&&!o.minutes?sound(c.audio):'')))+'</div>'+
 '<form id="answerForm">'+(order?orderMarkup:multi?'<div class="grid answers'+(c.options?' contextual':'')+(['scene','visual'].includes(c.m)?' sceneAnswers':'')+'">'+opts.map((opt,i)=>'<button type="button" data-i="'+i+'">'+(c.options?(ruby(opt,o.minutes)):opt)+'</button>').join('')+'</div>':
 '<div class="row inputs">'+inputBox(inputLabel(c),0,c.jp)+(pair?inputBox('Kanji',1,false):'')+'</div>'+
 (hasKana?'<label class="row"><input type="checkbox" id="convert" '+(o.rom?'checked':'')+'> Convertir rōmaji en hiragana</label>':''))+
 (pair&&!multi?'<details id="pen" '+(o.draw?'open':'')+'><summary>Dibujar kanji</summary><div id="drawing"></div></details>':'')+'<div class="hidebox" id="feedback" aria-live="polite"></div><div class="split actions"><button class="ghost" type="button" id="skip">No lo sé</button><button class="action end" id="next" '+(multi?'style="display:none"':'')+'>'+(o.minutes?'Responder':'Comprobar')+'</button></div></form></div></div>'
 bindFur()
 if($('convert'))$('convert').onchange=e=>o.rom=e.target.checked
 if(o.plan)view.querySelector('.question').insertAdjacentHTML('afterend',tutorHint(c))
 const readOrder=order?orderBlocks(c,o.minutes):null
 if(c.m==='detect')bindDetect(c)
 if(c.m==='listen'){
  $('playTalk').onclick=()=>playTalk(c,.86);$('slowTalk').onclick=()=>playTalk(c,.6)
  $('stopTalk').onclick=()=>{stopSpeech();$('playNotice').textContent='Audio detenido.'}
 }
 const inputs=[...document.querySelectorAll('.response')]
 if($('drawing'))handwriting(inputs[1],false,c.answer[1])
 if(hasKana){
  const box=inputs[0]
  box.oninput=e=>{
   if(e.isComposing||!o.rom||!/[a-zA-Z]/.test(box.value))return
   const caret=box.selectionStart,part=romaji(box.value.slice(0,caret),false)
   box.value=part+box.value.slice(caret);box.setSelectionRange(part.length,part.length)
  }
 }
 function submit(ans){
  if(S.checked||S.finished)return
  if(o.minutes&&Date.now()-S.start>=o.minutes*60000)return finish(true)
  S.checked=true
  if(hasKana&&o.rom&&ans.length)ans[0]=romaji(ans[0])
  if(k&&c.context&&!c.rev&&ans[0]&&/^[一-龠][ぁ-ん]+$/.test(c.context)&&ans[0]===primary(c.answer[0])+c.context.slice(1))ans[0]=primary(c.answer[0])
  if(c.m==='listen')stopSpeech()
  if(c.m==='detect'){
   const selected=view.querySelector('[data-fragment][aria-pressed=true]')
   if(selected&&+selected.dataset.fragment!==c.position&&ans.length)ans=[plain(c.fragments[+selected.dataset.fragment])+' → '+ans[0]]
   view.querySelectorAll('[data-fragment]').forEach(b=>{b.disabled=true;if(+b.dataset.fragment===c.position)b.classList.add('bad')})
  }
  const result={c,ans,mark:grade(c,ans),oldCard:P.cards[c.key]}
  S.results.push(result)
  if(o.minutes){nextQuestion();return}
  record(result)
  const hint=view.querySelector('.pictureHint')
  if(hint&&result.mark<1)hint.open=true
  if($('pen'))$('pen').open=false
  if($('convert'))$('convert').disabled=true
  inputs.forEach(el=>el.readOnly=true)
  if(order)view.querySelectorAll('.builder button').forEach(el=>el.disabled=true)
  view.querySelectorAll('[data-i]').forEach(el=>{
   const a=c.options?plain(opts[+el.dataset.i]):opts[+el.dataset.i];el.disabled=true
   if(grade(c,a.split(' · '))===1)el.className='good'
   else if(a===ans.join(' · '))el.className='bad'
  })
  $('skip').style.display='none'
  $('bar').innerHTML=track(100*(pos+1)/deck.length)
  $('next').disabled=false
  $('next').style.display='flex';$('next').textContent=pos+1===deck.length?'Ver resultado':'Siguiente →'
  const feedback=()=>{
   const v=result.mark,box=$('feedback')
   $('score').textContent=score()+(score()===1?' punto':' puntos')
   box.className='feedback coached'
   const text=v===1?'Correcto':v?'Semicorrecto · +0,5':c.review&&ans.some(Boolean)?'Compara tu versión':'Para repasar'
   const days=k?Math.round((P.cards[c.key].due-Date.now())/86400000):0
   box.innerHTML=(o.path?missionResult(o.path,o.m):'')+'<div class="split verdict '+(v===1?'good':v?'partial':'bad')+'"><strong>'+text+(k?' · Repaso en '+(days?days+(days===1?' día':' días'):'10 min'):'')+'</strong>'+answerSound(c)+bookmark(c)+'</div>'+correction(result)+
    (v===0&&c.review&&!multi&&ans.some(Boolean)?'<button type="button" class="smallbtn" id="accept">Mi versión también es válida</button>':'')
   if(v<1)reinforce(c,box)
   if($('accept'))$('accept').onclick=()=>{
    result.mark=1;P.stats[c.m].sum++;delete P.wrong[c.key];P.recent.at(-1)[1]=1
    creditMission(c);updateReview(P,c,1,Date.now(),result.oldCard)
    save();feedback()
   }
  }
  feedback()
  $('feedback').scrollIntoView({block:'nearest'})
 }
 $('quit').onclick=()=>{if(o.quest)location.hash='tema/'+o.quest;else route()}
 $('skip').onclick=()=>submit([])
 view.querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>{const v=opts[+el.dataset.i];submit(c.options?[plain(v)]:v.split(' · '))})
 $('answerForm').onsubmit=e=>{e.preventDefault();if(S.checked)nextQuestion();else if(order){if(!$('next').disabled)submit([readOrder()])}else if(!multi)submit(inputs.map(i=>i.value.trim()))}
 if(o.minutes)tick()
 if(inputs.length&&innerWidth>700)inputs[0].focus({preventScroll:true})
}
function creditMission(c){
 if(c.bonus&&(c.m!=='translation'||c.rev))P.extra[c.key]=true
 if(specialDeck(c))return
 const o=S.settings
 addPathMark(P,c,o.m==='exam'&&!o.minutes?'':o.m)
 if(completed(c.unit))P.seen[c.unit]=true
}
function record({c,mark},defer=false){
 const stat=P.stats[c.m]??={n:0,sum:0};stat.n++;stat.sum+=mark
 P.dates[days()]=(P.dates[days()]||0)+1
 if(mark===1)creditMission(c)
 remember(P,c,mark,Date.now())
 if(!defer)save()
}
function nextQuestion(){if(++S.pos===S.deck.length)finish();else{adaptNext(S,P);draw()}}
function finish(expired=false){
 stopSpeech();clearInterval(timer)
 S.finished=true
 const {deck,settings:o,results}=S
 if(o.minutes){
  for(const c of deck.slice(results.length))results.push({c,ans:[],mark:0})
  results.forEach(r=>record(r,true))
  if(deck.length>=10&&score()/deck.length>=.9)P.examMedal=true
  P.exam.unshift({day:days(),score:score(),n:deck.length,block:o.block||0,difficulty:o.difficulty||0});P.exam.length=Math.min(20,P.exam.length);save()
 }
 if(o.day&&P.calendar&&o.day<=P.calendar.date){P.calendar.done=o.day;save()}
 if(o.world){P.worlds[o.world]=Math.max(P.worlds[o.world]||0,score());save()}
 const worldEnd=o.world?'<div class="card worldEnd split"><b>'+(score()>=4?'¡Mundo '+o.world+' superado!':'Consigue 4 de 5 para superar el mundo '+o.world)+'</b>'+action('Ver mundos','curso','ghost')+'</div>':''
 const errors=results.filter(r=>r.mark<1)
 const topic=o.path||(!o.plan&&!specialDeck(deck[0])&&deck.every(c=>c.unit===deck[0].unit&&!specialDeck(c))?deck[0].unit:0)
 const storyEnd=o.story?'<div class="card stack storyEnd"><h2>'+o.story.name+'</h2><div class="row"><b lang="ja">'+ruby(o.story.end)+'</b>'+sound(plain(o.story.end),sceneVoice(scenes.indexOf(o.story)))+'</div><p>'+(errors.length?'Repasa el modelo para completar el objetivo.':o.story.summary)+'</p>'+action('Más situaciones','scene','ghost')+'</div>':''
 view.innerHTML=page((expired?'Tiempo agotado':'Sesión terminada')+(o.minutes?' · '+examLevels[o.difficulty||0]:''),score()+' / '+deck.length+(deck.length===1?' punto':' puntos'),Math.round(100*score()/deck.length)+' % · '+errors.length+' para repasar')+worldEnd+
 (o.day?'<div class="card worldEnd split"><b>✓ Ronda de estudio completada</b>'+action('Mi calendario','plan','ghost')+'</div>':'')+
 '<div class="row wrap">'+(errors.length?'<button class="action" id="retry">Repasar fallos</button>':'')+(o.path?action('Volver a la guía','tema/'+o.path,'ghost'):o.quest?action('Volver al tema','tema/'+o.quest,'ghost'):'<button id="restart">Nueva ronda</button>'+action('Hoy','inicio','ghost'))+'</div>'+(o.path?missionResult(o.path,o.m):'')+(o.extra?extraRounds(o.extra):'')+(topic?pathCard(topic):'')+(o.quest?questLink(o.quest):'')+storyEnd+(o.plan?planOutro():'')+(o.minutes?examReport(results):'')+section(o.anki?'Tus tarjetas':'Corrección')+results.map(o.anki?ankiResult:report).join('')
 if($('retry'))$('retry').onclick=()=>begin(errors.map(r=>r.c),{...o,minutes:o.path?o.minutes:0,plan:null,story:null,world:0,day:null})
 if($('restart'))$('restart').onclick=()=>{
  if(o.extra)playChallenge(o.extra,o.m)
  else if(o.world)begin(worldDeck(o.world),o)
  else if(o.quick)quickKanji()
  else if(o.m==='revision')begin(revisionCards(P,days()),{...o,day:days()})
  else route()
 }
 window.scrollTo(0,0)
}
function review(m){
 const errors=m==='errores',items=errors?missed():pending()
 view.innerHTML=page('Repaso',errors?'Mis errores':'Kanji pendientes',errors?'Aquí se quedan las respuestas fallidas y parciales hasta que las aciertes.':'Tarjetas cuyo intervalo de repaso ya ha terminado.')+
 (items.length?'<button class="action" id="startReview">Repasar '+items.length+(items.length===1?' pregunta':' preguntas')+'</button>'+section('Para practicar')+items.map(c=>'<div class="vrow"><div><b>'+typeName(c.m)+' · '+c.unit+'</b><p>'+modelReading(c)+'</p></div>'+answerSound(c)+'</div>').join(''):'<div class="card stack"><h2>Todo al día</h2>'+action('Elegir otros ejercicios','ejercicios')+'</div>')
 if(items.length)$('startReview').onclick=()=>begin(shuffle(items),{m,items,rom:true,manual:true})
}
view.addEventListener('click',e=>{
 const board=e.target.closest('button[data-board]')
 if(board){
  const hash='#tema/'+board.dataset.board+'/practica'
  if(location.hash===hash)route()
  else location.hash=hash
  return
 }
 const b=e.target.closest('button[data-path]')
 if(b)startPath(+b.dataset.path,b.dataset.stage)
})
view.addEventListener('click',studyClick)
let activeHash=location.hash
const examRunning=()=>S?.settings?.minutes&&!S.finished
function leaveExam(){
 if(!confirm('¿Salir del simulacro? Se perderán las respuestas de esta ronda.'))return false
 clearInterval(timer);S=null
 return true
}
function route(){
 if(examRunning()&&!leaveExam()){
  history.replaceState(null,'',activeHash||location.pathname+location.search)
  return
 }
 activeHash=location.hash
 clearInterval(timer);stopSpeech();S=null
 const [m,raw,tab]=location.hash.slice(1).split('/'),unit=Number(raw)
 const current=['tema','reto','curso','gramatica'].includes(m)?'curso':['repaso','errores','profesor','progreso'].includes(m)?'profesor':
  ['ejercicios','mix','practica','exam'].includes(m)||Object.hasOwn(pool,m)?'ejercicios':['mas','escritura','plan','ayuda','diccionario'].includes(m)?'mas':'inicio'
 document.documentElement.classList.toggle('hide',!P.furigana)
 $('nav').innerHTML=navigation.map(([k,label,ic])=>'<a href="#'+k+'" class="nav '+(k===current?'active':'')+'" '+(k===current?'aria-current="page"':'')+'>'+icon(ic)+label+'</a>').join('')
 const name=user?escapeHTML(user.name):localOnly?'Invitado':'Entrar'
 $('account').innerHTML=icon('user')+'<span>'+name+'</span>'
 $('account').setAttribute('aria-label',user?user.name:'Entrar en mi cuenta')
 document.documentElement.classList.toggle('starter',m==='cero')
 document.querySelector('.brand').href=m==='cero'?'#cero':'#inicio'
 if(m==='cero')zeroRoute(raw,tab)
 else if(m==='reto'&&Number.isInteger(unit)&&lessons[unit-1])playQuest(unit)
 else if(m==='curso')worldsPage(raw==='elegir')
 else if(m==='empezar')welcome()
 else if(m==='mas')morePage()
 else if(m==='plan')examPlanPage()
 else if(m==='diccionario')dictionary()
 else if(m==='gramatica')grammar()
 else if(m==='tema'&&Number.isInteger(unit)&&lessons[unit-1])reader(unit,tab)
 else if(m==='ejercicios'||m==='practica')exercises(raw)
 else if(m==='profesor')teacher()
 else if(m==='scene')sceneMenu(unit)
 else if(m==='escritura')writing()
 else if(m==='progreso')progress()
 else if(m==='errores'||m==='repaso')review(m)
 else if(m==='ayuda'){
  view.innerHTML=page('Guía','Cómo estudiar','Empieza por un tema, lee los ejemplos y prueba una ronda corta.')+'<div class="stack">'+[
   ['¿Por dónde empiezo?','Si es tu primer día, entra en Desde cero. Sigue a Miko por seis mundos. Cada nivel tiene misiones de hasta cinco preguntas. Las de oído incluyen una pista en letras latinas. Al completar un mundo, acierta cuatro de las cinco situaciones del reto para ganar su sello en el pasaporte. Puedes dejar el katakana para más adelante. En Curso elige una lección. Lee la guía por colores y responde a la prueba rápida, que no afecta a tu puntuación. En Ejemplos puedes ocultar el español y con Furigana puedes ocultar la lectura de los kanji. En la pestaña Ejercicios verás las misiones del tema. Gana dos estrellas por modalidad con dos aciertos distintos. Una respuesta parcial o repetida no añade estrellas. Los aciertos de otras rondas también cuentan. La ronda mixta y el simulacro tienen sus propias misiones. El tema se completa automáticamente al reunir todas las estrellas. Los kanji y los contadores tienen su propio recorrido.'],
   ['¿Cómo retomo mi misión?','En Hoy continúa la misión que empezaste. Puedes consultar otros temas sin perder tu sitio. Para cambiar, pulsa Estudiar este tema en Hoy o empieza una misión. Los cinco retos del curso se superan con cuatro puntos de cinco.'],
   ['¿Dónde están mis herramientas?','En Repaso tienes el profesor, tus errores y los kanji pendientes. En Más puedes consultar el diccionario, preparar un examen y cambiar la ruta de Hoy. Guarda fichas con la estrella y practica hasta diez a la vez. En Progreso verás tus logros y tu racha. Un día cuenta cuando respondes al menos una pregunta.'],
   ['¿Cómo entiendo mis errores?','En las rondas normales verás tu respuesta junto al modelo, la regla y, cuando haya otra frase disponible, un ensayo sin puntos. El símbolo ＿ marca una parte que falta o sobra. En un simulacro, la corrección se reserva para el final. En Mis errores puedes volver a intentar lo que fallaste.'],
   ['¿Cómo practico con dibujos?','En cada tema puedes ganar 12 sellos en rondas de hasta cuatro preguntas. Cada dibujo o ejercicio resuelto suma una sola vez. En cada guía puedes comparar seis escenas y escuchar sus frases. En Leer dibujos elige la frase que encaja con la imagen. La chica de rojo es quien habla. Sigue las flechas de izquierda a derecha o en el sentido que indiquen. En los simulacros las pistas visuales solo aparecen en la corrección.'],
   ['¿Cómo funciona el profesor?','Tu plan diario se adapta a tus últimas 100 respuestas, los errores pendientes y los repasos que ya tocan. Utiliza reglas locales. Solo se guardan referencias de ejercicios y puntuaciones en el historial reciente. Puedes ajustar la cantidad o dejar los audios para otro momento.'],
   ['¿Cómo preparo un examen por bloques?','Elige Mixto, Difícil o Redacción. Los dos últimos son de escritura y permiten quitar los dictados. En Simulacro elige una de las cinco franjas de temas. Cada ronda reparte las preguntas entre los cinco temas. Verás el resultado de cada uno al terminar.'],
   ['¿Cómo practico situaciones reales?','Busca Conversaciones simuladas en Ejercicios. Responde en tres turnos eligiendo opciones o escribiendo. En Comprensión auditiva puedes usar la transcripción si falta la voz japonesa.'],
   ['¿Qué hace el botón 漢 → あ?','Activa la lectura fácil para ver el hiragana en grande y los kanji nuevos encima. Puedes cambiarla en plena pregunta. Las palabras acertadas en Kanji conservan su escritura. En Vocabulario no esencial también puedes marcarlas a mano. Los ejercicios de reconocimiento de kanji no muestran la respuesta.'],
   ['¿Cómo cambio los colores?','Pulsa la paleta de la parte superior, junto al perfil. Elige uno de los cinco estilos, incluido Yoru para estudiar de noche. Se recuerda en este navegador, también en modo invitado.'],
   ['¿Puedo dibujar con el dedo?','En Desde cero abre Letras y toca un signo. Sigue los trazos en orden, levanta el dedo entre ellos y repite solo los que fallen. El katakana tiene su propio mapa opcional. En Kanji, elige Dibujar kanji como respuesta. Escribe la lectura y dibuja cada carácter en su cuadrícula. Toca una de las seis sugerencias para insertarla. En Escritura puedes practicar sin puntuación y ver el orden de los trazos.'],
   ['¿Cómo escribo en japonés?','Con el conversor activo, escribe gakkou para がっこう y shashin para しゃしん. Para ん antes de una vocal usa un apóstrofo. Escribe ha para は, he para へ y wo para を. También puedes usar el teclado japonés de tu dispositivo.'],
   ['¿Qué cuenta como acierto?','El vocabulario español admite sinónimos de la lista por medio punto. En traducciones puedes aceptar tu propia variante tras consultar el modelo. En los simulacros se puntúan las soluciones registradas.'],
   ['¿Cómo funciona el repaso?','En Kanji elige Tarjetas Anki. Piensa la respuesta, toca para girar y puntúate. Los dos sentidos de cada tarjeta de kanji se guardan por separado. Tras un error vuelve en 10 minutos. Si aciertas, los intervalos son 1, 3, 7, 14, 30 y 60 días. Usa Pendientes para limitarte a las vencidas.'],
   ['¿Por qué hay once lecciones de kanji?','Los kanji tienen su propia numeración. Pulsa Sin números para excluir la lección 2 y practicar los 100 restantes. En palabras con varias lecturas se evalúa la que aparece en esta ficha.'],
   ['¿Cómo funciona el audio?','En Audio ajustas el ritmo y puedes probar las dos voces. En Automática oirás las grabaciones de kana y palabras disponibles. El resto del curso usa voces japonesas sintéticas que pueden equivocarse. En los diálogos distinguimos las voces de cada personaje. El botón Lento reduce la velocidad. Los dictados admiten la frase en kana o la escritura del modelo.<br>'+audioCredits],
   ['¿Dónde se guardan mis resultados?','Como invitado se guardan en este navegador. Al registrarte en la web se copian a tu cuenta. Iniciar sesión abre el historial de esa cuenta. Evita editar desde dos dispositivos a la vez.']
  ].map(([title,t])=>'<details class="card"><summary><strong>'+title+'</strong></summary><p>'+t+'</p></details>').join('')+'</div>'
 }
 else if(Object.hasOwn(pool,m)||m==='exam'||m==='mix')setup(m,Number.isInteger(unit)&&unit>0?unit:0,m==='kanji'&&tab==='anki')
 else home()
 document.title=(m==='tema'?'Tema '+unit+' · ':'')+(view.querySelector('h1')?.textContent||'Inicio')+' · Nihongo Studio'
 window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 if(a.hash===location.hash){e.preventDefault();route()}
 else if(examRunning()&&!leaveExam())e.preventDefault()
})
window.addEventListener('hashchange',route)
route()
