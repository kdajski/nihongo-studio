// Las lecturas se toman de cada frase. «+» separa la terminación de la forma de diccionario.
const readingWords=`
私わたし yo;学生がくせい estudiante;先生せんせい profesor;医者いしゃ médico;日本語にほんご japonés;名前なまえ nombre;会社員かいしゃいん empleado de empresa;初はじ+めまして encantado de conocerte;人じん persona de una nacionalidad;兄あに mi hermano mayor;母はは mi madre;銀行ぎんこう banco;社員しゃいん empleado;父ちち mi padre;教師きょうし docente;仕事しごと trabajo;何なん qué;日本人にほんじん persona japonesa
本ほん libro;傘かさ paraguas;辞書じしょ diccionario;田中たなか Tanaka, apellido;誰だれ quién;鞄かばん bolso o cartera;鉛筆えんぴつ lápiz;山田やまだ Yamada, apellido;英語えいご inglés;妹いもうと hermana pequeña;雑誌ざっし revista;鍵かぎ llave;時計とけい reloj
教室きょうしつ aula;千円せんえん mil yenes;靴くつ zapatos;百円ひゃくえん cien yenes;三百円さんびゃくえん trescientos yenes;受付うけつけ recepción;売う+る vender;場ば lugar;三階さんがい tercera planta;四千円よんせんえん cuatro mil yenes;三千円さんぜんえん tres mil yenes;高たか+い caro o alto;一階いっかい primera planta;食堂しょくどう comedor;二百円にひゃくえん doscientos yenes;会議室かいぎしつ sala de reuniones;二階にかい segunda planta;国くに país;手洗てあら+い lavado de manos, en お手洗い significa aseo;円えん yen
毎朝まいあさ cada mañana;六時ろくじ las seis;起お+きる levantarse;九時くじ las nueve;五時ごじ las cinco;働はたら+く trabajar;勉強べんきょう estudio;昨日きのう ayer;図書館としょかん biblioteca;十一時じゅういちじ las once;寝ね+る acostarse;何時なんじ a qué hora;七時しちじ las siete;八時はちじ las ocho;毎晩まいばん cada noche;十時じゅうじ las diez;今日きょう hoy;火曜日かようび martes;日曜日にちようび domingo;朝あさ mañana, parte del día;午後ごご después del mediodía;月曜日げつようび lunes;休やす+む descansar;今いま ahora;半はん mitad, y media
電車でんしゃ tren;学校がっこう escuela;行い+く ir;友達ともだち amigo;京都きょうと Kioto;歩ある+く caminar;帰かえ+る regresar;海うみ mar;来月らいげつ el mes que viene;日本にほん Japón;自転車じてんしゃ bicicleta;駅えき estación;飛行機ひこうき avión;大阪おおさか Osaka;明日あした mañana, día siguiente;願ねが+う desear o pedir;来き+ます venir;東京とうきょう Tokio;出で+る salir;土曜日どようび sábado;来年らいねん el año que viene;家族かぞく familia;一人ひとり una persona, a solas;来週らいしゅう la semana que viene
読よ+む leer;食た+べる comer;見み+る ver;一緒いっしょ juntos;映画えいが película;茶ちゃ té;飲の+む beber;昼ひる mediodía;公園こうえん parque;水みず agua;家いえ casa;卵たまご huevo;新聞しんぶん periódico;喫茶店きっさてん cafetería;紅茶こうちゃ té negro;会あ+う quedar con alguien;二時にじ las dos;夜よる noche;写真しゃしん foto;撮と+る hacer una foto;何なに qué;弁当べんとう comida para llevar
箸はし palillos;魚さかな pescado, pez;花はな flor;手紙てがみ carta;書か+く escribir;紙かみ papel;切き+る cortar;飯はん arroz cocido, comida en ご飯;貸か+す prestar;何語なにご qué idioma;語ご idioma;誕生日たんじょうび cumpleaños;古ふる+い antiguo;姉あね mi hermana mayor;教おし+える enseñar;話はな+す hablar
静しず+か tranquilo;町まち ciudad, pueblo;面白おもしろ+い interesante;北海道ほっかいどう Hokkaidō;冬ふゆ invierno;寒さむ+い frío ambiental;部屋へや habitación;赤あか+い rojo;車くるま coche;青あお+い azul;白しろ+い blanco;大おお+きい grande;小ちい+さい pequeño;奈良なら Nara;店みせ tienda;新あたら+しい nuevo;明あか+るい luminoso;前まえ delante, antes;山やま montaña;楽たの+しい divertido
音楽おんがく música;好す+き gustar;時間じかん tiempo, horas;分わ+かる entender;歌うた canción;上手じょうず hábil;忙いそが+しい ocupado;嫌きら+い no gustar;料理りょうり cocina, plato;大好だいす+き encantar;今晩こんばん esta noche;用事ようじ recado, asunto pendiente;野球やきゅう béisbol;試合しあい partido;漢字かんじ kanji;全然ぜんぜん en absoluto;毎日まいにち cada día;聞き+く escuchar o preguntar;少すこ+し un poco
机つくえ escritorio;上うえ encima;犬いぬ perro;椅子いす silla;下した debajo;猫ねこ gato;箱はこ caja;中なか dentro;庭にわ jardín;横よこ al lado;右みぎ derecha;木き árbol
切手きって sello de correos;三枚さんまい tres objetos planos;買か+う comprar;一週間いっしゅうかん una semana;二回にかい dos veces;泳およ+ぐ nadar;二人ふたり dos personas;兄弟きょうだい hermanos;何人なんにん cuántas personas;三冊さんさつ tres libros;四よっ+つ cuatro objetos;一冊いっさつ un libro;二冊にさつ dos libros;三台さんだい tres máquinas o vehículos;葉書はがき postal;三さん tres;冊さつ contador de libros;枚まい contador de objetos planos;台だい contador de máquinas o vehículos;六むっ+つ seis objetos;三みっ+つ tres objetos;何名様なんめいさま cuántas personas, cortés;二ふた+つ dos objetos;注文ちゅうもん pedido;一ひと+つ un objeto;物もの cosa;大丈夫だいじょうぶ bien, sin problema;五枚ごまい cinco objetos planos;一いっ uno ante ciertos contadores;月げつ lunes en abreviatura;三回さんかい tres veces;二時間にじかん dos horas;二台にだい dos máquinas o vehículos;何台なんだい cuántas máquinas o vehículos;人にん contador de personas
暑あつ+い caluroso;春はる primavera;季節きせつ estación del año;速はや+い rápido;簡単かんたん fácil;試験しけん examen;夏なつ verano;安やす+い barato;福岡ふくおか Fukuoka;難むずか+しい difícil;果物くだもの fruta;一番いちばん el que más;先週せんしゅう la semana pasada;旅行りょこう viaje;欲ほ+しい querer algo;寿司すし sushi;借か+りる pedir prestado
窓まど ventana;開あ+ける abrir;荷物にもつ equipaje;持も+つ llevar, sostener;待ま+つ esperar;閉し+める cerrar;電気でんき electricidad, luz;座すわ+る sentarse;手伝てつだ+う ayudar;野菜やさい verdura;洗あら+う lavar;台所だいどころ cocina de casa;消け+す apagar;住す+む vivir;知し+る saber, conocer;吸す+う aspirar, fumar;使つか+う usar;質問しつもん pregunta;美術館びじゅつかん museo de arte;外そと fuera;住所じゅうしょ dirección;電話でんわ teléfono;結婚けっこん matrimonio;便利べんり práctico
乗の+る subir a un vehículo;降お+りる bajarse;歯は diente;磨みが+く cepillar, pulir;手て mano;浴あ+びる darse una ducha;宿題しゅくだい deberes;広ひろ+い amplio;十分じゅっぷん diez minutos;金かね dinero;出だ+す sacar, entregar;本屋ほんや librería;顔かお cara;薬くすり medicamento;来こ+ない no venir;払はら+う pagar;入はい+る entrar;止と+める detener;早はや+い temprano;携帯電話けいたいでんわ teléfono móvil;返かえ+す devolver
趣味しゅみ afición;食事しょくじ comida;運転うんてん conducción;弾ひ+く tocar un instrumento;後あと después;日記にっき diario;変か+わる cambiar;集あつ+める coleccionar;来く+る venir;暖あたた+かい templado;日ひ día;掃除そうじ limpieza;洗濯せんたく colada;一度いちど una vez;富士山ふじさん monte Fuji;登のぼ+る subir;去年きょねん el año pasado;子供こども niño;将来しょうらい futuro;遊あそ+ぶ jugar, divertirse;暇ひま tiempo libre;三時さんじ las tres;三人さんにん tres personas
雨あめ lluvia;晴は+れる despejarse;思おも+う pensar;言い+う decir;雪ゆき nieve;作つく+る hacer, preparar;眼鏡めがね gafas;人ひと persona;帽子ぼうし sombrero;兄にい+さん hermano mayor en お兄さん;着き+る ponerse una prenda;履は+く ponerse zapatos o pantalones;隣となり al lado;押お+す pulsar;曲ま+がる girar;左ひだり izquierda;道みち camino;郵便局ゆうびんきょく oficina de correos;角かど esquina;正面しょうめん de frente;橋はし puente;渡わた+る cruzar;送おく+る enviar, acompañar;弟おとうと hermano pequeño;直なお+す arreglar, corregir;運はこ+ぶ transportar;地図ちず mapa;描か+く dibujar;作文さくぶん redacción;迎むか+える salir a recibir;説明せつめい explicación;散歩さんぽ paseo;降ふ+る caer lluvia o nieve;着つ+く llegar;中止ちゅうし cancelación;天気てんき tiempo atmosférico;終お+わる terminar
形容詞けいようし adjetivo;助数詞じょすうし contador;期間きかん duración;辞書形じしょけい forma de diccionario;普通形ふつうけい forma llana;普通体ふつうたい registro informal
ルイス Luis;マリア María;ルカ Luca;ミナ Mina;ソラ Sora;スペイン España;メキシコ México;エマ Emma;ペン bolígrafo;コーヒー café;レジ caja de la tienda;バス autobús;パン pan;テニス tenis;カレー curry;プレゼント regalo;カメラ cámara;アナ Ana;シャツ camisa;ピアノ piano;テレビ televisión;ジャズ jazz;コンサート concierto;ラーメン ramen;パソコン ordenador;ドア puerta;フラッシュ flash;ビデオ vídeo;シャワー ducha;ギター guitarra;スキー esquí;ゲーム juego;テスト prueba;ケーキ tarta;ボタン botón
りんご manzana;みかん mandarina;はさみ tijeras;とても muy;おやすみ buenas noches;こんにちは hola;ありがとう gracias;すみません disculpe;どうぞ adelante, aquí tiene;ゆっくり despacio;いつも siempre;たくさん mucho, muchos;いろいろ variado;きれい bonito o limpio;いくら cuánto cuesta;いくつ cuántos o qué edad;おいしい delicioso;しばらく un rato;もしもし dígame, por teléfono;ちょっと un poco;どうして por qué;ときどき a veces;そろそろ ya va siendo hora;たぶん probablemente;もちろん por supuesto;すぐに enseguida;まっすぐ todo recto
`.trim().split(/[;\n]/).map(row=>{
 const [key,...gloss]=row.split(' '),[stem,tail='']=key.split('+')
 const k=stem.match(/^[一-龠々]+/)?.[0]||'',h=k?stem.slice(k.length):kana(stem)
 const reading=h+tail,jp=(k||stem)+tail
 const polite=verbs.find(v=>v.values[0]===reading)?.values[4]
 const term=vocab.find(v=>v.h===reading||v.h===polite||v.h===reading+'します'||v.h==='お'+reading||v.h==='ご'+reading)
 return {k,h,reading,jp,es:gloss.join(' '),token:k?k+'('+h+')':stem,unit:term?.unit}
})
const kanjiKeys=new Map()
for(const c of pool.kanji){
 const k=c.rev?c.answer[1]:c.q
 if(!kanjiKeys.has(k))kanjiKeys.set(k,[])
 kanjiKeys.get(k).push(c.key)
}
function learned(p,k){
 const passed=s=>kanjiKeys.get(s)?.some(key=>p.cards[key]?.step>0)
 return p.known[k]??(passed(k)||[...k].every(ch=>p.known[ch]??!!passed(ch)))
}
// En las notas sin anotación, solo completar palabras de lectura inequívoca.
const singleReadings=new Map()
for(const {k,h} of readingWords)if(k)singleReadings.set(k,singleReadings.has(k)?'':h)
function noteReading(k,after){
 if(k==='来')return /^な/.test(after)?'こ':/^る/.test(after)?'く':/^(ま|て|た)/.test(after)?'き':''
 if(k==='降')return /^[りるらっ]/.test(after)?(/^り/.test(after)?'お':'ふ'):''
 if(k==='着')return /^く/.test(after)?'つ':/^[てる]/.test(after)?'き':''
 if(k==='出')return /^[すさし]/.test(after)?'だ':/^[るたてま]/.test(after)?'で':''
 if(k==='人'&&after.startsWith(' para personas'))return 'にん'
 return singleReadings.get(k)
}
function ruby(text,exam=false,notes=false){
 return bare(text).replace(/([一-龠々]+)(?:\(([ぁ-ゖー]+)\))?/g,(part,k,h,index,line)=>{
  if(!h&&notes)h=noteReading(k,line.slice(index+k.length))
  if(!h)return part
  const swap=P.easy&&!learned(P,k)
  return '<ruby data-k="'+k+'" data-h="'+h+'" class="'+(exam?'timed ':'')+(swap?'flipped':'')+'">'+(swap?h:k)+'<rt>'+(swap?k:h)+'</rt></ruby>'
 })
}
function modelReading(c){
 if(c.m==='kanji'||c.m==='count')return escapeHTML(c.detail)
 const model=c.bonus||c.pieces?.join('')||sentences.find(s=>s.id===c.source)?.jp||c.writing
 const s=model&&plain(model)
 return s&&c.detail.startsWith(s)?ruby(model)+escapeHTML(c.detail.slice(s.length)):rich(c.detail)
}
function updateReading(){
 $('easy').setAttribute('aria-pressed',String(P.easy))
 for(const el of view.querySelectorAll('ruby[data-k]')){
  const {k,h}=el.dataset,swap=P.easy&&!learned(P,k)
  el.firstChild.nodeValue=swap?h:k
  el.lastChild.textContent=swap?k:h
  el.classList.toggle('flipped',swap)
 }
 for(const b of view.querySelectorAll('[data-know]')){
  const known=learned(P,b.dataset.know)
  b.setAttribute('aria-pressed',String(known))
  b.textContent=known?'✓ Conocido':'Ya lo sé'
  b.title=known?'Volver a mostrar la lectura de '+b.dataset.know:'Marcar '+b.dataset.know+' como conocido'
 }
}
function toggleReading(){
 P.easy=!P.easy
 updateReading()
 save()
 $('easy').title=P.easy?'Desactivar lectura fácil':'Activar lectura fácil'
}
function extraVocabulary(unit){
 const l=lessons[unit-1],g=guides[unit-1]
 const cards=[...byID.values()].filter(c=>c.unit===unit&&!specialDeck(c))
 const lines=[...l.examples.flatMap(e=>[e.jp,e.ask]),...sentences.filter(e=>e.unit===unit).map(e=>e.jp),
  ...challengesByUnit[unit-1].read.map(c=>c.passage),g.parts.map(p=>p[0]).join('')+'。',
  ...cards.flatMap(c=>[c.passage,...(c.dialog||[]),c.pieces?.join(''),c.writing,c.m==='visual'?c.options.find(s=>plain(s)===c.audio):null,c.q?.includes('＿')?null:c.q]),
  ...g.steps.flat(),g.question.replace('＿',g.key),g.reason,l.note,g.key,
  l.pattern.replace(/[一-龠々]+/g,k=>singleReadings.get(k)?k+'('+singleReadings.get(k)+')':k)].filter(Boolean).map(s=>bare(s).replace(/\*/g,''))
 const contexts=new Map()
 for(const s of lines){
  for(const [token] of s.matchAll(/[一-龠々]+\([ぁ-ゖー]+\)|[ァ-ヶ][ァ-ヶー]+/g)){
   if(!contexts.has(token))contexts.set(token,s)
  }
 }
 const list=[]
 for(const w of readingWords){
  const basic=w.unit<=unit
  if(!w.k&&basic)continue
  const line=contexts.get(w.token)||(!w.k&&/^[ぁ-ん]+$/.test(w.jp)&&lines.find(s=>plain(s).includes(w.jp)))
  if(!line)continue
  const word={...w,basic,line}
  const prefix={茶:'お',手洗い:'お',飯:'ご',金:'お',兄さん:'お'}[w.jp]
  if(prefix&&line.includes(prefix+w.token)){
   word.token=prefix+w.token
   word.reading=prefix+w.reading
   word.jp=prefix+w.jp
   if(w.jp==='手洗い')word.es='aseo, baño'
   if(w.jp==='飯')word.es='arroz cocido, comida'
  }
  if(w.jp==='願う'&&line.includes('お願(ねが)いします')){
   Object.assign(word,{jp:'お願いします',reading:'おねがいします',es:'por favor, se lo pido',token:'お願(ねが)いします'})
  }
  if(w.jp==='場'&&line.includes('売(う)り場(ば)')){
   Object.assign(word,{jp:'売り場',reading:'うりば',es:'sección de una tienda',token:'売(う)り場(ば)',unit:3,basic:unit>=3,k:'売場'})
  }
  if(w.jp==='売る'&&line.includes('売(う)り場(ば)')&&!lines.some(s=>/売\(う\)(?!り場)/.test(s)))continue
  list.push(word)
 }
 return list.sort((a,b)=>a.basic-b.basic)
}
function wordExtras(unit){
 const words=extraVocabulary(unit)
 return '<section class="card extras" id="extras"><h2>Vocabulario no esencial</h2><p>Palabras que aparecen antes de estudiarlas y kanji nuevos de palabras que ya has dado. Son de consulta y no hacen falta para completar el tema.</p>'+
 '<details><summary>Cómo usar la lectura fácil</summary><p>Activa 漢 → あ en la barra superior para ver el hiragana en grande. Se conserva el kanji si lo aciertas en Kanji o si pulsas «Ya lo sé». Vuelve a pulsar para deshacerlo. Las tarjetas de lectura de Kanji siempre ocultan la solución.</p></details>'+
 '<label class="row"><input type="checkbox" id="showKnown"> Incluir kanji conocidos</label><div class="extraWords">'+words.map(w=>{
  const label=w.basic?(learned(P,w.k)?'Kanji conocido':'Kanji nuevo'):w.unit?'Se estudia en el tema '+num(w.unit):'Palabra de apoyo'
  const clip=[plain(w.line),w.reading,w.jp].find(t=>clips[t])
  return '<article data-basic="'+Number(w.basic)+'" data-match="'+escapeHTML(norm(w.jp+w.reading+w.es))+'"><small>'+label+'</small>'+
   '<div class="split"><strong lang="ja">'+w.jp+(w.k?' <span>· '+w.reading+'</span>':'')+'</strong>'+(clip?sound(clip):'')+'</div><b>'+w.es+'</b>'+
   '<p lang="ja">'+ruby(escapeHTML(w.line).replace(w.token,'<mark>'+w.token+'</mark>'))+'</p>'+
   (w.k?'<button class="ghost knownBtn" data-know="'+w.k+'"></button>':'')+'</article>'
 }).join('')+'</div><p id="allKnown" hidden>Ya conoces los kanji de este tema.</p></section>'
}
function filterTerms(terms){
 const q=norm($('searchWords').value)
 let found=0,n=0
 view.querySelectorAll('.glossary .vrow').forEach((row,i)=>{
  row.hidden=!norm(terms[i].h+terms[i].es).includes(q)
  if(!row.hidden)found++
 })
 for(const row of view.querySelectorAll('.extraWords article')){
  const done=row.dataset.basic==='1'&&row.querySelector('button[data-know]')?.getAttribute('aria-pressed')==='true'
  row.hidden=!row.dataset.match.includes(q)||(!q&&done&&!$('showKnown').checked)
  if(!row.hidden)n++
 }
 $('jumpExtras').textContent='No esencial · '+n+' ↓'
 $('jumpExtras').previousElementSibling.textContent='Esencial · '+found
 view.querySelector('.glossary').hidden=!found&&n>0
 $('jumpExtras').hidden=!!q&&!n
 $('noWords').hidden=found+n>0
 $('extras').hidden=!!q&&!n
 $('allKnown').hidden=n>0
}
function bindTerms(terms){
 updateReading()
 $('searchWords').oninput=$('showKnown').onchange=()=>filterTerms(terms)
 $('jumpExtras').onclick=()=>$('extras').scrollIntoView()
 $('extras').onclick=e=>{
  const b=e.target.closest('button[data-know]')
  if(!b)return
  const k=b.dataset.know
  const value=!learned(P,k)
  if(k==='売場')for(const ch of k)P.known[ch]=value
  else P.known[k]=value
  updateReading()
  // Conserva la tarjeta para que se pueda deshacer sin mover la página.
  if(b.closest('article').dataset.basic==='1')b.closest('article').querySelector('small').textContent=value?'Kanji conocido':'Kanji nuevo'
  save()
 }
 filterTerms(terms)
}
