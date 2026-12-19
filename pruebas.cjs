const assert=require('node:assert/strict')
const {getWorker,DB}=require('./local.cjs')
const {worker,studio}=getWorker()
const script=studio.split('<script>')[1].split('</script>')[0]
new Function(script)
const {lessons,guides,kanji,caracteres,vocab,pool,byID,romaji,recognize,strokes,grade,choices,schedule,verbs,plain,answerRule,diagnose,compareAnswer,balancedDeck,mixedCards,scenes,remember,strengths,planLesson,adaptNext,examGroup,blockDeck,dibujos}=new Function(script.split('const art=')[0]+';return {lessons,guides,kanji,caracteres,vocab,pool,byID,romaji,recognize,strokes,grade,choices,schedule,verbs,plain,answerRule,diagnose,compareAnswer,balancedDeck,mixedCards,scenes,remember,strengths,planLesson,adaptNext,examGroup,blockDeck,dibujos}')()
const {zeroLevels,zeroQuestions,zeroStars,zeroPath,zeroNext,kanaRow,kanaStrokes,checkKanaStroke,kanaVoice}=
 new Function('P',script.split('const art=')[0]+';return {zeroLevels,zeroQuestions,zeroStars,zeroPath,zeroNext,kanaRow,kanaStrokes,checkKanaStroke,kanaVoice}')({zero:Object.fromEntries(Array.from({length:19},(_,i)=>[i+1,100]))})
const {activityGroups,drills,taskText,verbGuide,lessonSteps,addPathMark,missionProgress,recoverPath}=new Function(script.split('const art=')[0]+';return {activityGroups,drills,taskText,verbGuide,lessonSteps,addPathMark,missionProgress,recoverPath}')()
assert.deepEqual(activityGroups.flatMap(([,modes])=>modes).sort(),drills.map(([m])=>m).sort())
const {wordList,favoriteCard,streaks,startingMode,worldDeck,revisionDay,revisionCards,grammarMatches,trophies}=new Function(script.split('const art=')[0]+';return {wordList,favoriteCard,streaks,startingMode,worldDeck,revisionDay,revisionCards,grammarMatches,trophies}')()
const learner={last:1,path:{},seals:{},seen:{},cards:{},recent:[],dates:{},zero:{},kana:{},worlds:{},exam:[]}
assert.equal(startingMode(learner),'')
assert.equal(startingMode({...learner,zero:{1:80}}),'zero')
assert.equal(startingMode({...learner,last:17}),'course')
assert.equal(startingMode({...learner,mode:'exam',last:17}),'exam')
const partial={...learner,stage:'gap',path:{},seals:{}}
const step=missionProgress(1,partial).next
assert.equal(step.mode,'gap')
addPathMark(partial,step.cards[0],'gap')
assert.equal(missionProgress(1,partial).next.n,1)
addPathMark(partial,step.cards[1],'gap')
assert.notEqual(missionProgress(1,partial).next.mode,'gap')
const dates={'2026-03-28':1,'2026-03-29':2,'2026-03-30':5,'2026-04-04':1}
assert.deepEqual(streaks(dates,'2026-04-05'),{best:3,current:1})
assert.equal(streaks(dates,'2026-04-06').current,0)
assert.equal(trophies({...learner,dates,worlds:{1:4}},'2026-04-05').filter(x=>x[3]).length,3)
for(let w=1;w<=5;w++)assert.deepEqual(worldDeck(w).map(c=>c.unit),[1,2,3,4,5].map(n=>n+5*(w-1)))
for(const c of [...pool.kanji,...pool.translation,...pool.vocab])assert.equal(favoriteCard(c).rev,false)
const favorites=Object.fromEntries(wordList.map(c=>[c.key,true]))
assert.equal(Object.keys(favorites).length,wordList.length)
assert.ok(grammarMatches(lessons[14],'～てもいいです'))
assert.ok(grammarMatches(lessons[0],'01'))
const calendar={start:'2026-03-28',date:'2026-04-01',units:[1,3,6,12,25],done:'2026-03-28'}
assert.deepEqual(revisionDay(calendar,'2026-03-28'),{left:4,units:[1,3]})
assert.deepEqual(revisionDay(calendar,'2026-03-29').units,[6,12])
assert.ok(revisionDay(calendar,'2026-03-30').units.includes(25))
assert.deepEqual(revisionDay(calendar,'2026-03-31').units,calendar.units)
assert.equal(revisionDay(calendar,'2026-04-01').left,0)
const first=mixedCards.find(c=>c.unit===1)
const revision=revisionCards({calendar,wrong:{[first.key]:1}},calendar.start)
assert.equal(revision[0].key,first.key)
assert.equal(new Set(revision.map(c=>c.key)).size,10)
assert.ok(revision.every(c=>[1,3].includes(c.unit)))
console.log(wordList.length,'fichas, favoritos, gramática, misiones, rachas y plan de examen OK')
const routeState={path:{},seals:{},seen:{1:true}}
const prior={path:{},seals:{},recent:[[pool.order[0].key,1],[pool.talk[0].key,.5],[pool.read[0].key,0]]}
recoverPath(prior)
assert.equal(missionProgress(1,prior).stars,1)
for(const {unit} of lessons){
 const steps=lessonSteps(unit,routeState)
 assert.deepEqual(steps.map(t=>t.mode),activityGroups.flatMap(([,modes])=>modes).filter(m=>['mix','exam'].includes(m)||!['count','kanji'].includes(m)&&pool[m].some(c=>c.unit===unit)))
 assert.equal(missionProgress(unit,routeState).stars,0)
 for(const s of steps){
  assert.ok(s.cards.length>=2,s.mode+' '+unit)
  assert.ok(!missionProgress(unit,routeState).complete)
  const [a,b]=s.cards
  const get=()=>lessonSteps(unit,routeState).find(t=>t.mode===s.mode)
  addPathMark(routeState,a,s.mode)
  addPathMark(routeState,a,s.mode)
  assert.equal(get().n,1)
  assert.ok(get().missing.some(c=>c.key===b.key)&&get().missing.every(c=>c.key!==a.key))
  addPathMark(routeState,b,s.mode)
  assert.equal(get().n,2)
  if(s.cards[2])addPathMark(routeState,s.cards[2],s.mode)
 }
 const end=missionProgress(unit,routeState)
 assert.ok(end.complete&&!end.next)
 assert.equal(end.stars,steps.length*2)
}
const other={path:{},seals:{}}
for(const c of [pool.kanji[0],pool.count[0],pool.vocab[0],pool.vocab[1],pool.translation[0],pool.translation[1]])addPathMark(other,c)
assert.equal(missionProgress(1,other).stars,2)
assert.equal(missionProgress(2,other).stars,0)
for(const c of byID.values()){
 for(const multi of [true,false]){
  const instruction=taskText(c,multi)
  assert.ok(instruction.length>24&&!/undefined|null/.test(instruction),c.key+' · '+instruction)
  if(c.m==='verb'){
   assert.ok(instruction.includes(c.q)&&instruction.includes(multi?'Elige':'Escribe'))
   assert.doesNotMatch(verbGuide(c,true),/Ejemplo/)
  }
 }
}
assert.match(taskText(pool.verb.find(c=>c.q==='いきます'&&c.form===1),false),/いきます.*«ir».*forma て.*Escribe/)
const clips=require('./voz.json'),fs=require('node:fs')
for(const id of new Set(Object.values(clips))){
 assert.match(id,/^[a-f0-9]{14}$/)
 assert.ok(fs.statSync(__dirname+'/voz/'+id+'.mp3').size>500)
}
const recorded=text=>assert.ok(clips[text],'Falta audio de '+text)
for(const [text,stem] of Object.entries(clips)){
 if(text.startsWith('A|'))assert.notEqual(stem,clips['B|'+text.slice(2)])
}
const kanaIDs=new Set(zeroLevels.flatMap(l=>l.letters.map(v=>clips[v.jp])))
assert.equal(kanaIDs.size,104)
assert.equal(zeroLevels.length,48)
assert.equal(zeroPath().length,29)
assert.equal(zeroPath(true).length,19)
assert.equal(zeroNext().id,39)
assert.equal(zeroNext().number,20)
assert.equal(zeroNext(true).id,20)
for(const l of zeroPath())for(const w of l.words)assert.doesNotMatch(w.jp,/[ァ-ヶ]/)
for(const v of [...kanaRow(false),...kanaRow(true)]){
 recorded(kanaVoice(v))
 for(const jp of v.jp)assert.ok(kanaStrokes[jp],jp)
}
assert.equal(Object.keys(kanaStrokes).length,151)
for(const [jp,model] of Object.entries(kanaStrokes)){
 for(const [i,path] of model.entries()){
  assert.equal(checkKanaStroke(model,i,path),'ok',jp)
  const hand=path.map(([x,y],j)=>[x*.98+3+Math.sin(j)*.9,y*1.03-3+Math.sin(j*2.7)*.8])
  assert.equal(checkKanaStroke(model,i,hand),'ok',jp)
  assert.notEqual(checkKanaStroke(model,i,path.slice().reverse()),'ok',jp)
  assert.notEqual(checkKanaStroke(model,i,[[0,0],[90,90],[20,85],[90,10],[55,55]]),'ok',jp)
  for(const [j,l] of model.entries())if(i!==j)assert.notEqual(checkKanaStroke(model,i,l),'ok',jp)
 }
}
assert.equal(checkKanaStroke(kanaStrokes['シ'],0,kanaStrokes['シ'][2]),'order')
assert.equal(checkKanaStroke(kanaStrokes['シ'],2,kanaStrokes['シ'][2].slice().reverse()),'reverse')
for(const script of [0,1]){
 const rows=zeroLevels.filter(l=>l.script===script&&l.letters.length)
 assert.equal(new Set(rows.slice(0,10).flatMap(l=>l.letters.map(v=>v.jp))).size,46)
 assert.equal(rows.flatMap(l=>l.letters).length,104)
}
for(const l of zeroLevels){
 for(const w of l.words){dibujos.scene(w.pic);recorded(w.jp)}
 for(const v of l.letters){assert.ok(v.ro);recorded(v.jp)}
}
const rookie={zero:{},zeroWrong:{},journey:{}}
const travel=new Function('P',script.split('const art=')[0]+';return {routesZero,missionParts,keepPart,partProgress,checkpoint,canVisit,hasStamp,nextJourney,zeroErrors}')(rookie)
assert.deepEqual(travel.routesZero.map(route=>route.length),[6,4])
assert.equal(travel.nextJourney(false).level.id,1)
assert.equal(travel.nextJourney(true).level.id,20)
let miniCount=0
for(const area of travel.routesZero.flat()){
 const group=zeroLevels.filter(l=>l.area===area),kata=group[0].kata
 assert.equal(travel.canVisit(area),false)
 for(const l of group){
  const parts=travel.missionParts(l)
  assert.deepEqual(parts.flatMap(m=>m.questions.map(q=>q.key)).sort(),zeroQuestions(l).map(q=>q.key).sort())
  assert.equal(travel.partProgress(l,parts),0)
  for(const part of parts){
   assert.ok(part.questions.length>0&&part.questions.length<=5)
   travel.keepPart(l,part,parts,50)
   assert.equal(rookie.zero[l.id],undefined)
   travel.keepPart(l,part,parts,100)
   miniCount++
  }
  assert.equal(rookie.zero[l.id],100)
  assert.equal(travel.partProgress(l,parts),parts.length)
 }
 assert.ok(travel.canVisit(area))
 assert.equal(travel.nextJourney(kata).link,'cero/reto/'+(area+1))
 const quiz=travel.checkpoint(area)
 assert.equal(quiz.length,5)
 for(const q of quiz){
  assert.ok(group.some(l=>l.id===q.id&&l.words.some(w=>w.jp===q.answer)))
  assert.equal(new Set(q.options).size,4)
  assert.ok(q.options.includes(q.answer))
 }
 rookie.zeroWrong[quiz[0].key]=true
 assert.equal(travel.zeroErrors(kata)[0].key,quiz[0].key)
 assert.equal(travel.zeroErrors(!kata).length,0)
 delete rookie.zeroWrong[quiz[0].key]
 rookie.journey['w'+area]=3
 assert.equal(travel.hasStamp(area),false)
 rookie.journey['w'+area]=4
 assert.equal(travel.hasStamp(area),true)
}
assert.equal(travel.nextJourney(false),null)
assert.equal(travel.nextJourney(true),null)
assert.equal(miniCount,152)
const student={...rookie,kana:{},look:{},owned:{},known:{},cards:{},easy:true}
const {coins,dress,wardrobe,learned,ruby,challengesByUnit,extraVocabulary,sentences,readingWords}=new Function('P',script.split('const art=')[0]+';return {coins,dress,wardrobe,learned,ruby,challengesByUnit,extraVocabulary,sentences,readingWords}')(student)
assert.equal(coins(student),miniCount*5+10*20)
const fresh={...student,zero:{},journey:{},owned:{},look:{}}
assert.equal(coins(fresh),0)
assert.equal(wardrobe.length,16)
assert.equal(dress(fresh,wardrobe[0]),false)
fresh.journey['m1-0']=80
assert.equal(coins(fresh),5)
assert.equal(dress(fresh,wardrobe[0]),true)
assert.equal(fresh.look.cabeza,'flor')
fresh.journey['m1-0']=100
assert.equal(coins(fresh),0)
dress(fresh,wardrobe[0])
assert.ok(!fresh.look.cabeza&&fresh.owned.flor)
dress(fresh,wardrobe[0])
assert.equal(coins(fresh),0)
fresh.kana['あ']=true
assert.equal(coins(fresh),1)
fresh.zero={1:90}
assert.equal(coins(fresh),1+5*travel.missionParts(zeroLevels[0]).length-wardrobe[0].price)
assert.match(ruby('山(やま)'),/>やま<rt>山</)
student.cards['k1:山:1']={step:1}
assert.equal(learned(student,'山'),true)
assert.match(ruby('山(やま)'),/>山<rt>やま</)
student.known['山']=false
assert.match(ruby('山(やま)'),/>やま<rt>山</)
student.known['学生']=true
assert.match(ruby('私(わたし)は学生(がくせい)です。'),/>わたし<rt>私.*>学生<rt>がくせい/)
assert.equal(ruby('山'),'山')
assert.equal(challengesByUnit.length,25)
const extra={}
const models=new Set(sentences.map(e=>plain(e.jp)))
const tokens=new Set(readingWords.map(w=>w.token))
for(const [i,group] of challengesByUnit.entries()){
 assert.deepEqual(Object.keys(group),['read','order','gap','translation'])
 for(const set of Object.values(group)){
  assert.equal(set.length,5)
  for(const c of set){
   assert.equal(c.unit,i+1)
   assert.deepEqual(c,byID.get(c.key))
   assert.ok(c.pic&&c.tip&&c.bonus)
   assert.equal(c.audio,plain(c.bonus))
   extra[c.key]=true
  }
 }
 for(const c of group.read){
  const line=plain(c.bonus)
  assert.ok(!models.has(line),line)
  models.add(line)
 }
 const ws=extraVocabulary(i+1)
 assert.ok(ws.length&&ws.every(w=>w.es&&w.line.includes(w.token)&&(!w.basic||w.k)))
}
assert.equal(Object.keys(extra).length,500)
for(const [token] of JSON.stringify([lessons,guides,pool]).replace(/[\[\]]/g,'').matchAll(/[一-龠々]+\([ぁ-ゖー]+\)/g))assert.ok(tokens.has(token),token)
console.log('Armario, monedas retroactivas, lectura fácil, glosarios y 500 ejercicios extra OK')

console.log(miniCount,'misiones y 10 retos, progreso de Miko y fallos separados OK')
const tasks=zeroLevels.flatMap(zeroQuestions)
assert.equal(new Set(tasks.map(q=>q.key)).size,tasks.length)
for(const q of tasks){
 assert.ok(q.answer)
 if(q.mode==='build')continue
 assert.ok(q.options.length>=3&&q.options.includes(q.answer))
 assert.equal(q.options.length,new Set(q.options).size)
}
assert.deepEqual([79,80,89,90,99,100].map(zeroStars),[0,1,1,2,2,3])
for(const c of byID.values()){
 if(c.audio)recorded(c.audio)
 if(c.context)recorded(c.context)
 for(const [i,line] of (c.dialog||[]).entries()){
  recorded(plain(line))
  recorded((i%2?'B|':'A|')+plain(line))
 }
 if(c.m==='talk'){recorded('A|'+plain(c.q));recorded('B|'+c.audio)}
 if(c.m==='scene'){
  const alternate=[2,4].includes(c.scene)
  recorded((alternate?'C|':'A|')+plain(c.q))
  recorded((alternate?'D|':'B|')+c.audio)
  recorded((alternate?'C|':'A|')+plain(scenes[c.scene].end))
 }
}
for(const l of lessons)for(const e of l.examples){
 recorded(plain(e.jp))
 if(e.ask){recorded(plain(e.ask));recorded('A|'+plain(e.ask));recorded('B|'+plain(e.jp))}
}
console.log(zeroLevels.length,'niveles,',tasks.length,'preguntas iniciales y',Object.keys(clips).length,'textos con voz')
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
 assert.equal(pool.detect.filter(c=>c.unit===l.unit).length,4)
 assert.equal(pool.listen.filter(c=>c.unit===l.unit).length,2)
 for(const [mode,count] of Object.entries({gap:16,audio:11,translation:32,talk:4,read:7,contrast:2,order:11})){
  assert.equal(pool[mode].filter(x=>x.unit===l.unit).length,count,l.title+' '+mode)
 }
 const subset=mixedCards.filter(x=>x.unit===l.unit),seq=balancedDeck(subset)
 assert.equal(new Set(seq).size,subset.length)
 assert.equal(seq.length,subset.length)
 const kinds=new Set(subset.map(c=>c.m)).size
 assert.equal(new Set(seq.slice(0,kinds).map(c=>c.m)).size,kinds)
 const first=seq.slice(0,kinds).filter(c=>c.source)
 assert.equal(new Set(first.map(c=>c.source)).size,first.length)
 assert.ok(l.title&&l.explain&&l.pattern&&l.note&&l.examples[2].ask)
 assert.ok(vocab.filter(x=>x.unit===l.unit).length>=6)
}
assert.equal(caracteres.length,110)
assert.equal(caracteres.filter(x=>x.unit!==2).length,100)
assert.equal(byID.size,Object.values(pool).flat().length)
assert.equal(pool.visual.length,150)
assert.equal(pool.pizarra.length,150)
assert.equal(dibujos.signs.length,kanji.length)
const illustrations=new Set([...byID.values()].map(dibujos.of))
for(const l of lessons){
 const group=pool.visual.filter(x=>x.unit===l.unit)
 assert.equal(new Set(group.map(x=>x.pic)).size,6)
 assert.equal(pool.pizarra.filter(x=>x.unit===l.unit&&x.pieces).length,3)
 assert.equal(pool.pizarra.filter(x=>x.unit===l.unit&&x.options).length,3)
 assert.equal(dibujos.guidesArt[l.unit-1].length,7)
 assert.equal(dibujos.phrases[l.unit-1].length,11)
 for(const code of dibujos.guidesArt[l.unit-1])illustrations.add(code)
 for(const [i,c] of group.entries()){
  assert.ok(c.desc&&c.tip&&c.meanings.length===3)
  assert.equal(plain(c.options[i%3]),c.audio)
  for(const option of c.options.filter((_,k)=>k!==i)){
   assert.ok(diagnose({c,ans:[plain(option)],mark:0}).includes(c.desc))
  }
 }
}
const symbols=new Set([...dibujos.defs.matchAll(/<symbol id="([^"]+)"/g)].map(m=>m[1]))
for(const svg of [dibujos.defs,...[...illustrations].map(code=>dibujos.scene(code))]){
 assert.doesNotMatch(svg,/undefined|NaN/)
 for(const [,id] of svg.matchAll(/<use href="#([^"]+)"/g))assert.ok(symbols.has(id),id)
}
assert.equal(scenes.length,6)
for(const s of scenes)assert.equal(s.turns.length,3)
for(const c of pool.detect){
 assert.equal(plain(c.fragments[c.position]),c.wrong)
 assert.equal(plain(c.fragments.join(''))+'。',plain(c.q))
 assert.equal(c.fragments.map((x,i)=>i===c.position?c.answer[0]:plain(x)).join('')+'。',c.audio)
}
for(const c of pool.listen)assert.ok(c.dialog.length===4&&c.dialog.every(Boolean))
for(let i=1;i<=5;i++){
 const topics=new Set(Array.from({length:5},(_,j)=>5*i-4+j))
 assert.equal(examGroup(topics),i)
 const exam=blockDeck(mixedCards.filter(c=>topics.has(c.unit))).slice(0,20)
 for(const unit of topics)assert.equal(exam.filter(c=>c.unit===unit).length,4)
}
assert.equal(examGroup(new Set([1,2,3,4,6])),0)
{
 const state={last:1,seen:{},cards:{},wrong:{},recent:[],dates:{}}
 const now=1000,day='2026-12-18'
 const plan=planLesson(state,6,now,day)
 assert.equal(plan.deck.length,6)
 assert.ok(plan.deck.every(c=>c.unit===1))
 const first=plan.deck[0]
 const session={deck:plan.deck,pos:1,settings:{plan},results:[{c:first,mark:0}]}
 remember(state,first,0,now)
 assert.equal(strengths(state).weak[0].c.key,first.key)
 adaptNext(session,state)
 assert.match(plan.reasons.get(plan.deck[1].key),/paso a paso/)
 session.pos=2;session.results=[{c:first,mark:1},{c:plan.deck[1],mark:1}]
 adaptNext(session,state)
 assert.ok(['gap','translation','talk'].includes(plan.deck[2].m))
 assert.equal(new Set(plan.deck).size,plan.deck.length)
 const pending=planLesson(state,30,now+599999,day).deck
 assert.ok(first.source&&!pending.some(x=>x.source===first.source))
 const phrases=pending.map(x=>x.source).filter(Boolean)
 assert.equal(new Set(phrases).size,phrases.length)
 assert.equal(planLesson(state,10,now+600000,day).deck[0],first)
 for(const interval of [1,3,7,0]){
  remember(state,first,1,now)
  assert.equal(state.cards[first.key]?.due||now,now+interval*86400000)
 }
 assert.equal(state.wrong[first.key],undefined)
 remember(state,pool.listen[0],0,now)
 assert.ok(!planLesson(state,15,now+700000,day,false).deck.some(c=>c.m==='listen'))
 for(let i=0;i<105;i++)remember(state,pool.vocab[0],1,now)
 assert.equal(state.recent.length,100)
 assert.ok(strengths(state).strong.length)
}
for(const v of vocab)assert.ok(v.es&&/^[ぁ-ん]+$/.test(v.h))
for(const x of byID.values()){
 const rule=answerRule(x)
 assert.ok(rule&&!rule.includes('undefined'),x.key)
 for(const ans of [[],['prueba']])assert.ok(diagnose({c:x,ans,mark:0}),x.key)
 if(x.options){
  const opts=choices(x,[]).map(plain)
  assert.equal(new Set(opts).size,x.m==='detect'?2:3)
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
const yes=pool.vocab.find(x=>x.q==='はい'),condition=pool.vocab.find(x=>x.q==='もし')
assert.ok(!choices(yes,[condition]).includes('si'))
assert.ok(!choices(condition,[yes]).includes('sí'))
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
 const data={id:1,version:0,progress:{...progress,extra,owned:fresh.owned,look:fresh.look,easy:true,known:student.known,journey:rookie.journey,mode:'exam',stage:'gap',calendar,examMedal:true,worlds:{2:4.5},favorites,path:routeState.path,last:19,zero:{1:91},kana:{'あ':true,'きゃ':true,'ッ':true,'ー':true},zeroWrong:{'6-read-1':true,'5-trip-4':true},seals:{'visual1-3':true,'pizarra25-2b':true},recent:[[pool.listen[0].key,.5]],exam:[{block:3,difficulty:2,day:'2026-12-18',n:20,score:17}]}}
 assert.equal((await send('/api/save',{...data,progress:{...progress,recent:[['bad',9]]}})).status,400)
 assert.equal((await send('/api/save',{...data,progress:{...progress,exam:[{block:6,day:'hoy',n:20,score:1}]}})).status,400)
 assert.equal((await send('/api/save',{...data,progress:{...progress,last:26}})).status,400)
 for(const invalid of [
  {owned:{flor:1}},{owned:{coche:true}},{look:{cara:'flor'},owned:{flor:true}},{look:{cabeza:'flor'}},
  {easy:'sí'},{known:{hola:true}},{known:{'人':2}},{extra:{'read26-20':true}},{extra:{'read1-20':5}},
  {journey:{w1:6}},{journey:{'m1-1':101}},{journey:{'m49-0':80}},{journey:{x:1}},
  {mode:'bad'},{stage:123},{worlds:{1:6}},{favorites:{bad:true}},{examMedal:1},
  {calendar:{...calendar,date:'2026-02-31'}},{calendar:{...calendar,units:[1,1]}},
  {calendar:{...calendar,units:[26]}},{calendar:{...calendar,units:[]}},{calendar:{...calendar,done:'2027-01-01'}},
  {path:{mal:true}},{path:{'order1-0':-1}},{kana:{'あ':1}},{kana:{x:true}},{zero:{1:101}},{zeroWrong:{x:true}},{seals:{'visual1-7':true}},{exam:[{day:'hoy',n:10,score:1,difficulty:3}]}]){
  assert.equal((await send('/api/save',{...data,progress:{...progress,...invalid}})).status,400)
 }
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
