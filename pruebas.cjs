const assert=require('node:assert/strict')
const {getWorker,DB}=require('./local.cjs')
const {worker,studio}=getWorker()
const script=studio.split('<script>')[1].split('</script>')[0]
new Function(script)
const {lessons,guides,kanji,caracteres,vocab,pool,byID,romaji,recognize,strokes,grade,choices,schedule,verbs,plain,answerRule,diagnose,compareAnswer,balancedDeck,mixedCards}=new Function(script.split('const art=')[0]+';return {lessons,guides,kanji,caracteres,vocab,pool,byID,romaji,recognize,strokes,grade,choices,schedule,verbs,plain,answerRule,diagnose,compareAnswer,balancedDeck,mixedCards}')()
assert.equal(lessons.length,25)
assert.equal(guides.length,lessons.length)
assert.equal(new Set(guides.map(g=>g.question)).size,25)
for(const l of lessons){
 const g=guides[l.unit-1]
 assert.ok(g.goal&&g.translation&&g.question&&g.reason,l.title)
 for(const pairs of [g.steps,g.parts]){
  assert.equal(pairs.length,3,l.title)
  for(const pair of pairs)assert.ok(pair.length===2&&pair.every(s=>s.trim()&&s.split('*').length%2===1),l.title)
 }
 assert.equal(g.options.length,3)
 assert.equal(new Set(g.options).size,3)
 assert.ok(g.options.includes(g.key)&&g.options.every(Boolean))
 assert.equal(g.questions.length,l.examples.filter(e=>e.ask).length)
 assert.ok(g.questions.every(q=>q.startsWith('¿')&&q.endsWith('?')))
 assert.equal(l.examples.length,5)
 assert.ok(pool.part.some(x=>x.unit===l.unit))
 for(const [mode,count] of Object.entries({gap:11,audio:11,translation:22,talk:4,read:2,contrast:2,order:6})){
  assert.equal(pool[mode].filter(x=>x.unit===l.unit).length,count,l.title+' '+mode)
 }
 const subset=mixedCards.filter(x=>x.unit===l.unit),seq=balancedDeck(subset)
 assert.equal(new Set(seq).size,subset.length)
 assert.equal(seq.length,subset.length)
 const first=seq.slice(0,8).filter(c=>c.source)
 assert.equal(new Set(first.map(c=>c.source)).size,first.length)
 assert.ok(l.title&&l.explain&&l.pattern&&l.note&&l.examples[2].ask)
 assert.ok(vocab.filter(x=>x.unit===l.unit).length>=6)
}
assert.equal(caracteres.length,110)
assert.equal(caracteres.filter(x=>x.unit!==2).length,100)
assert.equal(byID.size,Object.values(pool).flat().length)
for(const v of vocab)assert.ok(v.es&&/^[ぁ-ん]+$/.test(v.h))
for(const x of byID.values()){
 const rule=answerRule(x)
 assert.ok(rule&&!rule.includes('undefined'),x.key)
 for(const ans of [[],['prueba']])assert.ok(diagnose({c:x,ans,mark:0}),x.key)
 if(x.options){
  const opts=choices(x,[]).map(plain)
  assert.equal(new Set(opts).size,3)
  assert.equal(opts.filter(v=>grade(x,[v])===1).length,1,x.key)
  if(x.m==='contrast')for(const [v,reason] of x.alternatives){
   assert.ok(reason&&diagnose({c:x,ans:[plain(v)],mark:0})===reason,x.key)
  }
 }
 if(x.pieces){
  assert.ok(x.pieces.length>=3&&x.pieces.every(Boolean))
  assert.equal(grade(x,[x.pieces.map(plain).join(' ')]),1,x.key)
 }
 assert.equal(grade(x,x.answer.map(v=>v.split('/')[0])),1,x.key)
 assert.equal(grade(x,[]),0,x.key)
 if(['kanji','vocab','count','part','verb'].includes(x.m)){
  const opts=choices(x,[])
  assert.equal(new Set(opts).size,6,x.key)
  assert.equal(opts.filter(v=>grade(x,v.split(' · '))===1).length,1,x.key)
 }
}
assert.equal(grade(pool.vocab.find(x=>x.q==='せんせい'),['docente']),.5)
assert.deepEqual(compareAnswer('まって','まて').expected,['ま','っ','て'])
assert.equal(grade(byID.get('audio1-00'),['私はがくせいです']),1)
assert.equal(grade(byID.get('audio1-00'),['私はがくせです']),0)
assert.match(diagnose({c:byID.get('gap14-extra00'),ans:['まて'],mark:0}),/っ pequeña/)
assert.match(diagnose({c:byID.get('gap1-00'),ans:['わ'],mark:0}),/sonido/)
assert.match(diagnose({c:pool.verb.find(x=>x.q==='かきます'&&x.form===1),ans:['かいた'],mark:0}),/Forma た/)
assert.match(diagnose({c:pool.kanji.find(x=>x.rev),ans:['やま','川'],mark:.5}),/acertado la lectura/)
assert.equal(schedule(null,1,0).due,86400000)
assert.equal(schedule({step:5},0,0).due,600000)
assert.equal(romaji('gakkou'),'がっこう')
assert.equal(romaji('shashin'),'しゃしん')
assert.equal(romaji('konnichiha'),'こんにちは')
for(const [text,expected] of [['konnichiha','こんにちは'],['kanji','かんじ'],['shinnbun','しんぶん'],['gakkou','がっこう']]){
 assert.equal(romaji([...text].reduce((s,c)=>romaji(s+c,false),'')),expected)
}
assert.equal(verbs.find(x=>x.values[0]==='いく').values[1],'いって')
for(const [d,te,n,m] of [['つくる','つくって','つくらない','つくります'],['おくる','おくって','おくらない','おくります'],['つれてくる','つれてきて','つれてこない','つれてきます']]){
 const row=verbs.find(x=>x.values[0]===d).values
 assert.deepEqual([row[1],row[2],row[4]],[te,n,m])
}
for(const cards of [pool.vocab,pool.kanji]){
 for(const same of Object.values(Object.groupBy(cards,x=>x.q))){
  if(new Set(same.map(x=>x.answer.join())).size>1)assert.ok(same.every(x=>x.hint),same[0].q)
 }
}
for(const x of kanji)for(const k of x.k)if(/[一-龠]/.test(k))assert.ok(strokes[k],k)
for(const k of caracteres.map(x=>x.k))assert.ok(recognize(strokes[k]).includes(k),k)
const cross=[[[20,40],[90,38]],[[50,10],[51,90]]]
assert.equal(recognize(cross)[0],'十')
assert.equal(recognize([...cross,[[49,42],[12,80]],[[54,43],[92,79]]])[0],'木')
console.log(lessons.length,'temas,',vocab.length,'entradas,',verbs.length,'verbos,',kanji.length,'fichas,',byID.size,'variantes')
async function test(){
 let origin='http://127.0.0.1',cookie=''
 const send=async(path,data)=>{const r=await worker.fetch(new Request(origin+path,{method:data?'POST':'GET',headers:{Origin:origin,Cookie:cookie,'Content-Type':'application/json'},body:JSON.stringify(data)}),{DB});cookie=r.headers.get('set-cookie')?.split(';')[0]??cookie;return r}
 const progress={last:2,seen:{1:true},cards:{k:{step:1,due:123}},goal:15,wrong:{},dates:{},stats:{},exam:[],furigana:true}
 const user={name:'Local',proof:'a'.repeat(64),progress}
 const home=await send('/')
 assert.equal(home.status,200)
 assert.equal(await home.text(),studio.replace('/*ACCOUNT*/null','null'))
 assert.equal((await send('/api/register',user)).status,200)
 assert.equal((await send('/api/register',user)).status,409)
 assert.ok((await (await send('/')).text()).includes('"name":"Local"'))
 const data={id:1,version:0,progress:{...progress,last:19}}
 assert.equal((await send('/api/save',{...data,progress:{...progress,last:26}})).status,400)
 assert.equal((await send('/api/save',data)).status,200)
 assert.equal((await send('/api/save',data)).status,409)
 await send('/api/logout',{})
 assert.equal((await send('/api/save',data)).status,401)
 assert.equal((await send('/api/login',{...user,proof:'b'.repeat(64)})).status,401)
 assert.equal((await send('/api/login',user)).status,200)
 assert.ok((await (await send('/')).text()).includes('last\\":19'))
 console.log('Registro, progreso, conflicto, cierre, acceso y recarga OK')
}
test().catch(e=>{console.error(e);process.exitCode=1})
