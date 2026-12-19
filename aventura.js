// Las paradas conservan su numeración aunque el katakana tenga un viaje independiente.
const islands=[
 ['El jardín de Miko','cat','Encuentra al gatito','Mi amigo se ha escondido en el jardín. Aprende las letras para leer sus pistas.',[
  [1,0,'El primer cartel pide seguir el sendero azul. ¿Qué palabra significa azul?'],
  [2,0,'Hay un caqui bajo el árbol. Busca su nombre.'],
  [3,0,'Miko huele sushi. ¿Qué pone en el puesto de sushi?'],
  [4,0,'Junto a la puerta hay unos zapatos. Lee su etiqueta.'],
  [5,0,'¡Hay huellas! Toca la palabra que significa gato.']
 ]],
 ['El bosque de los cuentos','tree','El libro perdido','Sigue las pistas del bosque para recuperar el libro de Miko.',[
  [6,0,'Busca la palabra que significa flor.'],[7,0,'Elige un melocotón para el camino.'],
  [8,0,'¡Todo se vuelve blanco! Busca la palabra nieve.'],[9,0,'La última pista está en la flor de cerezo.'],
  [10,0,'Hemos llegado a la biblioteca. ¿Cómo se dice libro?']
 ]],
 ['La estación del tren','train','¡Que sale el tren!','Reconoce rayitas y círculos para preparar la mochila de Miko.',[
  [11,0,'Cierra la casa. Necesitamos la llave.'],[12,0,'Para beber en el tren, lleva agua.'],
  [13,0,'Vamos a llamar a casa. Busca teléfono.'],[14,0,'Hace sol. Guarda el sombrero.'],
  [15,0,'Para escribir en el viaje solo falta un lápiz.']
 ]],
 ['La ciudad de los sonidos','town','Envía una postal','Junta sonidos, reconoce las pausas y manda una postal desde la ciudad.',[
  [16,0,'Elige una foto para la postal.'],[17,0,'Cuesta cien yenes. Busca la palabra cien.'],
  [19,0,'La postal es para el colegio. Encuentra colegio.'],[19,4,'Se hace tarde. Busca un reloj.'],
  [19,1,'Solo falta el sello para enviarla.']
 ]],
 ['La calle de los carteles','shop','Una tarde con Ai','Descifra los carteles en katakana para encontrar a Ai.',[
  [20,0,'Busca el nombre de Ai en la lista.'],[21,0,'Ai compra un caqui. ¿Qué etiqueta lee?'],
  [22,0,'Quieres un helado. ¿Qué pone en el puesto?'],[23,0,'Mañana tienes un examen. Busca examen.'],
  [24,0,'Para terminar el día, ¿dónde se juega al tenis?']
 ]],
 ['El mercado del puerto','boat','La compra de Miko','Lee los nombres de los objetos de la lista del mercado.',[
  [25,0,'Para cortar la fruta hace falta un cuchillo.'],[26,0,'Busca un tomate.'],[27,0,'La bicicleta necesita un neumático.'],
  [28,0,'¿Con qué sacarás una foto? Busca cámara.'],[29,0,'La última etiqueta dice vino. ¿Cuál es?']
 ]],
 ['El barrio de los talleres','bus','De vuelta a casa','Distingue los signos con marcas para encontrar el camino a casa.',[
  [30,0,'¿Cómo se escribe vidrio?'],[31,0,'Escucha el tiempo en la radio. Busca radio.'],
  [32,0,'Busca la salida por la puerta.'],[34,0,'Compra pan antes de volver.'],[33,0,'Busca la parada del autobús.']
 ]],
 ['El café del lago','cake','Merienda con Miko','Aprende las vocales largas y prepara una merienda junto al lago.',[
  [35,0,'Antes de salir, elige una camisa.'],[36,0,'¿Cómo se escribe noticias?'],
  [37,0,'Miko quiere un zumo.'],[38,1,'La otra bebida es café.'],[38,0,'Para compartir elegimos una tarta.']
 ]],
 ['La feria de verano','gift','Una tarde de feria','Usa tus primeros saludos, números y kanji en la feria.',[
  [39,1,'Es mediodía. Saluda a la persona del puesto.'],[41,2,'Quieres tres globos. Elige el número tres.'],
  [42,1,'Tu boleto es el siete. ¿Cómo se lee?'],[43,4,'Tienes sed. ¿Qué kanji significa agua?'],
  [40,0,'Te dan un regalo. ¿Cómo das las gracias?']
 ]],
 ['La escuela de Miko','school','Tu primer día de clase','Hoy eres Yuki. Saluda, di tu nombre y responde a tu nueva clase.',[
  [47,0,'Es la primera vez que os veis. Di «Encantada de conocerte».'],
  [47,1,'Preséntate con tu nombre. Eres Yuki.'],[45,1,'Cuenta que eres estudiante.'],
  [46,1,'Te preguntan がくせいですか。 Responde que sí, que eres estudiante.'],
  [47,3,'Cierra tu presentación con «Un placer».']
 ]]
]
const routesZero=[[0,1,2,3,8,9],[4,5,6,7]]
const islandLevels=area=>zeroLevels.filter(l=>l.area===area)
const islandMap=area=>'cero/mundo/'+(area+1)
const islandTest=area=>'cero/reto/'+(area+1)
const hasStamp=area=>P.journey['w'+area]>=4
const canVisit=area=>islandLevels(area).every(zeroPassed)
function nextIsland(kata=false){
 const route=routesZero[+kata]
 // Si ya avanzaste antes de que hubiera sellos, conserva tu siguiente nivel.
 const pending=zeroNext(kata)
 const previous=route[route.indexOf(pending?.area)-1]
 if(previous!==undefined&&canVisit(previous)&&!hasStamp(previous)){
  const started=islandLevels(pending.area).some(l=>l.id in P.zero||Object.keys(P.journey).some(k=>k.startsWith('m'+l.id+'-')))
  if(!started)return previous
 }
 return pending?.area??route.find(a=>!hasStamp(a))??route.at(-1)
}
function checkpoint(area){
 const stages=islands[area][4],words=islandLevels(area).flatMap(l=>l.words)
 return stages.map(([id,n,scene],i)=>{
  const item=zeroLevels[id-1].words[n],answer=item.jp
  const group=zeroLevels[id-1].words
  const distractors=shuffle((group.length>=4?group:words).filter(w=>w.jp!==answer))
  return {key:id+'-trip-'+i,id,item,answer,scene,mode:'word',options:shuffle([answer,...distractors.slice(0,3).map(w=>w.jp)])}
 })
}
function missionParts(l){
 const deck=zeroQuestions(l),parts=[]
 const titles={read:'Lee los signos',sign:'Escucha y elige',meaning:'Adivina el significado',word:'Busca la palabra',build:'Construye la palabra'}
 for(const kind of l.letters.length?['read','sign','build']:['meaning','word']){
  const qs=deck.filter(q=>q.mode===kind||kind==='build'&&q.mode==='meaning')
  const steps=Math.ceil(qs.length/5)
  for(let i=0;i<steps;i++){
   const take=Math.ceil(qs.length/(steps-i))
   const key='m'+l.id+'-'+parts.length
   parts.push({key,kind,title:titles[kind]+(steps>1?' · '+(i+1):''),questions:qs.splice(0,take)})
  }
 }
 return parts
}
const partPassed=part=>P.journey[part.key]>=80
function partProgress(l,parts){
 return zeroPassed(l)?parts.length:parts.filter(partPassed).length
}
function keepPart(l,part,parts,pct){
 P.journey[part.key]=Math.max(P.journey[part.key]||0,pct)
 if(parts.every(partPassed)){
  const total=parts.reduce((sum,m)=>sum+m.questions.length,0)
  const result=parts.reduce((sum,m)=>sum+P.journey[m.key]*m.questions.length,0)
  P.zero[l.id]=Math.max(P.zero[l.id]||0,Math.round(result/total))
 }
}

function stampPic(area){
 return zeroPic({pic:islands[area][1]},area+1)
}
function mapArt(area){
 const use=(pic,x,y,size)=>'<use href="#ill-'+pic+'" x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'"/>'
 return '<svg class="tripArt" preserveAspectRatio="xMinYMax slice" aria-hidden="true" viewBox="0 0 360 224"><circle fill="var(--sun)" cx="225" cy="106" r="95" opacity=".8"/>'+
 '<path fill="#ffffff85" d="M22 76q6-23 27-19 27-34 46 3 26-8 30 16ZM245 50q8-16 21-14 28-32 48 0 20 0 29 14Z"/>'+
 '<path fill="#7daf98" d="M0 225Q56 92 214 183Q311 121 361 195V225"/><path fill="#448873" d="M0 225Q164 143 360 203V225"/>'+
 use('tree',282,80,89)+use('sensei',102,8,198)+use(islands[area][1],24,92,115)+use('flower',288,157,49)+'</svg>'
}
function nextJourney(kata){
 const area=nextIsland(kata),next=islandLevels(area).find(l=>!zeroPassed(l))
 if(next)return {title:next.title,link:'cero/'+next.id,level:next}
 return hasStamp(area)?null:{title:islands[area][2],link:islandTest(area)}
}
function zeroMap(kata=false,area=nextIsland(kata)){
 const route=routesZero[+kata],number=route.indexOf(area)+1
 const levels=islandLevels(area),next=levels.find(l=>!zeroPassed(l)),earned=route.filter(hasStamp).length
 const [title,,challenge,intro]=islands[area],passed=hasStamp(area)
 const following=nextJourney(kata)
 const accent=['#ffaf58','#5bb391','#83b6df','#aa8ad2','#ec9eaf','#5caebc','#74a9d8','#d9ac72','#ef8897','#84be92'][area]
 const link=next?'cero/'+next.id:!passed?islandTest(area):following?following.link:kata?'cero':'tema/1'
 const label=next?(next.id in P.zero||partProgress(next,missionParts(next))?'Continuar':'Empezar')+' · Nivel '+next.number:!passed?'Jugar el reto':following?'Seguir el viaje':kata?'Volver al inicio':'Ir al tema 1'
 const path=zeroPath(kata),stars=path.reduce((n,l)=>n+zeroStars(P.zero[l.id]),0)
 const wrong=zeroErrors(kata).length
 const passport='cero/pasaporte'+(kata?'/katakana':'')
 const dock=route.map((a,i)=>'<a href="#'+islandMap(a)+'" aria-label="Mundo '+(i+1)+' · '+islands[a][0]+'" '+(a===area?'aria-current="page"':'')+'>'+stampPic(a)+'<b>'+(hasStamp(a)?'✓':i+1)+'</b></a>').join('')
 view.innerHTML='<div class="trip stack" style="--place:'+accent+'"><div class="split tripBar">'+wallet(kata)+'<a href="#'+passport+'">'+icon('book')+' Pasaporte · '+earned+'/'+route.length+'</a></div>'+
 '<section class="tripHero"><div><span class="micro">Mundo '+number+' de '+route.length+' · '+(kata?'Katakana':area<8?'Hiragana':'Primeras frases')+'</span><h1>'+title+'</h1><p>'+(passed?'¡Sello conseguido! Vuelve a jugar o sigue tu viaje.':intro)+'</p>'+action(label,link)+'</div>'+mapArt(area)+'</section>'+
 '<nav aria-label="Mundos" class="tripDock">'+dock+'</nav>'+
 '<div class="tripColumns"><section class="trail"><div class="split"><h2>Tu camino</h2><small>'+levels.filter(zeroPassed).length+' de '+levels.length+' niveles</small></div>'+
 levels.map(l=>{
  const parts=missionParts(l),n=partProgress(l,parts),now=l===next
  return '<a class="trailStop '+(now?'current':zeroPassed(l)?'passed':'')+'" href="#cero/'+l.id+'"><span class="stopArt">'+zeroPic(l,l.id)+'</span><span class="stopWord"><small>'+(now?'Estás aquí · ':'')+'Nivel '+l.number+'</small><strong>'+l.title+'</strong><small>'+(zeroPassed(l)?'Completado':n+' / '+parts.length+' misiones')+'</small></span>'+(zeroPassed(l)?zeroMedal(l):icon(now?'arrow':'chev'))+'</a>'
 }).join('')+
 '<a class="trailStop finale '+(!next&&!passed?'current':'')+'" href="#'+islandTest(area)+'"><span class="stopArt">'+zeroPic({pic:'trophy'},area+1)+'</span><span class="stopWord"><small>Reto del mundo '+number+'</small><strong>'+challenge+'</strong><small>'+(passed?'✓ Sello conseguido':next?'Completa los niveles de este mundo':'¡Ya puedes jugar!')+'</small></span>'+icon('chev')+'</a></section>'+
 '<section class="tripSide stack"><div class="card stack"><div class="split"><h3>Mi viaje</h3><span class="zmedal">★ '+stars+' / '+path.length*3+'</span></div>'+track(100*path.filter(zeroPassed).length/path.length)+
 '<p>'+path.filter(zeroPassed).length+' de '+path.length+' niveles · '+earned+(earned===1?' sello':' sellos')+'</p>'+
 '<small>Consigue 1, 2 o 3 estrellas con un 80 %, 90 % o 100 % de aciertos. Guardamos tu mejor marca.'+(user?'':' Como invitado, se guarda en este navegador.')+'</small></div>'+
 shortcut(shopLink(kata),'sensei','Tienda de Miko','Prueba accesorios y cambia tu estilo')+
 shortcut(zeroReviewLink(kata),'diary','Repasar con Miko',wrong?wrong+(wrong===1?' fallo pendiente':' fallos pendientes'):'Practica a tu ritmo')+
 shortcut(kata?'cero/tabla/katakana':'cero/tabla','pencil','Taller de trazos','Dibuja con el dedo')+
 shortcut(zeroHome(!kata),kata?'sensei':'shop',kata?'Volver a Desde cero':'Katakana · opcional',kata?'Tu aventura principal':'Cuatro mundos independientes')+
 '</section></div></div>'
}
function passportPage(kata){
 const route=routesZero[+kata],n=route.filter(hasStamp).length,path=zeroPath(kata)
 view.innerHTML='<div class="session">'+page('Viaje con Miko · '+(kata?'Katakana':'Ruta principal'),'Mi pasaporte',n+' de '+route.length+' sellos · '+path.filter(zeroPassed).length+' de '+path.length+' niveles. Completa cada mundo y consigue al menos 4 de 5 en su reto.')+
 '<div class="stampBook">'+route.map((a,i)=>{
  const ready=canVisit(a),won=hasStamp(a)
  return '<a class="card stampPage '+(won?'won':'')+'" href="#'+(ready?islandTest(a):islandMap(a))+'"><small>Mundo '+(i+1)+'</small>'+stampPic(a)+'<strong>'+islands[a][0]+'</strong><small>'+(won?'✓ Sello · '+P.journey['w'+a]+'/5':ready?'Jugar el reto':'Ir al mundo')+'</small></a>'
 }).join('')+'</div><div class="ztools">'+action('Volver al mapa',zeroHome(kata),'ghost')+action(kata?'Ruta principal':'Pasaporte de katakana',kata?'cero/pasaporte':'cero/pasaporte/katakana','ghost')+'</div></div>'
}
function challengePage(area){
 const [title,,challenge,story]=islands[area],first=islandLevels(area).find(l=>!zeroPassed(l))
 view.innerHTML='<div class="session stack">'+action('Volver al mundo',islandMap(area),'ghost')+
 '<section class="card stack challenge">'+stampPic(area)+'<span class="micro">'+title+' · Reto final</span><h1>'+challenge+'</h1><p>'+story+'</p>'+
 (first?'<p>Termina los niveles del mundo para abrir el reto. Te toca «'+first.title+'».</p>'+action('Ir al nivel '+first.number,'cero/'+first.id):
 '<p>Resuelve 4 de 5 situaciones para ganar el sello. Puedes intentarlo todas las veces que quieras.</p><button id="beginTrip" class="action">'+(hasStamp(area)?'Volver a jugar':'Aceptar el reto')+icon('arrow')+'</button>')+'</section></div>'
 if(!first)$('beginTrip').onclick=()=>zeroPlay(checkpoint(area),null,{area})
}
function challengeResult(area,score,gain){
 const kata=routesZero[1].includes(area),won=score>=4
 const next=nextJourney(kata)
 view.innerHTML='<div class="session stack"><section class="card stack challenge '+(won?'stamped':'')+'">'+stampPic(area)+'<span class="micro">'+islands[area][0]+' · '+score+' / 5</span><h1>'+(won?'¡Sello conseguido!':'¡Vamos a por el sello!')+'</h1><p>'+
 (won?(next?'Tu sello ya está en el pasaporte. Te espera «'+next.title+'».':kata?'¡Ya has explorado los cuatro mundos del katakana!':'¡Ya sabes presentarte! Es hora de conocer a la clase del tema 1.'):'Necesitas 4 de 5. Las preguntas que te costaron están en Repaso.')+'</p>'+
 reward(gain,kata)+(won?action(next?'Seguir el viaje':kata?'Volver a Desde cero':'Entrar al tema 1',next?zeroHome(kata):kata?'cero':'tema/1'):'<button class="action" id="againTrip">Repetir el reto</button>')+
 '</section><div class="ztools">'+action('Mi pasaporte','cero/pasaporte'+(kata?'/katakana':''),'ghost')+action(won?'Ver mapa':'Repasar fallos',won?islandMap(area):zeroReviewLink(kata),'ghost')+'</div></div>'
 if(!won)$('againTrip').onclick=()=>zeroPlay(checkpoint(area),null,{area})
 window.scrollTo(0,0)
}
function partButtons(l,parts,signs){
 const n=partProgress(l,parts)
 const pics={read:'openBook',sign:'ear',build:'pencil',meaning:'thought',word:'card'}
 return '<div class="split"><h2>Misiones</h2><strong>'+n+' / '+parts.length+'</strong></div>'+
 '<div class="tripTasks">'+parts.map((part,i)=>{
  const done=zeroPassed(l)||partPassed(part),next=!done&&parts.find(p=>!partPassed(p))===part
  return '<button class="card shortcut '+(next?'current':'')+'" data-task="'+i+'">'+zeroPic({pic:pics[part.kind]},l.id)+'<span><strong>'+(i+1)+'. '+part.title+'</strong><small>'+(done?'✓ Hecha · ':next?'Empieza aquí · ':'')+part.questions.length+(part.questions.length===1?' pregunta':' preguntas')+(done?'':' · +5 monedas')+'</small></span>'+icon(done?'check':'chev')+'</button>'
 }).join('')+(signs.length?'<button class="card shortcut" id="bonusInk">'+zeroPic({pic:'pen'},l.id)+'<span><strong>Extra · Dibuja con el dedo</strong><small id="inkBonus"></small></span>'+icon('pen')+'</button>':'')+'</div>'
}
function playPart(level,parts,part){
 zeroPlay(shuffle(part.questions.filter(q=>q.mode!=='build')).concat(part.questions.filter(q=>q.mode==='build')),level,{part,parts})
}
function partResult(l,{part,parts},pct,score,total,gain){
 const next=parts.find(m=>!partPassed(m)),won=pct>=80
 const pending=islandLevels(l.area).find(m=>!zeroPassed(m))
 const heading=won?zeroPassed(l)?'¡Nivel superado!':'¡Misión cumplida!':'¡Vamos otra vez!'
 const left=zeroPassed(l)?null:next
 const tip=!won?'Necesitas un 80 % de aciertos. Puedes volver a mirar las pistas de Miko.':
  left?'Tu próxima misión es «'+left.title+'».':pending?'Te espera «'+pending.title+'».':'Ya puedes jugar el reto de este mundo.'
 const target=pending?'cero/'+pending.id:islandTest(l.area),w=l.words[0]
 view.innerHTML='<div class="session stack"><section class="card stack challenge '+(won?'stamped':'')+'">'+
 zeroPic({pic:won?zeroPassed(l)?'trophy':'star':'sensei'},l.id)+'<span class="micro">'+part.title+' · '+score+' de '+total+'</span><h1>'+heading+'</h1><p>'+tip+'</p>'+
 (won&&!left?zeroMedal(l)+'<div class="row wrap learned"><strong lang="ja">'+w.jp+'</strong><span>'+w.ro+' · '+w.es+'</span>'+sound(w.jp)+'</div>':'')+
 '<div><b>'+partProgress(l,parts)+' / '+parts.length+' misiones</b>'+track(100*partProgress(l,parts)/parts.length)+'</div>'+
 reward(gain,l.kata)+(won&&!left?action(pending?'Ir al nivel '+pending.number:'Ir al reto',target):'<button class="action" id="moreParts">'+(won?'Siguiente misión':'Volver a intentar')+icon('arrow')+'</button>')+
 '</section><div class="ztools">'+action('Ver nivel','cero/'+l.id,'ghost')+action('Ver mundo',islandMap(l.area),'ghost')+'</div></div>'
 if($('moreParts'))$('moreParts').onclick=()=>{
  const fresh=missionParts(l)
  playPart(l,fresh,fresh.find(m=>m.key===(won?left:part).key))
 }
 window.scrollTo(0,0)
}
