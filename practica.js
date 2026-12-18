const bare=s=>s.replace(/[\[\]]/g,'')
const kana=s=>bare(s).replace(/[一-龠々]+\(([^)]+)\)/g,'$1').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
const plain=s=>bare(s).replace(/\([^)]+\)/g,'')
const norm=s=>s.normalize('NFKC').trim().toLowerCase().replace(/^(100 ?millones|100000000)$/,'cien millones').replace(/[áéíóú]/g,c=>'aeiou'['áéíóú'.indexOf(c)]).replace(/[\s.,。？！、¿?¡!「」"“”]/g,'')
const primary=s=>s.split('/')[0]
const shuffle=a=>{
 a=a.slice()
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const syllables={}
for(const [r,chars] of Object.entries({'':'あいうえお',k:'かきくけこ',s:'さしすせそ',t:'たちつてと',n:'なにぬねの',h:'はひふへほ',m:'まみむめも',r:'らりるれろ',g:'がぎぐげご',z:'ざじずぜぞ',d:'だぢづでど',b:'ばびぶべぼ',p:'ぱぴぷぺぽ',x:'ぁぃぅぇぉ'})){
 ;[...chars].forEach((c,i)=>syllables[r+'aiueo'[i]]=c)
 if(r&&r!=='x')for(const [u,c] of Object.entries({a:'ゃ',u:'ゅ',o:'ょ'}))syllables[r+'y'+u]=chars[1]+c
}
Object.assign(syllables,{sha:'しゃ',shu:'しゅ',sho:'しょ',cha:'ちゃ',chu:'ちゅ',cho:'ちょ',ja:'じゃ',ju:'じゅ',jo:'じょ',shi:'し',tsu:'つ',chi:'ち',fu:'ふ',ji:'じ',wa:'わ',wo:'を',ya:'や',yu:'ゆ',yo:'よ',xtu:'っ','-':'ー',"n'":'ん'})
function romaji(str,finish=true){
 let s=str.toLowerCase(),out=''
 while(s){
  if(/^([bcdfghjkmprstz])\1/.test(s)||/^tch/.test(s)){out+='っ';s=s.slice(1);continue}
  if(s==='nn'&&finish){out+='ん';break}
  if(s==='nn'&&!finish){out+='んn';break}
  if(out.endsWith('ん')&&s[0]==='n'&&(finish&&s.length===1||/^n[^naiueoy']/.test(s))){s=s.slice(1);continue}
  if(/^n[^aiueoy']/.test(s)||finish&&s==='n'){out+='ん';s=s.slice(1);continue}
  const part=[3,2,1].map(n=>s.slice(0,n)).find(k=>syllables[k])
  out+=part?syllables[part]:s[0];s=s.slice(part?.length||1)
 }
 return out
}
const forms=['Diccionario','Forma て','Forma ない','Forma た','Cortés ます','Condicional たら','Concesión ても']
const verbs=`4 おきる2 ねる2 はたらく やすむ べんきょうする おわる
5 いく くる かえる
6 たべる2 のむ すう みる2 きく よむ かく かう とる する あう
7 きる おくる あげる2 もらう かす かりる2 おしえる2 ならう かける2
9 わかる ある
10 いる2
13 あそぶ およぐ むかえる2 つかれる2 だす はいる でる2 けっこんする かいものする しょくじする さんぽする
14 つける2 けす あける2 しめる2 いそぐ まつ とめる2 まがる もつ てつだう よぶ はなす つかう すわる たつ おく みせる2 ふる
15 つくる うる しる すむ けんきゅうする おもいだす
16 のる おりる2 のりかえる2 あびる2 いれる2 やめる2 おす
17 おぼえる2 わすれる2 なくす はらう かえす でかける2 ぬぐ もっていく もってくる しんぱいする ざんぎょうする しゅっちょうする
18 できる2 あらう ひく うたう あつめる2 すてる2 かえる2 うんてんする よやくする けんがくする
19 のぼる とまる そうじする せんたくする れんしゅうする なる
20 いる しらべる2 なおす しゅうりする でんわする
21 おもう いう かつ まける2 やくにたつ
22 きる2 はく かぶる うまれる2
23 まわす さわる うごく あるく わたる
24 くれる2 つれていく つれてくる しょうかいする あんないする せつめいする
25 かんがえる2 つく りゅうがくする としをとる がんばる`.split('\n').flatMap(line=>{
 let [unit,...list]=line.split(' ')
 return list.map(x=>{
  let d=x.replace('2',''),stem=d.slice(0,-1),g='I',t,n,m
  if(x.endsWith('2')){g='II';t=stem+'て';n=stem+'ない';m=stem+'ます'}
  else if(d.endsWith('する')||['くる','もってくる','つれてくる'].includes(d)){
   g='III';const root=d.slice(0,-2),s=d.endsWith('する')
   t=root+(s?'して':'きて');n=root+(s?'しない':'こない');m=root+(s?'します':'きます')
  }else{
   const i='うくぐすつぬぶむる'.indexOf(d.at(-1))
   t=stem+(d.endsWith('いく')?'って':['って','いて','いで','して','って','んで','んで','んで','って'][i])
   n=d==='ある'?'ない':stem+'わかがさたなばまら'[i]+'ない'
   m=stem+'いきぎしちにびみり'[i]+'ます'
  }
  const ta=t.slice(0,-1)+(t.endsWith('て')?'た':'だ')
  return {unit:+unit,g,values:[d,t,n,ta,m,ta+'ら',t+'も']}
 })
})
const counting=`Objetos つ|ひとつ ふたつ みっつ よっつ いつつ むっつ ななつ やっつ ここのつ とお
Personas 人|ひとり ふたり さんにん よにん ごにん ろくにん しちにん/ななにん はちにん きゅうにん/くにん じゅうにん
Libros 冊|いっさつ にさつ さんさつ よんさつ ごさつ ろくさつ ななさつ はっさつ/はちさつ きゅうさつ じゅっさつ/じっさつ
Hojas 枚|いちまい にまい さんまい よんまい ごまい ろくまい ななまい はちまい きゅうまい じゅうまい
Máquinas 台|いちだい にだい さんだい よんだい ごだい ろくだい ななだい はちだい きゅうだい じゅうだい
Horas 時|いちじ にじ さんじ よじ ごじ ろくじ しちじ はちじ くじ じゅうじ じゅういちじ じゅうにじ
Día del mes 日|ついたち ふつか みっか よっか いつか むいか なのか ようか ここのか とおか じゅういちにち じゅうににち じゅうさんにち じゅうよっか じゅうごにち じゅうろくにち じゅうしちにち じゅうはちにち じゅうくにち はつか にじゅういちにち にじゅうににち にじゅうさんにち にじゅうよっか にじゅうごにち にじゅうろくにち にじゅうしちにち にじゅうはちにち にじゅうくにち さんじゅうにち さんじゅういちにち`.split('\n').map(line=>line.split('|'))
const drills=[
 ['pizarra','La pizarra','Completa y ordena con dibujos','板'],
 ['visual','Leer dibujos','Relaciona cada escena con una frase','絵'],
 ['detect','Detective de errores','Localiza y corrige el fallo','探'],['listen','Comprensión auditiva','Escucha un diálogo y responde','耳'],['scene','Conversaciones simuladas','Resuelve una situación real','話'],
 ['mix','Práctica mixta','Combina actividades con corrección inmediata','練'],['order','Ordenar frases','Construye la frase por bloques','組'],['contrast','Elige la forma','Distingue opciones parecidas','選'],['read','Comprensión lectora','Lee una historia y busca pistas','読'],
 ['kanji','Kanji','Lectura y escritura','漢'],['vocab','Vocabulario','Japonés ↔ español','あ'],['gap','Completar frases','Gramática en contexto','文'],['verb','Conjugaciones','Siete formas verbales','動'],['translation','Traducción','Frases en ambas direcciones','訳'],['audio','Dictado','Escucha y escribe','音'],['talk','Conversación','Responde en contexto','話'],['part','Partículas','は, が, を, で y más','助'],['count','Contadores','Fechas, horas y objetos','数'],['exam','Simulacro','Prueba mixta con tiempo','試']]
const typeName=m=>drills.find(d=>d[0]===m)?.[1]||'Mis errores'
// El mismo sonido puede tener significados distintos según la escena.
const senses={
 '1みなさん':'Al dirigirte a una clase con cortesía','20みんな':'Al hablar con tus amigos',
 '3こちら':'Indicación formal','20こっち':'Indicación informal','3いくら':'En una tienda','25いくら':'En una frase con 〜ても',
 '4おきます':'Al empezar el día','14おきます':'Un libro sobre una mesa','15おきます':'Un objeto en su sitio',
 '5きます':'Movimiento hacia aquí','22きます':'Una camisa',
 '6たべます':'Verbo del grupo II','13しょくじします':'Verbo con します',
 '6ききます':'Con música','23ききます':'Para pedir una indicación',
 '6とります':'Con una cámara','14とります':'Un objeto de la estantería',
 '7おくります':'Un paquete','24おくります':'A una persona hasta la estación',
 '7かけます':'Con el teléfono','22かけます':'Con unas gafas',
 '7はし':'En la mesa al comer','23はし':'Para cruzar un río',
 '9あります':'Posesión','10あります':'Ubicación de un objeto','21あります':'Un evento',
 '9ようじ':'Algo que tienes que hacer','25こと':'Una cuestión en general',
 '9よく':'Grado de habilidad','22よく':'Frecuencia','17だいじょうぶ':'Al tranquilizar a alguien',
 '13だします':'En correos','16だします':'Algo de una mochila',
 '13はいります':'En una habitación','16はいります':'En una institución',
 '13でます':'De un local','16でます':'De la universidad al terminar los estudios','23でます':'Al dar indicaciones',
 '14まがります':'En una esquina','23まがります':'Al llegar a un cruce','23まわします':'Un mando con la mano',
 '15けんきゅうします':'En un laboratorio','20しらべます':'Buscar información en un diccionario',
 '16いれます':'Algo dentro de una caja','24いれます':'Una bebida caliente',
 '17なくします':'Un objeto extraviado','21まけます':'En una competición',
 '18ひきます':'En una clase de piano','23ひきます':'Una puerta hacia ti',
 '21おもいます':'Al expresar una opinión','25かんがえます':'Al reflexionar sobre un problema'
}
const boardCards=classroom()
function wordCard(w,isK,rev){
 const es=primary(w.es),answer=rev?[w.h,...(isK?[w.k]:[])]:[isK?w.h:es]
 const key=(isK?'k':'v')+w.unit+':'+(w.k||w.h)+':'+Number(rev)
 const hint=isK?(rev&&w.k==='天'?'En la palabra que significa tiempo atmosférico':rev&&w.k==='空'?'El cielo que ves al mirar hacia arriba':rev&&es==='estudiante'?(w.compound?'Palabra completa':'Segundo carácter de la palabra'):''):senses[w.unit+w.h]
 return {hint,key,unit:w.unit,m:isK?'kanji':'vocab',rev,q:rev?es:isK?w.k:w.h,answer,context:w.context,syn:!rev&&!isK?w.es.split('/').slice(1):[],
 prompt:rev?isK?'Indica la lectura y el kanji':'Escribe la palabra en hiragana':isK?'¿Cómo se lee el carácter indicado?':'¿Qué significa en español?',
 detail:[w.k,w.h,es].filter(Boolean).join('  ·  '),audio:primary(w.h),jp:rev||isK,compound:w.compound}
}
const newPhrases=practiceUnits.flatMap(u=>u.phrases)
const sentences=lessons.flatMap(l=>l.examples.map((e,i)=>({...e,unit:l.unit,id:l.unit+'-'+i,tip:e.tip||exampleRules[l.unit-1][i===4?3:i]}))).concat(newPhrases)
function phraseCard(e,m,rev=false){
 const gap=e.jp.match(/\[(.+?)\]/)[1],blank=e.jp.replace(/\[.+?\]/,' ＿＿ '),es=m==='translation'&&!rev
 const a=['gap','part','contrast'].includes(m)?gap:e.jp
 return {m,unit:e.unit,key:m+e.id+Number(rev),rev,source:e.id,focus:plain(gap),alternatives:e.alternatives,
 q:m==='audio'?'':m==='order'?e.es:m==='translation'?(rev?e.es:e.jp):m==='talk'?e.ask:blank,
 prompt:{gap:'Completa el hueco',part:'Elige la partícula',audio:'Escribe la frase que escuchas',translation:rev?'Traduce al japonés':'Traduce al español',talk:'Responde en japonés',contrast:'¿Qué forma encaja aquí?',order:'Ordena los bloques en japonés'}[m],
 hint:['gap','part','talk','contrast'].includes(m)?e.es:'',audio:plain(e.jp),answer:[es?e.es:[...new Set([plain(a),kana(a)])].join('/')],
 pieces:m==='order'?e.pieces.map(bare):null,options:m==='contrast'?[gap,...e.alternatives.map(x=>x[0])]:null,
 detail:plain(e.jp)+' · '+e.es,tip:e.tip,jp:!es,writing:es?'':a,review:['translation','talk','order'].includes(m)}
}
const particles=['は','が','に','で','を','と','の','も','まで','から','より','へ']
const scenes=makeScenes()
function detective(e,index){
 const model=e.jp.match(/\[(.+?)\]/)[1]
 const [wrong,why]=e.alternatives[index]
 const parts=e.jp.split(/\[.+?\]/).map(s=>s.replace(/。$/,''))
 const before=e.pieces.join(' ').split('[')[0].trim().split(' ').filter(Boolean)
 const after=e.pieces.join(' ').split(']')[1].trim().split(' ').filter(Boolean)
 return {m:'detect',key:'detect'+e.id+'-'+index,unit:e.unit,source:e.id,
  q:parts[0]+wrong+parts[1]+'。',prompt:'Encuentra el fragmento que no encaja con la traducción',hint:e.es,
  fragments:[...before,wrong,...after],position:before.length,wrong:plain(wrong),
  answer:[plain(model)],options:[model,e.alternatives[1-index][0]],focus:plain(model),
  tip:why+' '+e.tip,detail:plain(e.jp)+' · '+e.es,audio:plain(e.jp)}
}
const pool={
 visual:pictureCards().concat(boardCards.visual),
 pizarra:boardCards.pizarra,
 detect:newPhrases.filter(e=>e.alternatives.length).flatMap(e=>[detective(e,0),detective(e,1)]),
 listen:makeListening().flat(),
 scene:scenes.flatMap(x=>x.turns),
 read:practiceUnits.flatMap(u=>u.reading.map(c=>({...c,audio:plain(c.passage)}))),
 contrast:newPhrases.filter(e=>e.alternatives.length).map(e=>phraseCard(e,'contrast')),
 order:newPhrases.map(e=>phraseCard(e,'order')),
 kanji:kanji.flatMap(w=>[false,true].map(r=>wordCard(w,true,r))),
 vocab:vocab.flatMap(w=>[false,true].map(r=>wordCard(w,false,r))),
 gap:sentences.map(e=>phraseCard(e,'gap')),
 part:sentences.filter(e=>particles.includes(e.jp.match(/\[(.+?)\]/)[1])).map(e=>phraseCard(e,'part')),
 translation:sentences.flatMap(e=>[false,true].map(r=>phraseCard(e,'translation',r))),
 audio:sentences.map(e=>phraseCard(e,'audio')),
 talk:sentences.filter(e=>e.ask).map(e=>phraseCard(e,'talk')),
 verb:verbs.flatMap(({unit,g,values},i)=>forms.map((form,j)=>({m:'verb',unit,key:'verb'+i+'-'+j,form:j,q:values[j===4?0:4],prompt:'Grupo '+g+' · '+form,answer:[values[j]],audio:values[j],jp:true,detail:values[0]+' → '+values[j],tip:forms.map((f,k)=>f+'  '+values[k]).join('   ·   ')}))),
 count:counting.flatMap(([label,seq],i)=>seq.split(' ').map((h,j)=>({m:'count',unit:i+1,key:'count'+i+'-'+j,q:(j+1)+label.split(' ').at(-1),prompt:label+' · Escribe la lectura',answer:[h],jp:true,audio:primary(h),detail:label+' · '+(j+1)+' → '+h})))
}
// Otro hueco sobre frases del temario para los tres temas que solo tenían una partícula.
for(const [id,particle,tip] of [
 ['3-0','は','は presenta el banco como tema. Después se indica dónde está.'],
 ['8-1','は','は marca el libro que vamos a describir. La negación va en el adjetivo.'],
 ['25-2','に','に señala el destino de 着く, llegar. La condición se forma después con 着いたら.']
]){
 const sentence=sentences.find(e=>e.id===id)
 pool.part.push(phraseCard({...sentence,jp:bare(sentence.jp).replace(particle,'['+particle+']'),tip},'part'))
}
const byID=new Map(Object.values(pool).flat().map(x=>[x.key,x]))
// Admite combinar los kanji del modelo con sus lecturas en una misma respuesta.
function withReadings(text,model){
 let s=norm(text).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
 for(const [_,k,h] of model.matchAll(/([一-龠々]+)\(([^)]+)\)/g))s=s.replaceAll(k,h)
 return s
}
function grade(card,inputs){
 const matches=card.answer.map((a,i)=>a.split('/').some(v=>norm(v)===norm(inputs[i]||'')))
 if(matches.every(Boolean))return 1
 if(card.writing&&inputs[0]&&withReadings(inputs[0],card.writing)===norm(kana(card.writing)))return 1
 return matches.some(Boolean)||card.syn?.some(s=>norm(s)===norm(inputs[0]||''))?0.5:0
}
function choices(card,subset){
 if(card.options)return shuffle(card.options)
 const format=x=>x.answer.map(primary).join(' · ')
 // Compara las opciones igual que el corrector, también cuando se omiten tildes.
 const variants=x=>[...x.answer[0].split('/'),...(x.syn||[])].map(norm)
 const answers=[format(card)],used=new Set(variants(card))
 const add=x=>{if(answers.length<6&&!answers.includes(x))answers.push(x)}
 if(card.m==='part'){shuffle(particles).forEach(add);return shuffle(answers)}
 for(const x of [...shuffle(subset),...shuffle(pool[card.m])]){
  if(answers.length===6)break
  if(x.m!==card.m||x.rev!==card.rev||card.q===x.q||card.m==='verb'&&x.form!==card.form||card.m==='count'&&x.unit!==card.unit)continue
  if(x.m==='kanji'&&!!x.compound!==!!card.compound)continue
  const values=variants(x)
  if(values.some(v=>used.has(v)))continue
  for(const v of values)used.add(v)
  add(format(x))
 }
 return shuffle(answers)
}
function schedule(prev,score,now){
 const step=score===1?Math.min((prev?.step||0)+1,6):0
 return {step,due:now+[600000,86400000,259200000,604800000,1209600000,2592000000,5184000000][step]}
}
