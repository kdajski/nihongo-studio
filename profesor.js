// El historial conserva identificadores y puntuaciones, nunca las respuestas escritas.
const num=n=>String(n).padStart(2,'0')
const specialDeck=c=>['kanji','count'].includes(c.m)
const category=c=>c.m+':'+c.unit+(c.m==='verb'?':'+c.form:'')
const courseLabel=c=>c.m==='count'?counting[c.unit-1][0]:c.m==='kanji'?'Kanji '+c.unit:'Tema '+num(c.unit)
const skillName=c=>courseLabel(c)+' · '+(c.m==='verb'?forms[c.form]:typeName(c.m))

function updateReview(p,c,mark,now,previous){
 const memory=schedule(previous,mark,now)
 if(c.m!=='kanji'&&mark===1&&(!previous||memory.step>=4))delete p.cards[c.key]
 else p.cards[c.key]=memory
}
function remember(p,c,mark,now){
 p.recent.push([c.key,mark])
 if(p.recent.length>100)p.recent.shift()
 updateReview(p,c,mark,now,p.cards[c.key])
 if(mark===1)delete p.wrong[c.key]
 else p.wrong[c.key]=(p.wrong[c.key]||0)+1
}

function strengths(p){
 const groups=new Map()
 const group=c=>{
  const id=category(c)
  if(!groups.has(id))groups.set(id,{c,n:0,points:0,misses:0})
  return groups.get(id)
 }
 for(const [key,mark] of p.recent){
  const c=byID.get(key)
  if(!c)continue
  const g=group(c);g.n++;g.points+=mark
 }
 for(const key of Object.keys(p.wrong)){
  const c=byID.get(key)
  if(c)group(c).misses++
 }
 const need=g=>Math.min(5,g.misses)*2+(g.n-g.points)/(g.n+2)
 const all=[...groups.values()].sort((a,b)=>need(b)-need(a))
 return {weak:all.filter(g=>g.misses||g.n>=2&&g.points/g.n<.8),strong:all.filter(g=>!g.misses&&g.n>=3&&g.points/g.n>=.8).sort((a,b)=>b.n-a.n)}
}
const playable=(c,voice)=>voice||!['audio','listen'].includes(c.m)
function readyCards(p,now,voice=true){
 const keys=new Set([...Object.keys(p.wrong),...Object.keys(p.cards)])
 return [...keys].map(k=>byID.get(k)).filter(c=>c&&playable(c,voice)&&(p.cards[c.key]?.due||0)<=now)
  .sort((a,b)=>(p.wrong[b.key]||0)-(p.wrong[a.key]||0)||(p.cards[a.key]?.due||0)-(p.cards[b.key]?.due||0))
}
function planLesson(p,limit,now,day,voice=true){
 const due=readyCards(p,now,voice)
 const {weak}=strengths(p)
 const recent=new Set(p.recent.slice(-25).map(([k])=>k))
 const topics=new Set([p.last,...Object.keys(p.seen).map(Number)])
 for(const [k] of p.recent){const c=byID.get(k);if(c&&!specialDeck(c))topics.add(c.unit)}
 const deck=[],reasons=new Map(),used=new Set(Object.keys(p.wrong).map(k=>byID.get(k)?.source).filter(Boolean))
 const add=(c,reason)=>{
  if(deck.length>=limit||reasons.has(c.key)||!playable(c,voice))return
  deck.push(c);reasons.set(c.key,reason);if(c.source)used.add(c.source)
 }
 for(const c of due)add(c,p.wrong[c.key]?'Recupera un fallo anterior':'Ya toca volver a recordarlo')
 const rotate=arr=>{
  if(!arr.length)return arr
  const offset=(Number(day.replaceAll('-',''))+(p.dates[day]||0))%arr.length
  return arr.slice(offset).concat(arr.slice(0,offset))
 }
 const fresh=c=>!p.cards[c.key]&&!recent.has(c.key)&&!used.has(c.source)
 for(const g of weak.slice(0,4)){
  if(specialDeck(g.c))continue
  const candidates=pool[g.c.m].filter(x=>category(x)===category(g.c)&&fresh(x))
  let added=0
  for(const c of rotate(candidates)){
   if(used.has(c.source)||!playable(c,voice))continue
   add(c,'Refuerzo de '+skillName(g.c))
   if(++added===2)break
  }
 }
 const modes=['contrast','vocab','visual','pizarra','order','detect','gap','read','part','verb','translation','talk']
 const queues=modes.map(m=>{
  const list=pool[m].filter(c=>topics.has(c.unit)&&!c.rev&&!p.cards[c.key])
  return rotate(list).sort((a,b)=>Number(recent.has(a.key))-Number(recent.has(b.key))||Number(b.unit===p.last)-Number(a.unit===p.last))
 })
 while(deck.length<limit&&queues.some(q=>q.length)){
  for(const q of queues){
   const c=q.shift()
   if(c&&!used.has(c.source))add(c,c.unit===p.last?'Práctica del tema actual':'Repaso de un tema anterior')
  }
 }
 return {deck,reasons,due,used}
}
// Sustituye solo una pregunta de práctica libre. Los repasos vencidos conservan su turno.
function adaptNext(s,p){
 const {deck,pos,settings:o,results}=s
 if(!o.plan||pos>=deck.length)return
 const prev=results.at(-1),c=prev.c
 if(specialDeck(c)||o.plan.due.includes(deck[pos]))return
 const recent=results.slice(-2)
 const harder=recent.length===2&&recent.every(x=>x.mark===1)
 if(!harder&&prev.mark===1)return
 const modes=harder?['gap','translation','talk']:c.m==='verb'?['verb','contrast']:['contrast','detect','order','part']
 if(modes[0]===c.m&&c.m!=='verb')modes.push(modes.shift())
 const poolFor=m=>pool[m].find(x=>x.unit===c.unit&&!x.rev&&!p.cards[x.key]&&!deck.includes(x)&&
  !o.plan.used.has(x.source)&&(m!=='verb'||x.form===c.form))
 let replacement=modes.map(poolFor).find(Boolean)
 if(!replacement){
  const i=deck.findIndex((x,i)=>i>=pos&&x.unit===c.unit&&modes.includes(x.m)&&!x.rev&&!p.cards[x.key])
  if(i<0)return
  replacement=deck[i];deck[i]=deck[pos]
 }
 deck[pos]=replacement
 if(replacement.source)o.plan.used.add(replacement.source)
 o.plan.reasons.set(replacement.key,harder?'Dos aciertos seguidos. Prueba sin opciones.':'Vamos paso a paso con otra pregunta del mismo tema.')
}

function blockDeck(items){
 const queues=shuffle([...new Set(items.map(x=>x.unit))]).map(unit=>balancedDeck(items.filter(c=>c.unit===unit)))
 const out=[]
 while(queues.some(q=>q.length))for(const q of queues)if(q.length)out.push(q.shift())
 return out
}
function examGroup(picked){
 for(let i=1;i<=5;i++)if(picked.size===5&&Array.from({length:5},(_,j)=>picked.has((i-1)*5+j+1)).every(Boolean))return i
 return 0
}
const groupName=i=>'Temas '+num(i*5-4)+'–'+num(i*5)
