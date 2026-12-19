// El saldo se deduce del avance, incluso en perfiles anteriores a la tienda.
const prizeKeys=zeroLevels.map(l=>missionParts(l).map(p=>p.key))
const wardrobe=[
 ['flor','Flor de cerezo','cabeza',5,'<g transform="translate(78 19)">'+[0,72,144,216,288].map(a=>'<ellipse cy="-7" rx="6" ry="8" fill="#ffb5ce" transform="rotate('+a+')"/>').join('')+'<circle r="4" fill="#ffcd55"/></g>'],
 ['lazo','Lazo de seda','cabeza',20,'<g transform="translate(23 21) rotate(-17)" fill="#f37174"><path d="M0 0Q-22-20-15 9Q-14 14 0 3Q19 17 18 5Q19-17 0 0Z"/><circle r="5" fill="#ffbe92"/></g>'],
 ['gorro','Gorro de nieve','cabeza',45,'<path fill="#69bade" d="M22 25Q24 6 50 6Q76 6 78 25Z"/><circle cx="50" cy="7" r="6" fill="#fff"/><rect x="20" y="21" width="60" height="9" rx="4" fill="#e1f6ff"/><path d="M39 10L36 20M50 10V20M61 10L64 20" fill="none"/>'],
 ['corona','Corona del viaje','cabeza',100,'<path d="M31 24L27 6L41 15L50 2L59 15L73 6L69 24Z" fill="#ffd04c"/><path d="M31 20H69"/><path fill="#ec6273" d="M50 10L54 15L50 21L46 15Z"/>'],
 ['pecas','Mejillas de fresa','cara',10,'<g fill="#f39a90" stroke="none"><ellipse cx="22" cy="51" rx="7" ry="3"/><ellipse cx="78" cy="51" rx="7" ry="3"/></g>'],
 ['profe','Gafas de profe','cara',30,'<g fill="#ffffff1a"><circle cx="35" cy="44" r="11"/><circle cx="65" cy="44" r="11"/><path d="M46 43Q50 40 54 43M24 42L18 40M76 42L82 40" fill="none"/></g>'],
 ['sol','Gafas de verano','cara',50,'<path fill="#31455d" d="M20 38H47Q47 55 34 54Q21 55 20 38ZM53 38H80Q79 55 66 54Q53 55 53 38Z"/><path d="M47 40H53"/><path d="M30 42L26 46M60 42L56 46" stroke="white"/>'],
 ['pirata','Capitán del mar','cara',70,'<path d="M85 28L46 43" stroke-width="3"/><path d="M53 37H77Q76 56 65 55Q54 56 53 37Z" fill="#344352"/><path d="M61 41L69 49M69 41L61 49" stroke="white"/>'],
 ['arce','Libro de arce','libro',15,'#bb4534'],
 ['oceano','Libro del océano','libro',30,'#2465a1'],
 ['sakura','Libro de sakura','libro',40,'#b53577'],
 ['luna','Libro de medianoche','libro',65,'#53418a'],
 ['brillo','Destellos','fondo',15,'<path fill="#ffce47" d="M12 30L15 38L22 40L15 43L12 50L9 43L2 40L9 38ZM87 75L90 83L98 85L90 88L87 96L84 88L77 85L84 83Z"/>'],
 ['amor','Corazones','fondo',35,'<g fill="#ff7183"><path d="M8 36Q-3 27 3 24Q7 22 8 26Q11 20 15 24Q19 28 8 36ZM93 36Q82 27 87 24Q91 22 93 26Q96 20 99 24Q102 28 93 36Z"/></g>'],
 ['notas','Melodía','fondo',50,'<g fill="#76b7e9"><circle cx="7" cy="37" r="4"/><circle cx="93" cy="37" r="4"/><path d="M11 37V19L18 23M97 37V19L89 23" fill="none" stroke-width="3"/></g>'],
 ['alas','Alas doradas','fondo',90,'<path d="M20 66Q8 46 2 50Q1 56 6 60Q-2 60 8 70L19 75ZM80 66Q92 46 98 50Q99 56 94 60Q102 60 92 70L81 75Z" fill="#ffdb7f"/>']
].map(([id,name,slot,price,art])=>({id,name,slot,price,art}))
function coinTotal(p){
 const levels=prizeKeys.reduce((n,keys,i)=>n+(p.zero[i+1]>=80?keys.length:keys.filter(k=>p.journey[k]>=80).length),0)
 const stamps=islands.filter((_,i)=>p.journey['w'+i]>=4).length
 return levels*5+stamps*20+Object.keys(p.kana).length
}
const coins=p=>coinTotal(p)-wardrobe.reduce((n,item)=>n+(p.owned[item.id]?item.price:0),0)
function dress(p,item){
 if(!p.owned[item.id]){
  if(coins(p)<item.price)return false
  p.owned[item.id]=true
 }
 if(p.look[item.slot]===item.id)delete p.look[item.slot]
 else p.look[item.slot]=item.id
 return true
}
function mikoArt(look){
 const part=slot=>wardrobe.find(item=>item.slot===slot&&look[slot]===item.id)?.art||''
 return '<g stroke="#29394b" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+part('fondo')+dibujos.icon.sensei.replace('#438982',part('libro')||'#438982')+part('cabeza')+part('cara')+'</g>'
}
const applyLook=()=>$('ill-sensei').innerHTML=mikoArt(P.look)
const coinIcon='<svg class="gold" aria-hidden="true" viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="#ffcc57" stroke="#ad6014" stroke-width="2"/><circle cx="15" cy="15" r="9" fill="#ffdf81" stroke="#e09926" stroke-width="2"/><path fill="#935015" d="M15 7L20 15L15 23L10 15Z"/></svg>'
const shopLink=(kata=false)=>'cero/tienda'+(kata?'/katakana':'')
const wallet=kata=>'<a class="wallet" href="#'+shopLink(kata)+'" aria-label="'+coins(P)+' Tienda de Miko · Saldo en monedas">'+coinIcon+coins(P)+' <span>Tienda</span></a>'
const reward=(n,kata)=>n?'<a class="wallet prize" href="#'+shopLink(kata)+'">'+coinIcon+'+'+n+' monedas · Ver tienda '+icon('chev')+'</a>':''
function mikoShop(kata){
 const avatar=look=>'<svg class="fitting" viewBox="-4 -4 108 108" aria-hidden="true">'+mikoArt(look)+'</svg>'
 const categories={cabeza:'Cabeza',cara:'Cara',libro:'Libros',fondo:'Efectos'}
 let group='cabeza',selected=null
 view.innerHTML='<div class="session stack"><div class="split">'+action('Mapa',zeroHome(kata),'ghost')+'<strong class="wallet" id="balance" role="status"></strong></div>'+
 '<section class="shopPreview"><div id="mirror"></div><div><span class="micro" id="wearing"></span><h1>Tienda de Miko</h1><p id="itemName" aria-live="polite"></p><button class="action" id="wear"></button></div></section>'+
 '<div class="shopTabs" id="shopTabs">'+Object.entries({...categories,owned:'Armario'}).map(([id,name])=>'<button data-group="'+id+'">'+name+'</button>').join('')+'</div><div class="closet" id="closet"></div>'+
 '<details class="card"><summary>¿Cómo consigo monedas?</summary><p>Ganas 5 por cada misión de Miko superada, 20 por cada sello de mundo y 1 por cada signo que traces bien. Cuenta la primera vez, también si ya lo habías conseguido o usas Jugar todo. Tu armario sirve para las dos rutas. Todo se consigue jugando.</p></details></div>'
 function show(){
  const list=wardrobe.filter(i=>group==='owned'?P.owned[i.id]:i.slot===group)
  const item=selected,own=item&&P.owned[item.id],on=item&&P.look[item.slot]===item.id
  const cost=item&&!own?item.price:0
  $('balance').innerHTML=coinIcon+coins(P)+' monedas'
  $('mirror').innerHTML=avatar(item?{...P.look,[item.slot]:item.id}:P.look)
  $('wearing').textContent=item&&!on?'Probador':'Tu Miko'
  $('itemName').textContent=item?item.name:'Toca un accesorio para ver cómo queda.'
  $('wear').hidden=!item
  if(item){
   $('wear').disabled=coins(P)<cost
   $('wear').textContent=on?'Quitar':own?'Equipar':coins(P)<cost?(cost-coins(P)===1?'Te falta ':'Te faltan ')+(cost-coins(P))+(cost-coins(P)===1?' moneda':' monedas'):'Comprar y equipar · '+cost
  }
  for(const b of $('shopTabs').children)b.setAttribute('aria-pressed',String(b.dataset.group===group))
  $('closet').innerHTML=list.map(i=>'<button class="card" data-dress="'+i.id+'" aria-pressed="'+(i===item)+'">'+avatar({[i.slot]:i.id})+'<strong>'+i.name+'</strong><small>'+(P.look[i.slot]===i.id?'✓ Puesto':P.owned[i.id]?'En tu armario':coinIcon+i.price+' monedas')+'</small></button>').join('')||'<p>Tu primer accesorio cuesta 5 monedas. Supera una misión para conseguirlas.</p>'
 }
 $('shopTabs').onclick=e=>{const b=e.target.closest('button');if(b){group=b.dataset.group;selected=null;show()}}
 $('closet').onclick=e=>{
  const b=e.target.closest('[data-dress]')
  if(!b)return
  selected=wardrobe.find(i=>i.id===b.dataset.dress)
  show()
  if($('mirror').getBoundingClientRect().top<0)view.querySelector('.shopPreview').scrollIntoView({block:'start'})
  $('wear').focus({preventScroll:true})
 }
 $('wear').onclick=()=>{
  if(!selected||!dress(P,selected))return
  applyLook();save();selected=null;show()
  toast('Armario de Miko actualizado')
 }
 show()
}
