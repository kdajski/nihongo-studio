// Práctica y simulacro comparten las reglas de puntuación y el mismo informe.
const mixedModes=['order','contrast','read','part','vocab','gap','verb','translation','talk','detect']
const mixedCards=mixedModes.flatMap(m=>pool[m].filter(c=>!c.rev))
function balancedDeck(random){
 // Reserva primero las frases de las modalidades con menos ejemplos distintos.
 const groups=Object.values(Object.groupBy(random,c=>c.m)).map(cards=>({cards,size:new Set(cards.map(c=>c.source)).size})).sort((a,b)=>a.size-b.size)
 const seen=new Set(),first=[],later=[]
 while(groups.some(g=>g.cards.length)){
  const round=[]
  for(const {cards} of groups){
   if(!cards.length)continue
   const i=cards.findIndex(c=>!c.source||!seen.has(c.source))
   if(i<0){later.push(cards.pop());continue}
   const card=cards.splice(i,1)[0]
   if(card.source)seen.add(card.source)
   round.push(card)
  }
  first.push(...shuffle(round))
 }
 return first.concat(later)
}
const particleUses={
 'は':'presenta el tema o marca un contraste','が':'señala el sujeto o lo que gusta, se conoce o aparece','を':'señala el objeto de una acción o el lugar que se recorre',
 'に':'puede marcar un momento, una ubicación, una meta o la persona que recibe algo','で':'suele marcar el lugar de una acción, un medio o una herramienta',
 'の':'relaciona dos nombres, por ejemplo el dueño y el objeto','と':'puede indicar compañía, citar palabras o introducir un resultado',
 'も':'puede añadir algo que comparte la misma característica','へ':'marca la dirección de un desplazamiento',
 'から':'puede señalar un punto de partida o explicar un motivo','まで':'indica un límite','より':'introduce la referencia en una comparación'
}
function formRule(c){
 const v=verbs[Number(c.key.slice(4).split('-')[0])]
 const [d,te,nai,ta,masu]=v.values,ending=d.at(-1),stem=d.slice(0,-1)
 const group='Grupo '+v.g+'. '
 if(c.form===0)return group+'Para volver al diccionario, '+(v.g==='I'?'cambia «'+masu.at(-3)+'ます» por «'+ending+'».':v.g==='II'?'sustituye ます por る.':'recupera el irregular '+(d.endsWith('する')?'する':'くる')+'.')+' '+masu+' → '+d+'。'
 if(c.form===4)return group+(v.g==='I'?'Cambia la última sílaba «'+ending+'» por «'+masu.at(-3)+'» y añade ます.':v.g==='II'?'Sustituye る por ます.':'Los irregulares する y くる pasan a します y きます.')+' '+d+' → '+masu+'。'
 if(c.form===2)return group+(d==='ある'?'ある tiene un negativo especial, ない.':v.g==='I'?'Cambia la terminación «'+ending+'» por «'+nai.slice(stem.length)+'».':v.g==='II'?'Reemplaza る por ない.':'En negativo, する pasa a しない y くる a こない.')+' '+d+' → '+nai+'。'
 const rule=v.g==='III'?'En la forma て, する pasa a して y くる a きて.':v.g==='II'?'Cambia る por て.':d.endsWith('いく')?'La excepción いく pasa a いって, también en los compuestos.':'Para la forma て, sustituye «'+ending+'» por «'+te.slice(stem.length)+'».'
 const extra=c.form===6?' Añade も.':c.form===5?' Pasa a la forma た y añade ら.':c.form===3?' Cambia la última て por た o で por だ.':''
 const path=[d,te,...([3,5].includes(c.form)?[ta]:[]),...(c.form>=5?[v.values[c.form]]:[])]
 return group+rule+extra+' '+path.join(' → ')+'。'
}
const countRules=[
 'Para contar cosas en general se usa la serie つ. Las primeras nueve lecturas terminan en つ y la décima es とお.',
 'Para personas, una y dos tienen lecturas especiales, ひとり y ふたり. Para cuatro se dice よにん.',
 'Los libros se cuentan con 冊. Fíjate en la っ pequeña de いっさつ y じゅっさつ.',
 'Para objetos planos se añade まい al número. Cuatro hojas se dice よんまい.',
 'Las máquinas y los vehículos se cuentan con 台, que se pronuncia だい.',
 'Con las horas se añade じ. Recuerda las lecturas よじ, しちじ y くじ para las cuatro, siete y nueve.',
 'El día del mes tiene lecturas propias. Repasa los diez primeros, el 14, el 20 y el 24. Los días 17, 19, 27 y 29 también tienen lecturas que conviene recordar.'
]
const sameAnswer=(expected,s)=>expected.split('/').some(v=>norm(v)===norm(s||''))
function answerRule(c){
 if(c.m==='verb')return formRule(c)
 if(c.m==='count')return countRules[c.unit-1]+' Para '+c.q+' se lee '+c.answer[0].split('/').join(' o ')+'.'
 if(c.m==='kanji'){
  const [char,reading,meaning]=c.detail.split(/\s*·\s*/)
  return (c.context?'En '+c.context+', la lectura de '+char+' es ':char+' se lee ')+reading.split('/').join(' o ')+'. En esta ficha se asocia con «'+meaning+'».'+(c.rev?' Escribe la lectura en el primer campo y la grafía en el segundo.':'')
 }
 if(c.m==='vocab')return 'Asocia '+c.audio+' con «'+(c.rev?c.q:c.answer[0])+'».'+(c.hint?' Pista de contexto · '+c.hint+'.':'')+(c.syn?.length?' También se admite con medio punto «'+c.syn.join('», «')+'».':'')
 return c.tip
}
function diagnose({c,ans,mark}){
 const value=ans[0]||''
 if(mark===1)return ''
 if(!ans.some(Boolean))return 'No has dado una respuesta. Fíjate en la pista de la solución.'
 if(c.m==='pizarra'&&c.options){
  const idx=c.options.findIndex(x=>plain(x)===value)
  return (idx<0?'':('Con «'+value+'» estarías usando la pieza de «'+c.meanings[idx]+'». '))+c.tip.split('. ')[0]+'.'
 }
 if(c.m==='visual'){
  const chosen=c.options.findIndex(x=>plain(x)===value)
  return (chosen<0?'':('Has elegido «'+c.meanings[chosen]+'». '))+'En la imagen se ve otra cosa. '+c.desc+'.'
 }
 if(c.m==='detect')return 'El fragmento que cambia el sentido es «'+c.wrong+'». Sustitúyelo por «'+c.focus+'».'
 if(c.m==='scene')return 'El objetivo de tu turno era «'+c.hint+'». Compara tu frase con la respuesta propuesta.'
 if(c.m==='listen')return 'Vuelve a escuchar el diálogo y fíjate en la pista. Puedes desplegar la transcripción para comprobarla.'
 if(c.m==='kanji'&&ans.length===2&&mark===.5)return sameAnswer(c.answer[0],value)?'Has acertado la lectura. Revisa el segundo campo, que pide la grafía.':'Has acertado el kanji. Revisa su lectura en hiragana.'
 if(c.m==='vocab'&&mark===.5)return 'Has escrito un sinónimo admitido. Suma medio punto porque la ficha practica otra traducción principal.'
 if(c.jp&&value&&c.m!=='order'){
  const typed=withReadings(value,c.writing||'')
  const models=c.writing?[norm(kana(c.writing))]:c.answer[0].split('/').map(norm)
  for(const s of models){
   if(s===typed)continue
   if(s.replaceAll('っ','')===typed.replaceAll('っ',''))return 'Fíjate en la っ pequeña. Marca una pausa antes de la siguiente consonante. En rōmaji se suele escribir duplicando esa consonante, como en matte → まって.'
   if(s.normalize('NFD').replace(/\p{M}/gu,'')===typed.normalize('NFD').replace(/\p{M}/gu,''))return 'Revisa las marcas ゛ y ゜ sobre el kana. Cambian su consonante, como en は, ば y ぱ.'
   if(s.replace(/[ゃゅょ]/g,k=>({ゃ:'や',ゅ:'ゆ',ょ:'よ'})[k])===typed)return 'En el modelo, la ゃ, ゅ o ょ pequeña se combina con la sílaba anterior. Compara きゃ («kya») con きや («kiya»).'
   if(s.length===typed.length+1&&[...s].some((ch,i)=>i>0&&'ういあえおー'.includes(ch)&&s.slice(0,i)+s.slice(i+1)===typed))return 'Falta una vocal o la marca ー. Comprueba la duración de la sílaba en la lectura «'+s+'».'
  }
 }
 const found=c.alternatives?.find(([opt])=>[plain(opt),kana(opt)].some(t=>norm(t)===norm(value)))
 if(found&&['contrast','part','gap'].includes(c.m))return found[1]
 if(['gap','part','contrast'].includes(c.m)){
  if(norm(value)===norm(c.audio))return 'Has escrito la frase completa. El hueco solo pide «'+c.focus+'».'
  if(Object.hasOwn(particleUses,value))return 'Aquí se busca «'+c.focus+'». La partícula «'+value+'» '+particleUses[value]+'.'
  if(value==='わ'&&c.focus==='は')return 'Has escrito el sonido «wa». La partícula de tema se escribe は.'
  if(value==='お'&&c.focus==='を')return 'La partícula de objeto se pronuncia «o» y se escribe を.'
 }
 if(c.m==='verb'){
  const v=verbs[Number(c.key.slice(4).split('-')[0])]
  const other=v.values.findIndex(x=>norm(x)===norm(value))
  if(other>=0)return 'Has usado «'+forms[other]+'». Se pedía «'+forms[c.form]+'».'
  const another=verbs.find(x=>x.values[c.form]===value)
  if(another)return 'Esa forma corresponde a '+another.values[0]+'. Aquí partes de '+v.values[0]+'.'
  return 'Revisa la terminación de '+v.values[0]+' para formar «'+forms[c.form]+'».'
 }
 if(['count','vocab','kanji'].includes(c.m)){
  const other=pool[c.m].find(v=>v.rev===c.rev&&(c.m!=='count'||v.unit===c.unit)&&grade(v,ans)===1)
  if(other)return 'Tu respuesta corresponde a otra ficha, «'+other.q+'».'+(other.hint?' '+other.hint+'.':'')
  if(c.rev&&/[一-龠]/.test(value))return 'El primer campo pide hiragana. Convierte el kanji en su lectura.'
  return c.m==='count'?'Revisa la lectura del número con ese contador.':c.m==='kanji'?'La lectura y la grafía deben corresponder al mismo carácter en este contexto.':'Esa respuesta no figura entre las equivalencias de esta palabra.'
 }
 if(c.m==='read')return 'El texto apoya otra respuesta. Localiza estas palabras antes de volver a leerlo.'
 if(c.pieces){
  const idx=ans[0].split(' ').findIndex((s,i)=>s!==plain(c.pieces[i]))
  if(idx>=0&&c.pieces[idx])return 'El primer cambio respecto al modelo está en el bloque '+(idx+1)+'. Ahí va «'+plain(c.pieces[idx])+'».'
 }
 if(c.m==='translation'&&!c.rev)return 'Tu traducción no coincide con el modelo. Comprueba el sentido, el tiempo y la negación. Si lo has expresado de otra forma, compara las dos versiones.'
 if(c.m==='audio')return 'Compara la escritura con lo que oyes. Puedes repetir el audio a velocidad lenta.'
 if(c.m==='pizarra')return 'Comprueba el orden de los bloques con la frase del modelo.'
 if(c.review)return 'Tu frase difiere del modelo. Revisa el sentido y la forma «'+c.focus+'». Puede haber otras maneras válidas de decirlo.'
 return 'El hueco pide «'+c.focus+'». Mira cómo se une al resto de la frase.'
}
// El prefijo y sufijo comunes delimitan el cambio sin interpretar texto libre como HTML.
function compareAnswer(expected,actual){
 const options=expected.split('/')
 if(!actual||sameAnswer(expected,actual))return {expected:options[0],actual}
 const a=norm(actual)
 const variants=options.map(s=>{
  const b=norm(s)
  let start=0,end=0
  while(start<Math.min(a.length,b.length)&&a[start]===b[start])start++
  while(end<Math.min(a.length,b.length)-start&&a.at(-1-end)===b.at(-1-end))end++
  return {start,end,b}
 }).sort((x,y)=>y.start+y.end-x.start-x.end)
 const {start,end,b}=variants[0]
 if(!/^[ぁ-んァ-ヶ一-龠ー々]+$/u.test(a+b)||start+end===0)return {expected:options[0],actual}
 const cut=s=>[s.slice(0,start),s.slice(start,s.length-end),s.slice(s.length-end)]
 return {expected:cut(b),actual:cut(a)}
}
