// Las filas comparten lectura, pero las palabras de ejemplo cambian con el silabario.
const zeroRows=[
 ['あいうえお','a i u e o','Las vocales','El hiragana sirve para escribir palabras y terminaciones. Cada símbolo marca un tiempo. Lee あ・い como a・i. La u se pronuncia con los labios relajados.','El katakana se usa mucho en palabras extranjeras y nombres. Suena como el hiragana. Compara あ con ア.','あお ao azul blue','アイ ai Ai（nombre） girl'],
 ['かきくけこ','ka ki ku ke ko','La fila K','Añade una k a cada vocal. Ki se escribe き aunque a veces veas el trazo de abajo separado.','Recuerda キ por las dos rayas. コ se abre hacia la izquierda.','かき kaki caqui kaki','カキ kaki caqui kaki'],
 ['さしすせそ','sa shi su se so','El sonido shi','La segunda se lee shi. Haz el sonido de pedir silencio y añade i. En す la u puede sonar muy suave.','En シ los dos trazos cortos están a la izquierda y la curva sube. Suena shi.','すし sushi sushi sushi','アイス aisu helado ice'],
 ['たちつてと','ta chi tsu te to','Chi y tsu','Chi empieza como chico. Para tsu junta la t y la s sin meter una vocal en medio.','En ツ los trazos cortos nacen arriba. Distingue シ (shi), más horizontal, de ツ (tsu), más vertical.','くつ kutsu zapatos shoe','テスト tesuto examen board'],
 ['なにぬねの','na ni nu ne no','La fila N','En ね hay un pequeño bucle a la derecha. Sigue el trazo de の como si hicieras una espiral.','ノ es una sola curva. ニ tiene dos líneas. Prueba a escribirlas con el dedo.','ねこ neko gato cat','テニス tenisu tenis tennis'],
 ['はひふへほ','ha hi fu he ho','El soplo de fu','La h se oye como un soplo. En fu acerca los labios y sopla sin morder el labio inferior.','ヘ se parece mucho a へ. Fíjate en el cuadrado abierto de コ y la única esquina de フ.','はな hana flor flower','ナイフ naifu cuchillo knife'],
 ['まみむめも','ma mi mu me mo','La fila M','Fíjate en め y ぬ. Solo ぬ cierra un bucle abajo a la derecha.','ム se cierra con un trazo corto. メ son dos trazos que se cruzan.','もも momo melocotón peach','トマト tomato tomate tomato'],
 ['やゆよ','ya yu yo','Solo tres sonidos','Aquí solo hay tres. Dales un tiempo entero a ya, yu y yo. Pronto verás una versión pequeña.','El gancho de ヤ empieza en diagonal. ユ y ヨ tienen una base horizontal.','ゆき yuki nieve snow','タイヤ taiya neumático tire'],
 ['らりるれろ','ra ri ru re ro','La erre suave','Usa la r corta de cara. El bucle del final distingue る de ろ.','Observa el par レ y ル. El segundo añade un trazo a la izquierda.','さくら sakura flor_de_cerezo flower','カメラ kamera cámara camera'],
 ['わをん','wa wo n','El final de la tabla','を se escribe wo en el teclado y normalmente suena o. La ん ocupa un tiempo propio.','ヲ corresponde a を y se usa poco. La curva larga de ン sube desde la izquierda. La de ソ baja desde arriba.','ほん hon libro book','ワイン wain vino wine'],
 ['がぎぐげご','ga gi gu ge go','De K a G','Las dos rayitas ゛ cambian la consonante. La g de ぎ suena como en guitarra.','Busca el par de rayitas en la esquina superior derecha. カ pasa de ka a ガ, ga.','かぎ kagi llave key','ガラス garasu vidrio window'],
 ['ざじずぜぞ','za ji zu ze zo','De S a Z','La z vibra, como un zumbido. La segunda es ji, con un sonido suave como la j inglesa.','シ se convierte en ジ. Practica primero sin las marcas y luego añádelas.','みず mizu agua water','ラジオ rajio radio radio'],
 ['だぢづでど','da ji zu de do','De T a D','ぢ y づ suelen sonar como じ y ず. Para escribirlas en un teclado japonés usa di y du.','ダ viene de タ. ヂ y ヅ son poco frecuentes y se te preguntarán solo en sentido de lectura.','でんわ denwa teléfono phone','ドア doa puerta door'],
 ['ばびぶべぼ','ba bi bu be bo','De H a B','Añade dos rayitas a は para leer ba. Conserva la vocal en toda la fila.','ハ con dos marcas pasa a バ. Separa las sílabas al leer.','ぼうし boushi sombrero hat','バス basu autobús bus'],
 ['ぱぴぷぺぽ','pa pi pu pe po','El círculo de P','Esta vez un circulito ゜ cambia la fila H a P. Compara は, ば y ぱ.','El círculo de パ lo diferencia de バ. Recuerda que ン cuenta como otro tiempo.','えんぴつ enpitsu lápiz pencil','パン pan pan bread'],
 ['きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ','kya kyu kyo sha shu sho cha chu cho','Sonidos juntos','Con una や, ゆ o よ pequeña se hace un solo sonido. きや es ki-ya, pero きゃ es kya.','La segunda letra es pequeña. シャ suena sha, シュ suena shu y ショ suena sho.','しゃしん shashin foto photo','シャツ shatsu camisa shirt'],
 ['にゃ にゅ にょ ひゃ ひゅ ひょ みゃ みゅ みょ りゃ りゅ りょ','nya nyu nyo hya hyu hyo mya myu myo rya ryu ryo','Nya, hya, mya y rya','Empieza por la consonante y desliza la voz hacia ya, yu o yo. Nya se parece a ña.','ニ con ャ pequeña suena nya. Cambia la primera letra para cambiar la consonante.','ひゃく hyaku cien hundred','ニュース nyuusu noticias tv'],
 ['ぎゃ ぎゅ ぎょ じゃ じゅ じょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ','gya gyu gyo ja ju jo bya byu byo pya pyu pyo','Combinaciones con marcas','Mira primero las marcas y luego la letra pequeña. じ con ゃ suena ja, con ゅ suena ju.','La primera letra puede llevar rayitas o círculo. El guion ー sostiene la vocal anterior un tiempo más.','ぎゅうにく gyuuniku ternera meat','ジュース juusu zumo juice']
]
const toKata=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96))
const zeroScripts=['Hiragana','Katakana']
const zeroWorlds=['Primeros sonidos','Palabras en hiragana','Rayitas y círculos','Un sonido con dos signos','Katakana en la calle','Nombres y objetos','Katakana con marcas','Sonidos y ritmo','Un día en Japón','Tu primera conversación']
const zeroLevels=[]
const zeroWords=line=>line.split('|').map(s=>{
 const [jp,ro,es,pic]=s.split(' ')
 return {jp,ro:ro.replaceAll('_',' '),es:es.replaceAll('_',' '),pic}
})
function zeroAdd(area,title,tip,line,letters=[],script=-1){
 const id=zeroLevels.length+1,words=zeroWords(line)
 zeroLevels.push({id,area,title,tip,letters,words,script,pic:words[0].pic})
}
for(const script of [0,1]){
 zeroRows.forEach(([row,read,title,h,k,w,v],i)=>{
  const symbols=script?toKata(row):row
  const letters=(row.includes(' ')?symbols.split(' '):[...symbols]).map((jp,n)=>({jp,ro:read.split(' ')[n]}))
  zeroAdd(script*4+Math.floor(i/5),title,script?k:h,script?v:w,letters,script)
 })
 if(!script)zeroAdd(3,'Palmas y pausas','La っ pequeña ocupa un tiempo de silencio antes de la consonante doble. En がっこう da cuatro palmadas, ga · pausa · ko · u. La u alarga la o.','がっこう gakkou colegio school|きって kitte sello stamp|いっしょ issho juntos friends|くうき kuuki aire wind|とけい tokei reloj watch')
 else zeroAdd(7,'Vocales largas','La raya ー alarga la vocal de antes. En ケーキ oyes ke · e · ki. La ッ pequeña marca una pausa, igual que っ.','ケーキ keeki tarta cake|コーヒー koohii café coffee|ベッド beddo cama sleep|ボール booru pelota ball|バッグ baggu bolso bag')
}
zeroAdd(8,'¡Hola!','Por la mañana usa ohayou. A mediodía cambia a konnichiwa y por la noche a konbanwa. En estos dos saludos la は final suena wa.','おはよう ohayou buenos_días sun|こんにちは konnichiwa hola friend|こんばんは konbanwa buenas_noches_al_llegar moon|おやすみ oyasumi buenas_noches_al_dormir sleep|またね mata_ne hasta_luego girl')
zeroAdd(8,'Palabras que ayudan','Sumimasen te sirve para disculparte o llamar la atención. Di arigatou para agradecer un favor.','ありがとう arigatou gracias gift|すみません sumimasen disculpe sad|おねがいします onegaishimasu por_favor help|はい hai sí ok|いいえ iie no no')
zeroAdd(8,'Cuenta hasta cinco','Toca cada número y cuenta en voz alta. Para cuatro aprenderás yon. También puedes oír shi.','いち ichi uno n1|に ni dos n2|さん san tres n3|よん yon cuatro n4|ご go cinco n5')
zeroAdd(8,'Del seis al diez','Para siete y nueve usa nana y kyuu. Cuando oigas shichi o ku también pueden ser esos números.','ろく roku seis n6|なな nana siete n7|はち hachi ocho n8|きゅう kyuu nueve n9|じゅう juu diez n10')
zeroAdd(8,'Del dibujo al kanji','Un kanji representa una idea. Imagina tres picos en 山 o un tronco y dos ramas en 木. Aquí aprendes una lectura de cada dibujo.','山 yama montaña fuji|川 kawa río river|木 ki árbol tree|火 hi fuego fire|水 mizu agua water')
zeroAdd(9,'¿Quién es quién?','Watashi significa yo. Para hablar con alguien usa su nombre seguido de san. No añadas san a tu propio nombre.','わたし watashi yo me|ともだち tomodachi amigo friend|がくせい gakusei estudiante study|せんせい sensei profesor teacher|いしゃ isha médico doctor')
zeroAdd(9,'Tu primera frase','Empieza por la persona. は aquí suena wa y marca de quién hablas. Después va su nombre o profesión. です (desu) hace la frase cortés.','わたしはゆきです。 watashi_wa_Yuki_desu soy_Yuki me|わたしはがくせいです。 watashi_wa_gakusei_desu soy_estudiante study|けんさんはせんせいです。 Ken_san_wa_sensei_desu Ken_es_profesor teacher|ゆきさんはいしゃです。 Yuki_san_wa_isha_desu Yuki_es_médica doctor')
zeroAdd(9,'¿Y para preguntar?','Añade か (ka) al final de la frase para preguntar. Contesta con はい (sí) o いいえ (no). Usa じゃありません para negar.','がくせいですか。 gakusei_desu_ka ¿eres_estudiante? study|はい、がくせいです。 hai_gakusei_desu sí,_soy_estudiante ok|いいえ、がくせいじゃありません。 iie_gakusei_ja_arimasen no,_no_soy_estudiante no|せんせいですか。 sensei_desu_ka ¿eres_profesor? teacher')
zeroAdd(9,'Mucho gusto','Sigue el orden de las tarjetas. Saluda, di tu nombre, cuenta algo de ti y termina con yoroshiku onegaishimasu para expresar que esperas llevarte bien.','はじめまして。 hajimemashite encantada_de_conocerte girl|ゆきです。 Yuki_desu soy_Yuki me|おおさかからきました。 Oosaka_kara_kimashita vengo_de_Osaka town|よろしくおねがいします。 yoroshiku_onegaishimasu un_placer friends')
zeroAdd(9,'Puerta al tema 1','Lee sin ayuda, reconoce el hiragana y termina presentándote. Si dudas, puedes volver a cualquier parada del mapa.','ねこ neko gato cat|かぎ kagi llave key|きって kitte sello stamp|みず mizu agua water|ありがとう arigatou gracias gift|なな nana siete n7|はじめまして。 hajimemashite encantada_de_conocerte girl|わたしはゆきです。 watashi_wa_Yuki_desu soy_Yuki me|がくせいですか。 gakusei_desu_ka ¿eres_estudiante? study|はい、がくせいです。 hai_gakusei_desu sí,_soy_estudiante ok')
const zeroLast=zeroLevels.length
function zeroQuestions(l){
 const {id,letters,words}=l
 const qs=[]
 function add(item,mode,items,i){
  const key=id+'-'+mode+'-'+i
  const field=mode==='read'?'ro':mode==='meaning'?'es':'jp'
  const answer=item[field]
  const others=[...new Set(items.map(x=>x[field]))].filter(x=>x!==answer)
  const options=shuffle([answer,...shuffle(others).slice(0,3)])
  qs.push({key,id,item,mode,options,answer})
 }
 letters.forEach((v,i)=>add(v,'read',letters,i))
 if(letters.length){
  // No mezclar grafías distintas que comparten sonido.
  letters.forEach((v,i)=>{if(!/[ぢづヂヅ]/.test(v.jp))add(v,'sign',letters,i)})
  const earlier=zeroLevels.slice(0,id).filter(a=>a.script===l.script).flatMap(a=>a.words)
  const w=words[0]
  if(earlier.length>=3)add(w,'meaning',earlier,0)
  add(w,'build',[],0)
 }else words.forEach((w,i)=>{
  add(w,i%2?'word':'meaning',words,i)
  if(id!==zeroLast)add(w,i%2?'meaning':'word',words,i)
 })
 return qs
}
const zeroStars=n=>n===100?3:n>=90?2:n>=80?1:0
const zeroPassed=l=>zeroStars(P.zero[l.id])>0
// Las claves de progreso y los enlaces antiguos conservan su número original.
const zeroPaths=[[],[]]
for(const l of zeroLevels){
 l.kata=l.area>=4&&l.area<=7
 l.number=zeroPaths[+l.kata].push(l)
}
const zeroPath=(kata=false)=>zeroPaths[+kata]
const zeroHome=kata=>kata?'cero/katakana':'cero'
const zeroReviewLink=kata=>kata?'cero/repaso/katakana':'cero/repaso'
const zeroNext=kata=>zeroPath(kata).find(l=>!zeroPassed(l))
const zeroErrors=kata=>zeroPath(kata).filter(l=>Object.keys(P.zeroWrong).some(k=>k.startsWith(l.id+'-'))).flatMap(zeroQuestions).filter(q=>P.zeroWrong[q.key])
const zeroPic=(w,id)=>dibujos.scene(w.pic,id,w.es||'','mini')
