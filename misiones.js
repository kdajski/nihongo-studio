// Los identificadores extra20–24 dejan intactos los ejercicios y los repasos anteriores.
const challengesByUnit=`
me + doctor|私(わたし) [は] 医者(いしゃ)です|Soy médico.|は marca de quién hablamos, aquí 私.
teacher + study|ミナさん [も] 学生(がくせい)です|Mina también es estudiante.|Para añadir otro caso del mismo grupo sustituye は por も.
boy + office|兄(あに)は 会社員(かいしゃいん) [です]|Mi hermano mayor es empleado de empresa.|El sustantivo 会社員 necesita el cierre cortés です.
mom + teacher|母(はは)は 先生(せんせい) [じゃありません]|Mi madre no es profesora.|La negación cortés de です es じゃありません.
ask + doctor|ルカさんは 医者(いしゃ)です [か]|¿Luca es médico?|Pon か al final para convertir la afirmación en pregunta.

dict + me|この 辞書(じしょ)は 私(わたし)[の]です|Este diccionario es mío.|の sustituye al objeto cuando ya se ha mencionado.
key + teacher|それは 先生(せんせい)[の] 鍵(かぎ)です|Eso es la llave del profesor.|El dueño va antes de の y el objeto después.
pen + ask|[この] ペンは 誰(だれ)のですか|¿De quién es este bolígrafo?|Usa この delante de un nombre cercano.
umbrella + bag|[あれ]は 母(はは)の 傘(かさ)です|Aquello es el paraguas de mi madre.|あれ señala algo lejano sin repetir el sustantivo.
book + dict|これは 本(ほん)ですか、 辞書(じしょ)です[か]|¿Esto es un libro o un diccionario?|En una pregunta con dos alternativas repite ですか.

bank + there|銀行(ぎんこう)は [ここ] です|El banco está aquí.|ここ indica el lugar donde está quien habla.
ask + meal|食堂(しょくどう)は [どこ] ですか|¿Dónde está el comedor?|どこ pregunta por un lugar.
shoe + yen|あの 靴(くつ)は [いくら]ですか|¿Cuánto cuestan aquellos zapatos?|いくら pregunta por el precio.
school + stairs|教室(きょうしつ)は [二階(にかい)] です|El aula está en la segunda planta.|階 indica la planta de un edificio.
watch + yen|その 時計(とけい)は [三千円(さんぜんえん)]です|Ese reloj cuesta tres mil yenes.|三千 se lee さんぜん y 円 se lee えん.

sun + clock|毎朝(まいあさ) 七時(しちじ)[に] 起(お)きます|Cada mañana me levanto a las siete.|に señala la hora exacta.
office + moon|九時(くじ)から 六時(ろくじ)[まで] 働(はたら)きます|Trabajo de nueve a seis.|まで marca el final del intervalo.
diary + study|昨日(きのう)は 日本語(にほんご)を 勉強(べんきょう)し[ませんでした]|Ayer no estudié japonés.|ませんでした niega una acción pasada.
library + clock|図書館(としょかん)は 十時(じゅうじ)[から] です|La biblioteca abre a las diez.|から marca la hora de inicio.
moon + sleep|毎晩(まいばん) 九時(くじ)に [寝(ね)ます]|Me acuesto a las nueve cada noche.|寝ます expresa el hábito de acostarse.

bus > station|バス[で] 駅(えき)へ 行(い)きます|Voy a la estación en autobús.|El transporte se marca con で.
friends > kyoto|友達(ともだち)[と] 京都(きょうと)へ 行(い)きます|Voy a Kioto con un amigo.|と indica compañía.
plane > jp|飛行機(ひこうき)で 日本(にほん)[へ] 行(い)きます|Voy a Japón en avión.|Para practicar dirección usa へ, que se pronuncia e.
walk > school|[歩(ある)いて] 学校(がっこう)へ 行(い)きます|Voy al colegio a pie.|A pie se dice 歩いて, sin で detrás.
bike > home|自転車(じてんしゃ)で 家(いえ)へ [帰(かえ)ります]|Vuelvo a casa en bicicleta.|帰ります significa volver al lugar de origen.

park + book|公園(こうえん)[で] 本(ほん)を 読(よ)みます|Leo un libro en el parque.|で marca dónde se realiza la acción.
tea + moon|夜(よる) お茶(ちゃ)[を] 飲(の)みます|Bebo té por la noche.|を señala lo que bebes.
friends + tennis|日曜日(にちようび)に 一緒(いっしょ)に テニスを し[ませんか]|¿Jugamos juntos al tenis el domingo?|ませんか propone un plan con cortesía.
camera + flower|花(はな)の 写真(しゃしん)を [撮(と)りました]|Hice una foto de las flores.|撮りました es el pasado cortés de sacar una foto.
bread + egg|パン[と] 卵(たまご)を 食(た)べます|Como pan y huevo.|と une los dos alimentos.

pen + mail|ペン[で] 手紙(てがみ)を 書(か)きます|Escribo una carta con bolígrafo.|で marca el instrumento.
gift > mom|母(はは)[に] 花(はな)を あげました|Le regalé flores a mi madre.|に señala a quien recibe el regalo.
scissors + page|このはさみで 紙(かみ)を [切(き)ります]|Corto papel con estas tijeras.|切ります expresa la acción de cortar.
book > friend|友達(ともだち)に 本(ほん)を [貸(か)しました]|Le presté un libro a un amigo.|貸しました significa que tú prestaste algo.
rice + ok|[もう] ご飯(はん)を 食(た)べました|Ya he comido.|もう y el pasado expresan que la acción ya está hecha.

town + flower|奈良(なら)は とても 静(しず)か[な] 町(まち)です|Nara es una ciudad muy tranquila.|静か lleva な ante un nombre.
car + red|これは 赤(あか)[い] 車(くるま)です|Esto es un coche rojo.|赤い conserva la い delante del nombre.
book + heart|この 本(ほん)は [面白(おもしろ)い]です|Este libro es interesante.|面白い describe lo que te parece el libro.
home + lamp|私(わたし)の 部屋(へや)は [明(あか)るい]です|Mi habitación es luminosa.|明るい expresa que hay mucha luz.
town + snow|この 町(まち)は 寒(さむ)[くない]です|En esta ciudad no hace frío.|Cambia la い final por くない para negar un adjetivo en い.

cat + heart|私(わたし)は 猫(ねこ)[が] 好(す)きです|Me gustan los gatos.|Con 好き el objeto del gusto se marca con が.
mom + music|母(はは)は 歌(うた)が [上手(じょうず)]です|Mi madre canta bien.|上手 expresa habilidad en algo.
clock + no|忙(いそが)しい[ですから] 今日(きょう)は 行(い)きません|Como estoy ocupado, hoy no voy.|La causa va antes de から. Usa el estilo cortés.
books + question|日本語(にほんご)が [少(すこ)し] 分(わ)かります|Entiendo un poco de japonés.|少し indica una cantidad pequeña.
music + no|ジャズは [全然(ぜんぜん)] 聞(き)きません|No escucho nada de jazz.|全然 con negación expresa nada en absoluto.

desk + cat|机(つくえ)の 下(した)に 猫(ねこ)が [います]|Hay un gato debajo del escritorio.|Para animales vivos usa います.
box + key|箱(はこ)の 中(なか)に 鍵(かぎ)が [あります]|Hay una llave dentro de la caja.|Para un objeto usa あります.
garden + dog|庭(にわ)[に] 犬(いぬ)が います|Hay un perro en el jardín.|に indica el lugar de existencia.
desk + book|机(つくえ)の 上(うえ)に 本(ほん)[が] あります|Hay un libro encima del escritorio.|が presenta lo que hay.
chair + bag|椅子(いす)[の] 横(よこ)に 鞄(かばん)が あります|Hay un bolso al lado de la silla.|の une el objeto de referencia con la posición.

stamp + shop|切手(きって)を [五枚(ごまい)] 買(か)いました|Compré cinco sellos.|Usa 枚 para contar objetos planos.
book + desk|机(つくえ)の 上(うえ)に 本(ほん)が [二冊(にさつ)]あります|Hay dos libros sobre la mesa.|冊 cuenta libros y cuadernos.
clock + study|毎日(まいにち) [二時間(にじかん)] 勉強(べんきょう)します|Estudio dos horas cada día.|時間 expresa duración, no la hora del reloj.
park + car|公園(こうえん)に 車(くるま)が [二台(にだい)]あります|Hay dos coches en el parque.|台 cuenta vehículos y máquinas.
swim + diary|一週間(いっしゅうかん)[に] 三回(さんかい) 泳(およ)ぎます|Nado tres veces por semana.|に va detrás del período de referencia.

plane + train|飛行機(ひこうき)は 電車(でんしゃ)[より] 速(はや)いです|El avión es más rápido que el tren.|より marca el punto de comparación.
snow + cold|昨日(きのう)は とても 寒(さむ)[かった]です|Ayer hizo mucho frío.|Sustituye い por かった en pasado.
apple + heart|妹(いもうと)は 果物(くだもの)で りんごが [一番(いちばん)]好(す)きです|De las frutas, la que más le gusta a mi hermana pequeña es la manzana.|一番 expresa el grado máximo.
bus + yen|バスの [ほうが] 安(やす)いです|El autobús es el más barato de los dos.|のほうが indica la alternativa elegida.
board + ok|昨日(きのう)の 試験(しけん)は 簡単(かんたん)[でした]|El examen de ayer fue fácil.|簡単 es un adjetivo en な y forma el pasado cortés con でした.

camera + heart|私(わたし)は カメラが [欲(ほ)しい]です|Quiero una cámara.|Para un objeto deseado se usa が y 欲しい.
tea + water|今(いま) お茶(ちゃ)を 飲(の)み[たい]です|Ahora quiero beber té.|Quita ます de 飲みます y añade たい.
library + book|図書館(としょかん)へ 本(ほん)を 借(か)り[に]行(い)きます|Voy a la biblioteca a pedir prestado un libro.|La finalidad se indica con la base del verbo y に.
park + camera|公園(こうえん)へ 写真(しゃしん)を 撮(と)り[に]行(い)きます|Voy al parque a sacar fotos.|撮ります pierde ます ante に行きます.
sushi + no|今日(きょう)は 寿司(すし)を 食(た)べ[たくない]です|Hoy no quiero comer sushi.|たい se niega como un adjetivo en い.

window + hand|窓(まど)を [閉(し)めて] ください|Cierra la ventana, por favor.|閉める cambia る por て antes de ください.
chair + me|ここに [座(すわ)って] ください|Siéntate aquí, por favor.|座る es del grupo uno y termina en って en la forma て.
bag + help|その 荷物(にもつ)を 持(も)ち[ましょう]か|¿Te ayudo a llevar ese equipaje?|ましょうか ofrece ayuda.
water + wash|今(いま) 野菜(やさい)を 洗(あら)って[います]|Estoy lavando verduras ahora.|ている muestra una acción en curso.
lamp + no|電気(でんき)を [消(け)して] ください|Apaga la luz, por favor.|消す termina en す, que pasa a して.

pen + ask|この ペンを 使(つか)って[もいいですか]|¿Puedo usar este bolígrafo?|て seguido de もいいですか pide permiso.
library + no|図書館(としょかん)では パンを 食(た)べて[はいけません]|No se permite comer pan en la biblioteca.|てはいけません prohíbe una acción.
home + jp|私(わたし)は 東京(とうきょう)に 住(す)んで[います]|Vivo en Tokio.|住んでいます describe dónde vives.
camera + museum|美術館(びじゅつかん)で 写真(しゃしん)を 撮(と)って[はいけません]|Está prohibido sacar fotos en el museo.|Después de 撮って se añade はいけません.
ask + teacher|先生(せんせい)に 質問(しつもん)して[も] いいですか|¿Puedo hacer una pregunta al profesor?|En la construcción de permiso no olvides も.

wash > meal|手(て)を 洗(あら)って[から] ご飯(はん)を食(た)べます|Como después de lavarme las manos.|てから fija el orden de las acciones.
home + big|私(わたし)の 部屋(へや)は 広(ひろ)[くて]明(あか)るいです|Mi habitación es amplia y luminosa.|Para enlazar dos adjetivos cambia la い de 広い por くて.
shop + yen|この 店(みせ)は 便利(べんり)[で]安(やす)いです|Esta tienda es práctica y barata.|Los adjetivos en な se enlazan mediante で.
station > bus|駅(えき)で 電車(でんしゃ)を [降(お)りて]バスに乗(の)ります|Bajo del tren en la estación y cojo el autobús.|降りる pasa a 降りて para encadenar la acción siguiente.
shower > sleep|シャワーを [浴(あ)びて]から 寝(ね)ます|Me acuesto después de ducharme.|浴びる cambia る por て antes de から.

book + school|明日(あした) 本(ほん)を 返(かえ)さ[なければなりません]|Mañana tengo que devolver el libro.|Quita ない de 返さない y añade なければなりません.
car + no|学校(がっこう)の前(まえ)に 車(くるま)を 止(と)め[ないでください]|No aparques delante de la escuela, por favor.|La forma ない seguida de でください da una instrucción negativa.
yen + ok|今日(きょう)は お金(かね)を 払(はら)わ[なくてもいいです]|Hoy no hace falta pagar.|Cambia ない por なくてもいいです para quitar la obligación.
home + no|この 部屋(へや)に 入(はい)ら[ないでください]|No entres en esta habitación, por favor.|La forma negativa de 入る es 入らない.
clock + sun|明日(あした)は 五時(ごじ)に 起(お)き[なければなりません]|Mañana tengo que levantarme a las cinco.|起きない pierde ない al expresar obligación.

piano + music|ピアノを [弾(ひ)く]ことが できます|Sé tocar el piano.|Delante de ことができます va el verbo en forma de diccionario.
car + no|車(くるま)を 運転(うんてん)することが [できません]|No sé conducir.|Niega できます para expresar falta de capacidad.
book + study|私(わたし)の 趣味(しゅみ)は 本(ほん)を読(よ)む[こと]です|Mi afición es leer libros.|こと convierte la acción en un nombre.
meal > pill|食事(しょくじ)の [前(まえ)に] 薬(くすり)を飲(の)みます|Tomo la medicina antes de comer.|Con un sustantivo se usa の前に.
sleep + diary|毎晩(まいばん) 寝(ね)る[前(まえ)に] 日記(にっき)を書(か)きます|Cada noche escribo mi diario antes de dormir.|Antes de 前に se usa la forma de diccionario.

fuji + walk|富士山(ふじさん)に [登(のぼ)った]ことが あります|He subido al monte Fuji.|Para una experiencia se usa la forma た. 登る pasa a 登った.
sushi + no|寿司(すし)を 食(た)べたことが [ありません]|Nunca he comido sushi.|La negación recae sobre あります.
park + tennis|日曜日(にちようび)は テニスをし[たり] 散歩(さんぽ)したりします|Los domingos hago cosas como jugar al tenis y pasear.|La forma たり enumera actividades de ejemplo.
moon + cold|夜(よる)は 寒(さむ)[く] なりました|Por la noche empezó a hacer frío.|Cambia い por く antes de なる.
town + bus|この 町(まち)は 便利(べんり)[に]なりました|Esta ciudad se ha vuelto más práctica.|Los adjetivos en な se unen a なる mediante に.

friend + school|今日(きょう)は 学校(がっこう)へ [行(い)かない]|Hoy no voy a clase.|En estilo informal usa 行かない en lugar de 行きません.
book + diary|昨日(きのう) この本(ほん)を [読(よ)んだ]|Ayer leí este libro.|読む pasa a 読んだ en pasado informal.
friends + tennis|明日(あした) テニスを [する]|Mañana juego al tenis.|En estilo informal します se convierte en する.
home + no|昨日(きのう)は 暇(ひま)じゃ [なかった]|Ayer no estaba libre.|El pasado negativo informal de 暇だ es 暇じゃなかった.
tea + ok|もう お茶(ちゃ)を [飲(の)んだ]|Ya me he tomado el té.|飲む termina en む y su pasado informal termina en んだ.

snow + cloud|明日(あした)は 雪(ゆき)が降(ふ)る[と] 思(おも)います|Creo que mañana nevará.|と enlaza la opinión en forma llana con 思います.
book + thought|この 本(ほん)は 面白(おもしろ)い[と思(おも)います]|Creo que este libro es interesante.|Después del adjetivo en い se añade と思います.
teacher + talk|先生(せんせい)は 「おやすみ」[と] 言(い)いました|El profesor dijo «buenas noches» al despedirse.|Una cita se marca con と antes de 言いました.
rain + no|明日(あした)は 雨(あめ)が 降(ふ)らない[でしょう]|Probablemente mañana no llueva.|でしょう expresa una previsión con la forma llana negativa.
town + thought|この 町(まち)は 静(しず)か[だ]と思(おも)います|Creo que esta ciudad es tranquila.|静か es un adjetivo en な y en la afirmativa llana lleva だ.

girl + camera|これは 妹(いもうと)が[撮(と)った] 写真(しゃしん)です|Esta es la foto que hizo mi hermana pequeña.|El verbo en pasado llano va justo antes del nombre que describe.
cake + friends|友達(ともだち)[が] 作(つく)ったケーキを 食(た)べました|Comí el pastel que hizo mi amigo.|El sujeto de la frase que modifica ケーキ se marca con が.
dad + specs|眼鏡(めがね)を かけて[いる] 人(ひと)は父(ちち)です|La persona que lleva gafas es mi padre.|Utiliza いる y no います antes de 人.
book + desk|昨日(きのう) [買(か)った]本(ほん)は 机(つくえ)の上(うえ)です|El libro que compré ayer está sobre el escritorio.|買う pasa a 買った delante de 本.
shirt + boy|赤(あか)いシャツを [着(き)ている]人(ひと)は 弟(おとうと)です|La persona con camisa roja es mi hermano pequeño.|着ている describe lo que lleva puesto.

boy + park|子供(こども)の [とき] 公園(こうえん)で遊(あそ)びました|Cuando era pequeño jugaba en el parque.|Une el nombre y とき mediante の.
bridge > bank|橋(はし)を 渡(わた)る[と] 銀行(ぎんこう)があります|Al cruzar el puente hay un banco.|と enlaza una indicación con lo que encuentras después.
turn > school|右(みぎ)に [曲(ま)がる]と 学校(がっこう)があります|Al girar a la derecha hay una escuela.|La forma de diccionario precede a と al dar direcciones.
music + book|暇(ひま)[な] とき 本(ほん)を読(よ)みます|Cuando tengo tiempo libre leo.|El adjetivo 暇 necesita な antes de とき.
push > lamp|赤(あか)いボタンを 押(お)す[と] 電気(でんき)がつきます|Al pulsar el botón rojo se enciende la luz.|と marca un resultado automático.

mom + cake|母(はは)が ケーキを 作(つく)って[くれました]|Mi madre me hizo un pastel.|El sujeto hizo algo por ti. Usa てくれました.
friend + map|私(わたし)は 友達(ともだち)に 地図(ちず)を描(か)いて[もらいました]|Un amigo me dibujó un mapa.|Eres quien recibe el favor. La persona que ayuda se marca con に.
girl + book|妹(いもうと)に 本(ほん)を 読(よ)んで[あげました]|Le leí un libro a mi hermana pequeña.|El favor va de ti a otra persona.
teacher + mail|先生(せんせい)が 作文(さくぶん)を 直(なお)して[くれました]|El profesor me corrigió la redacción.|先生 es quien te ayuda y lleva が.
bag + boy|兄(あに)[に] 荷物(にもつ)を 運(はこ)んでもらいました|Mi hermano mayor me llevó el equipaje.|Con てもらう, に señala a la persona que te hace el favor.

rain + tennis|雨(あめ)が [降(ふ)ったら] テニスをしません|Si llueve, no jugaré al tenis.|降る pasa a 降った y después se añade ら.
yen + no|安(やす)[くても] この時計(とけい)は 買(か)いません|Aunque sea barato, no compraré este reloj.|Cambia la い de 安い por くても.
home + phone|家(いえ)に [帰(かえ)ったら] 電話(でんわ)します|Cuando vuelva a casa, llamaré.|帰ったら presenta la condición previa para llamar.
snow + school|雪(ゆき)が [降(ふ)っても] 学校(がっこう)へ行(い)きます|Aunque nieve, iré a la escuela.|La forma て seguida de も expresa una concesión.
clock + film|時間(じかん)が [あったら] 映画(えいが)を見(み)ます|Si tengo tiempo veré una película.|El pasado de ある es あった. Añade ら para formar la condición.
`.trim().split('\n\n').map((block,i)=>{
 const unit=i+1
 const rows=block.split('\n').map((line,j)=>{
  const [pic,text,es,tip]=line.split('|'),pieces=text.split(' '),jp=pieces.join('')+'。'
  return {unit,pic,jp,pieces,tip,es,id:unit+'-extra'+(20+j)}
 })
 const sets={read:[],order:[],gap:[],translation:[]}
 for(const [j,e] of rows.entries()){
  const options=[e.es,rows[(j+1)%5].es,rows[(j+3)%5].es]
  const read={unit,m:'read',key:'read'+unit+'-'+(20+j),source:e.id,passage:e.jp,q:'¿Cuál es el significado de esta frase?',options,
   answer:[e.es],detail:plain(e.jp)+' · '+e.es,tip:e.tip}
  for(const c of [read,phraseCard(e,'order'),phraseCard(e,'gap'),phraseCard(e,'translation',true),phraseCard(e,'translation')]){
   c.pic=e.pic
   c.bonus=e.jp
   c.audio=plain(e.jp)
   if(c.m!=='translation'||c.rev)sets[c.m].push(c)
   pool[c.m].push(c)
   byID.set(c.key,c)
  }
 }
 return sets
})
const challengeTypes=[
 ['read','Entiende la escena','Lee y elige qué significa.','openBook'],
 ['order','Reconstruye','Ordena las piezas de la frase.','pencil'],
 ['gap','Completa','Escribe solo la parte que falta.','pen'],
 ['translation','Sin pistas','Traduce del español al japonés.','diary']
]
function extraRounds(unit){
 const sets=challengesByUnit[unit-1]
 const count=Object.values(sets).flat().filter(c=>P.extra[c.key]).length
 return '<details class="card practiceExtra" open><summary><strong>Más ejercicios del tema '+num(unit)+'</strong><small>'+count+' / 20 aciertos</small></summary>'+
 '<p>Cinco escenas nuevas en cuatro rondas. Cada acierto distinto cuenta una vez. Son opcionales y conservas tus estrellas.</p><div class="extraRounds">'+
 challengeTypes.map(([m,title,copy,pic])=>{
  const n=sets[m].filter(c=>P.extra[c.key]).length
  return '<button class="card shortcut" data-roundtype="'+m+'" data-lesson="'+unit+'">'+zeroPic({pic},unit)+'<span><strong>'+title+'</strong><small>'+copy+'</small><small>'+(n===5?'✓ Completado · Repetir':n+' / 5 aciertos')+'</small></span>'+icon('arrow')+'</button>'
 }).join('')+'</div></details>'
}
function playChallenge(unit,m){
 const items=challengesByUnit[unit-1][m]
 const deck=shuffle(items).sort((a,b)=>Number(!!P.extra[a.key])-Number(!!P.extra[b.key]))
 begin(deck,{m,items,extra:unit,rom:true,manual:true})
}
