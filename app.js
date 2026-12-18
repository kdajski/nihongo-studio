const art=/*ART*/
const user=/*ACCOUNT*/null
const $=id=>document.getElementById(id)
const view=$('view')
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ruby=s=>bare(s).replace(/([一-龠々]+)\(([^)]+)\)/g,'<ruby>$1<rt>$2</rt></ruby>')
const paths={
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
const navigation=[['inicio','Inicio','home'],['curso','Temario','book'],['practica','Práctica','pen'],['kanji','Kanji','cards'],['escritura','Escritura','pen'],['exam','Simulacro','exam'],['errores','Mis errores','error'],['progreso','Progreso','chart'],['ayuda','Ayuda','help']]
const action=(text,target,style='action')=>'<a class="'+style+'" href="#'+target+'">'+text+icon('arrow')+'</a>'
const page=(tag,title,sub)=>'<div class="page"><span class="micro">'+tag+'</span><h1>'+title+'</h1><p>'+sub+'</p></div>'
const section=(title,extra='')=>'<div class="section split"><h2>'+title+'</h2>'+extra+'</div>'
const track=p=>'<div class="track"><i style="width:'+Math.min(100,p)+'%"></i></div>'
const num=n=>String(n).padStart(2,'0')
const days=()=>{const d=new Date();return [d.getFullYear(),num(d.getMonth()+1),num(d.getDate())].join('-')}
let P={last:1,goal:15,seen:{},cards:{},wrong:{},stats:{},dates:{},exam:[],furigana:true}
let localOnly=location.protocol==='file:',notice,timer,S,saving=false,dirty=false,blocked=false
try{Object.assign(P,JSON.parse(user?user.progress:localStorage.getItem('nihongo_guest_v2')||'{}'))}catch{blocked=true}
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
window.addEventListener('beforeunload',e=>{if(user&&(blocked||saving)){e.preventDefault();e.returnValue=''}})
function profile(){
 const dialog=$('modal')
 dialog.innerHTML='<div class="split"><h2>'+(user?escapeHTML(user.name):'Tu cuenta')+'</h2><button class="ghost" id="close" aria-label="Cerrar">✕</button></div><br><div class="stack">'+(user?
 '<p>Tu progreso se guarda en tu cuenta. Si cambias de dispositivo, entra con el mismo usuario.</p><button id="export">Exportar progreso</button><button id="logout">Cerrar sesión</button>':
 localOnly?'<p>La versión descargada guarda el progreso en este navegador. Las cuentas están disponibles en la web.</p>':
 '<p>Entra para guardar el progreso en la nube. El registro copia tu progreso de invitado.</p><form id="auth" class="stack"><label class="field">Usuario<input required maxlength="24" pattern="[a-zA-Z0-9_\\-]{3,24}" title="Entre 3 y 24 letras sin tildes, números, guiones o guiones bajos" autocomplete="username" id="name"></label><label class="field">Contraseña<input id="pass" type="password" required autocomplete="current-password"></label><small>Usa una contraseña única. No hay recuperación por correo.</small><button class="action full" value="login">Iniciar sesión</button><button value="register">Crear cuenta</button></form>')+'<div class="err" role="alert" id="msg"></div></div>'
 $('close').onclick=()=>dialog.close();dialog.showModal()
 if(user){
  $('export').onclick=()=>{const a=document.createElement('a');a.download='nihongo-progreso.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(P)]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
  $('logout').onclick=async()=>{if(saving)return toast('Espera al guardado.');if(blocked&&!confirm('Hay cambios sin guardar. ¿Cerrar sesión de todos modos?'))return;try{await post('logout',{});blocked=false;location.reload()}catch(e){$('msg').textContent=e.message}}
 }else if(!localOnly)$('auth').onsubmit=async e=>{
  e.preventDefault()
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
function missed(){return Object.keys(P.wrong).map(k=>byID.get(k)).filter(Boolean)}
function pending(){return pool.kanji.filter(x=>P.cards[x.key]?.due<=Date.now())}
function stats(){
 const one=(ico,n,label,c)=>'<div class="row card"><span class="badge c'+c+'">'+icon(ico)+'</span><div><strong>'+n+'</strong><small>'+label+'</small></div></div>'
 return '<div class="grid stats">'+one('target',(P.dates[days()]||0)+' / '+P.goal,'Objetivo diario',0)+one('book',Object.keys(P.seen).length+' / 25','Temas estudiados',1)+one('cards',pending().length,'Repasos pendientes',2)+'</div>'
}
function tiles(modes=drills){
 return '<div class="grid tiles">'+modes.map(([m,title,sub,sym],i)=>'<a class="card tile" href="#'+m+'"><span lang="ja" class="badge c'+i%6+'">'+sym+'</span><span>'+title+'<small>'+sub+'</small></span>'+icon('chev')+'</a>').join('')+'</div>'
}
function home(){
 const l=lessons[P.last-1]
 view.innerHTML='<div class="hero">'+art+'<div><span class="micro">日本語　/　Tema '+num(l.unit)+' de 25</span><h1>'+l.title+'</h1><p><span lang="ja">'+l.pattern+'</span> · '+vocab.filter(x=>x.unit===l.unit).length+' palabras</p>'+action(P.seen[l.unit]?'Repasar tema':'Estudiar tema','tema/'+l.unit)+'</div></div>'+stats()+(pending().length?section('Para hoy',action('Repasar kanji','repaso','ghost')):'')+section('Práctica rápida',action('Ver todo','practica','ghost'))+tiles(drills.slice(0,6))+section('Tu curso',action('Los 25 temas','curso','ghost'))+lessonGrid(lessons.slice(Math.min(P.last-1,22),Math.min(P.last+2,25)))
}
function lessonGrid(ls){return '<div class="grid">'+ls.map(l=>'<a class="card lesson" href="#tema/'+l.unit+'"><div class="split"><span class="micro">Tema '+num(l.unit)+'</span>'+(P.seen[l.unit]?icon('check'):'')+'</div><h3>'+l.title+'</h3><b lang="ja">'+l.pattern+'</b><small>'+vocab.filter(w=>w.unit===l.unit).length+' palabras · '+l.examples.length+' ejemplos</small></a>').join('')+'</div>'}
function sound(text){return '<button class="ghost" aria-label="Escuchar en japonés" data-say="'+escapeHTML(text)+'">'+icon('audio')+'</button>'}
function speak(text,rate=.86){
 if(!window.speechSynthesis)return toast('Este navegador no admite lectura en voz alta.')
 const v=new SpeechSynthesisUtterance(text);v.lang='ja-JP';v.rate=rate
 const voice=speechSynthesis.getVoices().find(x=>x.lang.toLowerCase().startsWith('ja'))
 if(voice)v.voice=voice
 v.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('No hay voz japonesa disponible. Instala una voz en japonés para el dictado.')}
 speechSynthesis.cancel();speechSynthesis.speak(v)
}
window.speechSynthesis?.getVoices()
view.addEventListener('click',e=>{const el=e.target.closest('[data-say]');if(el)speak(el.dataset.say,el.dataset.slow?0.6:.86)})
function furigana(){return '<label class="row"><input type="checkbox" id="fur" '+(P.furigana?'checked':'')+'> Furigana</label>'}
function bindFur(){if($('fur'))$('fur').onchange=e=>{P.furigana=e.target.checked;document.documentElement.classList.toggle('hide',!P.furigana);save()}}
function reader(unit){
 const l=lessons[unit-1];P.last=unit;save()
 const terms=vocab.filter(w=>w.unit===unit)
 view.innerHTML=page('Tema '+num(unit)+'　·　第'+unit+'課',l.title,l.pattern)+'<div class="row wrap">'+action('Practicar','gap/'+unit)+action('Vocabulario','vocab/'+unit,'action dark')+action('Dictado','audio/'+unit,'ghost')+furigana()+'</div><div class="grid section" id="reader"><div class="stack"><div class="card padded"><h2>Cómo se usa</h2><p>'+l.explain+'</p><div class="note">'+l.note+'</div></div><div class="card"><h2>En contexto</h2>'+l.examples.map((e,i)=>'<div class="vrow"><div>'+(e.ask?'<small>Diálogo</small><div class="reading" lang="ja">'+ruby(e.ask)+'</div>':'')+'<div class="reading" lang="ja">'+ruby(e.jp)+'</div><p>'+e.es+'</p></div>'+sound(plain((e.ask||'')+e.jp))+'</div>').join('')+'</div><div class="row wrap">'+action('Traducir frases','translation/'+unit,'ghost')+action('Conversar','talk/'+unit,'ghost')+'</div><button id="complete" class="action full">'+(P.seen[unit]?'Continuar':'Marcar estudiado y continuar')+icon('arrow')+'</button></div><div class="card"><h2>Vocabulario · '+terms.length+'</h2>'+terms.map(w=>'<div class="vrow"><div><b lang="ja">'+w.h+'</b><p>'+w.es.split('/').join(' · ')+'</p></div>'+sound(w.h)+'</div>').join('')+'</div></div>'
 bindFur()
 $('complete').onclick=()=>{P.seen[unit]=true;P.last=Math.min(unit+1,25);save();location.hash=unit===25?'curso':'tema/'+P.last}
}
function progress(){
 const total=Object.values(P.stats).reduce((a,v)=>a+v.n,0)
 view.innerHTML=page('Tu actividad','Progreso',total+' respuestas guardadas · '+Object.keys(P.dates).length+(Object.keys(P.dates).length===1?' día de práctica':' días de práctica'))+stats()+section('Objetivo diario')+'<form class="row wrap" id="goal"><input aria-label="Preguntas al día" required type="number" min="1" max="500" value="'+P.goal+'"><span>preguntas al día</span><button>Guardar</button></form>'+section('Aciertos por actividad')+'<div id="chart" class="card">'+(total?Object.entries(P.stats).map(([m,v])=>'<div class="row"><div style="width:60%">'+typeName(m)+track(100*v.sum/v.n)+'</div><small class="end">'+v.sum+' / '+v.n+' · '+Math.round(100*v.sum/v.n)+'%</small></div>').join(''):'Tus resultados aparecerán aquí al practicar.')+'</div>'+section('Últimos simulacros')+P.exam.map(e=>'<div class="vrow">'+escapeHTML(e.day)+'<b>'+e.score+' / '+e.n+'</b></div>').join('')+action('Hacer simulacro','exam','ghost')
 $('goal').onsubmit=e=>{e.preventDefault();P.goal=Number(e.target.elements[0].value);save();progress()}
}
const field=(label,id,opts)=>'<label class="field">'+label+'<select id="'+id+'">'+opts.map((op,i)=>'<option value="'+i+'">'+op+'</option>').join('')+'</select></label>'
const numberField=(label,id,n,max=300)=>'<label class="field">'+label+'<input type="number" id="'+id+'" min="1" max="'+max+'" required value="'+n+'"></label>'
const unitNames=m=>m==='kanji'?grupos:m==='count'?counting.map(x=>x[0]):lessons.map(l=>l.title)
function setup(m,unit){
 const isK=m==='kanji',count=m==='count',exam=m==='exam',verb=m==='verb',hasDir=['kanji','vocab','translation'].includes(m)
 const selectable=isK||count||verb||m==='vocab'
 const names=unitNames(m)
 const picked=new Set(unit&&unit<=names.length?[unit]:names.map((_,i)=>i+1))
 const all=exam?['vocab','gap','part','verb','translation'].flatMap(x=>pool[x]):pool[m]
 const available=new Set(all.map(x=>x.unit))
 view.innerHTML=page('Práctica　/　練習',typeName(m),{
  kanji:'Separa las lecturas de los compuestos. El repaso prioriza las tarjetas vencidas y después las nuevas.',
  vocab:'Rondas libres de vocabulario. Los sinónimos registrados suman medio punto.',
  audio:'Escucha la frase a velocidad normal o lenta. Usa una voz japonesa del dispositivo.',
  verb:'Elige los temas de origen de los verbos y la forma que quieres practicar.',
  exam:'Mezcla vocabulario, huecos, partículas, verbos y traducción. Las soluciones aparecen al final.',
  talk:'Lee la intervención, escucha la pregunta y responde en japonés siguiendo la pista.',
  part:'Busca la partícula adecuada según el significado. Los temas sin esta práctica quedan desactivados.',
  count:'Practica las lecturas especiales según el objeto, el día o la hora.',
  gap:'Completa el hueco en japonés. Después podrás ver la frase entera y su explicación.',
  translation:'Compara tu versión con la traducción propuesta. Puedes aceptar otras soluciones válidas.'
 }[m])+
 '<form class="stack" id="prefs"><div class="card stack"><div class="split"><h3>'+(count?'Categorías':isK?'Lecciones de kanji':'Temas del curso')+'</h3><div class="filters"><button class="chip" type="button" id="all">Todos</button>'+(isK?'<button type="button" class="chip" id="no2">Sin números</button>':'')+'<button type="button" class="chip" id="none">Ninguno</button></div></div><div class="'+(count||isK?'filters':'unitgrid')+'">'+names.map((name,i)=>'<button type="button" title="'+name+'" aria-label="'+(i+1)+' · '+name+'" data-u="'+(i+1)+'" '+(available.has(i+1)?'':'disabled')+'>'+num(i+1)+(isK||count?' · '+name:'')+'</button>').join('')+'</div><small id="range"></small></div><div class="card stack"><div class="row wrap">'+
 (isK?field('Baraja','kind',['Individuales','Compuestos','Ambos'])+field('Orden','order',['Repaso espaciado','Aleatorio','Solo pendientes']):'')+
 (hasDir?field('Dirección','dir',[isK?'Kanji → Hiragana':m==='vocab'?'Hiragana → Español':'Japonés → Español',isK?'Español → Hiragana y kanji':m==='vocab'?'Español → Hiragana':'Español → Japonés','Mezclada']):'')+
 (verb?field('Forma','form',['Todas',...forms]):'')+
 (selectable?field('Respuesta','method',isK?['Seis opciones','Teclado','Dibujar kanji']:['Seis opciones','Escribir']):'')+
 numberField('Preguntas','size',exam?20:10)+(exam?numberField('Minutos','minutes',15,180):'')+'</div>'+
 '<div class="row wrap">'+furigana()+'<label class="row"><input type="checkbox" id="rom" checked> Rōmaji → hiragana al escribir</label></div>'+
 (isK?'<small>Con kanji individuales escribe solo la lectura del carácter destacado. Por ejemplo, en 食べる corresponde た. También puedes responder con la palabra entera cuando aparece su terminación.</small>':'')+
 '<div class="split"><span id="amount"></span><button class="action" id="begin">Empezar '+icon('arrow')+'</button></div></div></form><div id="preview"></div>'
 bindFur()
 const value=id=>Number($(id)?.value||0)
 function list(){
  return all.filter(x=>picked.has(x.unit)&&(!hasDir||value('dir')===2||Number(x.rev)===value('dir'))&&(!exam||!x.rev)&&
   (!verb||!value('form')||x.form===value('form')-1)&&(!isK||(value('kind')===2||Number(!!x.compound)===value('kind'))&&(value('order')!==2||P.cards[x.key]?.due<=Date.now())))
 }
 function update(){
  if(isK){
   const draw=value('method')===2
   if(draw)$('dir').value='1'
   $('dir').disabled=draw
  }
  const set=list(),n=Math.max(0,Math.min(set.length,value('size')))
  $('prefs').querySelectorAll('[data-u]').forEach(b=>{const on=picked.has(+b.dataset.u)&&!b.disabled;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',String(on))})
  const active=names.filter((_,i)=>picked.has(i+1)&&available.has(i+1))
  $('range').textContent=active.length<=3?active.join(' · '):active.length+' bloques seleccionados'
  $('amount').textContent=set.length?n+' de '+set.length+' preguntas disponibles':isK&&value('order')===2?'No tienes repasos vencidos.':'Selecciona otro bloque para practicar.'
  $('begin').disabled=!set.length
  if(isK){
   const entries=[...new Map(set.map(x=>[x.detail,x])).values()]
   $('preview').innerHTML=section('Explora el mazo')+'<details class="card"><summary>'+entries.length+' fichas · Mostrar lecturas y significados</summary>'+entries.map(x=>'<div class="vrow"><span>'+x.detail+(x.context?'　('+x.context+')':'')+'</span>'+sound(x.context||x.audio)+'</div>').join('')+'</details>'
  }
 }
 $('prefs').onclick=e=>{
  const n=+e.target.dataset.u,id=e.target.id
  if(n){picked.has(n)?picked.delete(n):picked.add(n)}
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
  let deck=random
  if(exam){
   const sets=shuffle([...new Set(items.map(x=>x.m))]).map(k=>random.filter(x=>x.m===k))
   deck=[]
   while(sets.some(s=>s.length))for(const group of sets)if(group.length)deck.push(group.pop())
  }
  begin(deck.slice(0,value('size')),{m,items,draw:value('method')===2,manual:!!value('method'),rom:$('rom').checked,minutes:value('minutes')})
 }
}
function begin(deck,settings){
 if(!deck.length)return toast('No hay preguntas pendientes.')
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
 return '<label class="field">'+label+'<input class="response" data-jp="'+Number(jp)+'" autocomplete="off" autocapitalize="off" spellcheck="false" id="answer'+i+'" placeholder="'+(jp&&S.settings.rom?'Ej. nihon → にほん':'Tu respuesta')+'"></label>'
}
const score=()=>S.results.reduce((n,r)=>n+r.mark,0)
function draw(){
 const {deck,pos,settings:o}=S
 S.checked=false
 const c=deck[pos],k=c.m==='kanji',audio=c.m==='audio',multi=c.m==='part'||(!o.manual&&['kanji','vocab','count','verb'].includes(c.m))
 const pair=c.answer.length===2,opts=multi?choices(c,o.items):[]
 const hasKana=!multi&&c.jp
 const title=typeName(c.m)+' · '+(c.m==='count'?counting[c.unit-1][0]:k?'Lección '+c.unit:'Tema '+c.unit)
 view.innerHTML='<div class="session stack"><div class="split"><button class="ghost" id="quit">← Salir</button><small>'+title+'</small>'+(o.minutes?'<b class="num" id="clock"></b>':furigana())+'</div><div class="card quiz"><div class="split"><strong>Pregunta '+(pos+1)+' de '+deck.length+'</strong><small id="score">'+(o.minutes?'Simulacro':score()+(score()===1?' punto':' puntos'))+'</small></div><div id="bar">'+track(100*pos/deck.length)+'</div><div class="question"><p>'+c.prompt+'</p>'+
 (audio?'<div class="row"><button class="action" data-say="'+c.audio+'">'+icon('audio')+' Escuchar</button><button data-say="'+c.audio+'" data-slow="1">Lento</button></div>':
 '<h2 class="'+(k&&!c.rev||c.m==='count'?'big':'')+'">'+(o.minutes?plain(c.q):ruby(c.q))+'</h2>')+
 (c.hint?'<p>'+c.hint+'</p>':'')+(c.context&&!c.rev?'<small>En '+c.context+' · '+c.detail.split(' · ').at(-1)+'</small>':'')+(pair&&c.context&&/^[一-龠][ぁ-ん]+$/.test(c.context)?'<small>Escribe el kanji que precede a '+c.context.slice(1)+'</small>':'')+(c.m==='talk'?sound(plain(c.q)):'')+'</div>'+
 '<form id="answerForm">'+(multi?'<div class="grid answers">'+opts.map((opt,i)=>'<button type="button" data-i="'+i+'">'+opt+'</button>').join('')+'</div>':
 '<div class="row inputs">'+inputBox(pair?'Lectura en hiragana':'Respuesta',0,c.jp)+(pair?inputBox('Kanji',1,false):'')+'</div>'+
 (hasKana?'<label class="row"><input type="checkbox" id="convert" '+(o.rom?'checked':'')+'> Convertir rōmaji en hiragana</label>':''))+
 (pair&&!multi?'<details id="pen" '+(o.draw?'open':'')+'><summary>Dibujar kanji</summary><div id="drawing"></div></details>':'')+'<div class="hidebox" id="feedback" aria-live="polite"></div><div class="split actions"><button class="ghost" type="button" id="skip">No lo sé</button><button class="action end" id="next" '+(multi?'style="display:none"':'')+'>'+(o.minutes?'Responder':'Comprobar')+'</button></div></form></div></div>'
 bindFur()
 if($('convert'))$('convert').onchange=e=>o.rom=e.target.checked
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
  if(S.checked)return
  if(o.minutes&&Date.now()-S.start>=o.minutes*60000)return finish(true)
  S.checked=true
  if(hasKana&&o.rom&&ans.length)ans[0]=romaji(ans[0])
  if(k&&c.context&&!c.rev&&ans[0]&&/^[一-龠][ぁ-ん]+$/.test(c.context)&&ans[0]===primary(c.answer[0])+c.context.slice(1))ans[0]=primary(c.answer[0])
  const result={c,ans,mark:grade(c,ans)}
  S.results.push(result)
  if(o.minutes){nextQuestion();return}
  record(result)
  if($('pen'))$('pen').open=false
  inputs.forEach(el=>el.readOnly=true)
  view.querySelectorAll('[data-i]').forEach(el=>{
   const a=opts[+el.dataset.i];el.disabled=true
   if(grade(c,a.split(' · '))===1)el.className='good'
   else if(a===ans.join(' · '))el.className='bad'
  })
  $('skip').style.display='none'
  $('bar').innerHTML=track(100*(pos+1)/deck.length)
  $('next').style.display='flex';$('next').textContent=pos+1===deck.length?'Ver resultado':'Siguiente →'
  const feedback=()=>{
   const v=result.mark,box=$('feedback')
   $('score').textContent=score()+(score()===1?' punto':' puntos')
   box.className='feedback '+(v===1?'good':v?'partial':'bad')
   const text=v===1?'Correcto':v?'Semicorrecto · +0,5':c.review?'Compara tu versión':'Para repasar'
   const days=k?Math.round((P.cards[c.key].due-Date.now())/86400000):0
   box.innerHTML='<div class="split"><strong>'+text+(k?' · Repaso en '+(days?days+(days===1?' día':' días'):'10 min'):'')+'</strong>'+sound(c.context||c.audio)+'</div>'+
   (['gap','part','talk','audio'].includes(c.m)?'<b>'+c.answer[0]+'</b><br>':'')+c.detail+
   (v===.5&&c.m==='vocab'?'<br>El significado es aproximado. Arriba tienes la traducción de referencia.':'')+
   (c.tip?'<details><summary>Ver explicación</summary><small>'+c.tip+'</small></details>':'')+
   (v===0&&c.review&&ans.some(Boolean)?'<button type="button" class="smallbtn" id="accept">Mi versión también es válida</button>':'')
   if($('accept'))$('accept').onclick=()=>{result.mark=1;P.stats[c.m].sum++;delete P.wrong[c.key];save();feedback()}
  }
  feedback()
  $('next').scrollIntoView({block:'nearest'})
 }
 $('quit').onclick=()=>{if(!o.minutes||confirm('¿Salir sin guardar el simulacro?'))route()}
 $('skip').onclick=()=>submit([])
 view.querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>submit(opts[+el.dataset.i].split(' · ')))
 $('answerForm').onsubmit=e=>{e.preventDefault();if(S.checked)nextQuestion();else if(!multi)submit(inputs.map(i=>i.value.trim()))}
 if(o.minutes)tick()
 if(inputs.length&&innerWidth>700)inputs[0].focus({preventScroll:true})
}
function record({c,mark},defer=false){
 const stat=P.stats[c.m]??={n:0,sum:0};stat.n++;stat.sum+=mark
 P.dates[days()]=(P.dates[days()]||0)+1
 if(c.m==='kanji')P.cards[c.key]=schedule(P.cards[c.key],mark,Date.now())
 if(mark===1)delete P.wrong[c.key];else P.wrong[c.key]=(P.wrong[c.key]||0)+1
 if(!defer)save()
}
function nextQuestion(){if(++S.pos===S.deck.length)finish();else draw()}
function finish(expired=false){
 clearInterval(timer)
 S.finished=true
 const {deck,settings:o,results}=S
 if(o.minutes){
  for(const c of deck.slice(results.length))results.push({c,ans:[],mark:0})
  results.forEach(r=>record(r,true))
  P.exam.unshift({day:days(),score:score(),n:deck.length});P.exam.length=Math.min(20,P.exam.length);save()
 }
 const errors=results.filter(r=>r.mark<1)
 view.innerHTML=page(expired?'Tiempo agotado':'Sesión terminada',score()+' / '+deck.length+' puntos',Math.round(100*score()/deck.length)+' % · '+errors.length+' para repasar')+
 '<div class="row wrap">'+(errors.length?'<button class="action" id="retry">Repasar fallos</button>':'')+'<button id="restart">Nueva ronda</button>'+action('Inicio','inicio','ghost')+'</div>'+section('Corrección')+results.map(r=>'<div class="card vrow"><div><strong>'+r.c.detail+'</strong><p>Tu respuesta · '+escapeHTML(r.ans.join(' · ')||'Sin respuesta')+'</p>'+(r.c.tip?'<small>'+r.c.tip+'</small>':'')+'</div><b class="chip '+(r.mark===1?'good':r.mark?'partial':'bad')+'">'+r.mark+'</b></div>').join('')
 if($('retry'))$('retry').onclick=()=>begin(errors.map(r=>r.c),{...o,minutes:0})
 $('restart').onclick=()=>route()
 window.scrollTo(0,0)
}
function review(m){
 const errors=m==='errores',items=errors?missed():pending()
 view.innerHTML=page('Repaso',errors?'Mis errores':'Kanji pendientes',errors?'Aquí se quedan las respuestas fallidas y parciales hasta que las aciertes.':'Tarjetas cuyo intervalo de repaso ya ha terminado.')+
 (items.length?'<button class="action" id="startReview">Repasar '+items.length+' preguntas</button>'+section('Para practicar')+items.map(c=>'<div class="vrow"><div><b>'+typeName(c.m)+' · '+c.unit+'</b><p>'+c.detail+'</p></div>'+sound(c.audio)+'</div>').join(''):'<div class="card stack"><h2>Todo al día</h2>'+action('Elegir otra práctica','practica')+'</div>')
 if(items.length)$('startReview').onclick=()=>begin(shuffle(items),{m,items,rom:true,manual:true})
}
function route(){
 clearInterval(timer);window.speechSynthesis?.cancel();S=null
 const [m,raw]=location.hash.slice(1).split('/'),unit=Number(raw)
 const current=m==='tema'?'curso':m==='repaso'?'kanji':navigation.some(x=>x[0]===m)?m:pool[m]?'practica':'inicio'
 document.documentElement.classList.toggle('hide',!P.furigana)
 $('nav').innerHTML=navigation.map(([k,label,ic],i)=>(i===3?'<span class="navlabel">Entrenamiento</span>':i===6?'<span class="navlabel">Seguimiento</span>':'')+'<a href="#'+k+'" class="nav '+(k===current?'active':'')+'">'+icon(ic)+label+(k==='errores'&&missed().length?'<b>'+missed().length+'</b>':'')+'</a>').join('')
 $('account').innerHTML=icon('user')+(user?escapeHTML(user.name):localOnly?'Invitado':'Entrar')
 $('crumb').innerHTML='<small>Japonés　/　</small>'+navigation.find(x=>x[0]===current)[1]
 $('user').innerHTML='<a class="nav" href="#repaso">'+icon('clock')+'Pendientes <b>'+pending().length+'</b></a>'
 if(m==='curso')view.innerHTML=page('01 — 25','Temario','Recorre las lecciones en orden o abre la que estás estudiando en clase.')+lessonGrid(lessons)
 else if(m==='tema'&&Number.isInteger(unit)&&lessons[unit-1])reader(unit)
 else if(m==='practica')view.innerHTML=page('練習','Elige cómo practicar','Configura la cantidad, el tipo de respuesta y los temas de cada sesión.')+tiles()+section('Para repasar')+'<div class="row wrap">'+action('Kanji pendientes','repaso','ghost')+action('Mis errores','errores','ghost')+'</div>'
 else if(m==='escritura')writing()
 else if(m==='progreso')progress()
 else if(m==='errores'||m==='repaso')review(m)
 else if(m==='ayuda'){
  view.innerHTML=page('Guía','Cómo estudiar','Empieza por un tema, lee los ejemplos y prueba una ronda corta.')+'<div class="stack">'+[
   ['¿Por dónde empiezo?','En Temario elige una lección. Desactiva el furigana para ocultar la lectura de los kanji. Escucha los ejemplos y marca el tema como estudiado cuando termines.'],
   ['¿Puedo dibujar con el dedo?','En Kanji, elige Dibujar kanji como respuesta. Escribe la lectura y dibuja cada carácter en su cuadrícula. Toca una de las seis sugerencias para insertarla. En Escritura puedes practicar sin puntuación y ver el orden de los trazos.'],
   ['¿Cómo escribo en japonés?','Con el conversor activo, escribe gakkou para がっこう y shashin para しゃしん. Para ん antes de una vocal usa un apóstrofo. Escribe ha para は, he para へ y wo para を. También puedes usar el teclado japonés de tu dispositivo.'],
   ['¿Qué cuenta como acierto?','El vocabulario español admite sinónimos de la lista por medio punto. En traducciones puedes aceptar tu propia variante tras consultar el modelo. En los simulacros se puntúan las soluciones registradas.'],
   ['¿Cómo funciona el repaso?','Los dos sentidos de cada tarjeta de kanji se guardan por separado. Tras un error vuelve en 10 minutos. Si aciertas, los intervalos son 1, 3, 7, 14, 30 y 60 días. Usa Pendientes para limitarte a las vencidas.'],
   ['¿Por qué hay once lecciones de kanji?','Los kanji tienen su propia numeración. Pulsa Sin números para excluir la lección 2 y practicar los 100 restantes. En palabras con varias lecturas se evalúa la que aparece en esta ficha.'],
   ['¿Cómo funciona el audio?','La pronunciación usa la síntesis de voz del navegador, que necesita una voz japonesa disponible. El botón Lento reduce la velocidad. Los dictados admiten la frase en kana o la escritura del modelo.'],
   ['¿Dónde se guardan mis resultados?','Como invitado se guardan en este navegador. Al registrarte en la web se copian a tu cuenta. Iniciar sesión abre el historial de esa cuenta. Evita editar desde dos dispositivos a la vez.']
  ].map(([title,t])=>'<details class="card"><summary><strong>'+title+'</strong></summary><p>'+t+'</p></details>').join('')+'</div>'
 }
 else if(Object.hasOwn(pool,m)||m==='exam')setup(m,Number.isInteger(unit)&&unit>0?unit:0)
 else home()
 window.scrollTo(0,0)
}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash===location.hash){e.preventDefault();route()}})
window.addEventListener('hashchange',route)
route()
