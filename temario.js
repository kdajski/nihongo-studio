// Título | patrón | explicación | pista. Después, dos modelos y una respuesta en contexto.
const lessons=`
Presentarse|A は B です|は presenta el tema y se lee «wa». です cierra una afirmación cortés. Con じゃありません niegas una identidad y con か preguntas.|も sustituye a は cuando la misma información vale para alguien más.
私(わたし)[は]学生(がくせい)です。|Soy estudiante.
ルイスさん[も]先生(せんせい)です。|Luis también es profesor.
医者(いしゃ)ですか。|いいえ、医者(いしゃ)[じゃありません]。|No, no soy médico.
Objetos y posesión|これ・それ・あれ・の|これ se refiere a algo cerca de quien habla, それ cerca de quien escucha y あれ lejos de ambos. の une al dueño con su objeto.|この, その y あの necesitan un nombre detrás. これ funciona solo.
[この]本(ほん)は私(わたし)のです。|Este libro es mío.
それは先生(せんせい)[の]傘(かさ)です。|Ese es el paraguas del profesor.
これは何(なん)ですか。|[それ]は辞書(じしょ)です。|Eso es un diccionario.
Lugares y precios|ここ・そこ・あそこ|Para ubicar algo usa el lugar como predicado. どこ pregunta dónde y どちら es más cortés. いくら sirve para preguntar el precio.|Aquí se señala con ここ. Para señalar una cosa usa これ.
銀行(ぎんこう)は[あそこ]です。|El banco está allí.
この時計(とけい)は[いくら]ですか。|¿Cuánto cuesta este reloj?
教室(きょうしつ)はどこですか。|教室(きょうしつ)は[ここ]です。|El aula está aquí.
Horarios y rutinas|に・から・まで|Usa に con una hora concreta, から con el inicio y まで con el final. ます y ません son presente o futuro. ました y ませんでした son pasado.|Con きのう, きょう y あした normalmente se omite に.
毎朝(まいあさ)六時(ろくじ)[に]起(お)きます。|Me levanto a las seis cada mañana.
九時(くじ)から五時(ごじ)[まで]働(はたら)きます。|Trabajo de nueve a cinco.
昨日(きのう)勉強(べんきょう)しましたか。|いいえ、勉強(べんきょう)[しませんでした]。|No, no estudié.
Destinos y transporte|へ・で・と|へ marca el destino y se pronuncia «e». で indica el vehículo y と la compañía. Para ir a pie se dice 歩いて.|Con verbos de movimiento también se puede marcar el destino con に.
電車(でんしゃ)[で]学校(がっこう)へ行(い)きます。|Voy a la escuela en tren.
友達(ともだち)[と]京都(きょうと)へ行(い)きました。|Fui a Kioto con un amigo.
何(なん)で帰(かえ)りますか。|[歩(ある)いて]帰(かえ)ります。|Vuelvo a pie.
Acciones e invitaciones|を・で・ませんか|を marca el objeto directo y se lee «o». で señala dónde se realiza una actividad. Invita con ませんか y propón hacer algo juntos con ましょう.|Distingue el lugar de una acción con で del destino con へ.
図書館(としょかん)[で]本(ほん)を読(よ)みます。|Leo libros en la biblioteca.
朝(あさ)ごはん[を]食(た)べました。|Desayuné.
一緒(いっしょ)に映画(えいが)を見(み)ませんか。|いいですね。見(み)[ましょう]。|Me parece bien. Vamos a verla.
Dar y recibir|に・で・もう|Con あげます, に marca a quien recibe. Con もらいます, に o から marca de quién recibes. Usa で para indicar el instrumento o el idioma.|もう con pasado indica que ya ocurrió. Para «todavía no» puedes contestar まだです.
箸(はし)[で]魚(さかな)を食(た)べます。|Como pescado con palillos.
妹(いもうと)[に]花(はな)をあげました。|Le regalé flores a mi hermana pequeña.
もう手紙(てがみ)を書(か)きましたか。|いいえ、[まだ]です。|No, todavía no.
Describir cosas|い形容詞・な形容詞|Los adjetivos en い se unen directamente al sustantivo. Los de tipo な añaden な delante del nombre. Para negar, usa くない o じゃありません, respectivamente.|きれい termina en い al escribirlo en kana, pero pertenece al grupo な.
ここは静(しず)か[な]町(まち)です。|Este es un pueblo tranquilo.
この本(ほん)は[面白(おもしろ)くない]です。|Este libro no es interesante.
京都(きょうと)はどんな町(まち)ですか。|[きれいな]町(まち)です。|Es una ciudad bonita.
Gustos y motivos|が・から|Usa が con el objeto de 好き, 上手 o 分かります. Para justificar algo, presenta primero la razón seguida de から y después la consecuencia.|あまり y ぜんぜん suelen combinarse con el verbo en negativo en este nivel.
私(わたし)は音楽(おんがく)[が]好(す)きです。|Me gusta la música.
時間(じかん)がありません[から]、行(い)きません。|No voy porque no tengo tiempo.
英語(えいご)が分(わ)かりますか。|いいえ、あまり[分(わ)かりません]。|No, no entiendo mucho.
Existencia y posición|あります・います|Para personas y animales usa います. Para objetos y plantas, あります. El lugar lleva に y lo que aparece por primera vez se marca con が.|Para decir «debajo de la mesa» coloca el nombre antes de の下.
机(つくえ)の上(うえ)に鍵(かぎ)が[あります]。|Hay una llave encima del escritorio.
公園(こうえん)[に]犬(いぬ)がいます。|Hay un perro en el parque.
猫(ねこ)はどこですか。|椅子(いす)の下(した)に[います]。|Está debajo de la silla.
Contar y medir|助数詞・期間|El número con contador suele ir antes del verbo. Usa 人 para personas, 枚 para cosas planas, 台 para máquinas y 冊 para libros.|Una duración funciona sin に. Para frecuencia usa periodo + に + número de veces.
切手(きって)を[三枚(さんまい)]買(か)いました。|Compré tres sellos.
一週間(いっしゅうかん)[に]二回(にかい)泳(およ)ぎます。|Nado dos veces a la semana.
兄弟(きょうだい)が何人(なんにん)いますか。|[二人(ふたり)]います。|Tengo dos hermanos.
Comparar y elegir|より・のほうが・いちばん|A は B より marca que A supera a B en una propiedad. Para escoger entre dos opciones usa のほうが. En un conjunto, いちばん indica el grado máximo.|El pasado de おいしい es おいしかった. Para un adjetivo な usa でした.
今日(きょう)は昨日(きのう)[より]暑(あつ)いです。|Hoy hace más calor que ayer.
昨日(きのう)は[寒(さむ)かった]です。|Ayer hizo frío.
どの季節(きせつ)が好(す)きですか。|春(はる)が[いちばん]好(す)きです。|La primavera es la que más me gusta.
Deseos y finalidad|ほしい・たい・に行く|Para desear un objeto usa がほしい. Para querer hacer algo cambia ます por たい. Para expresar el propósito del viaje coloca la raíz de ます antes de に行きます.|たい se conjuga como un adjetivo en い. Su negativo es たくない.
新(あたら)しい車(くるま)が[欲(ほ)しい]です。|Quiero un coche nuevo.
海(うみ)へ泳(およ)ぎ[に]行(い)きます。|Voy al mar a nadar.
何(なに)を食(た)べたいですか。|寿司(すし)を[食(た)べたい]です。|Quiero comer sushi.
Peticiones y acciones|〜てください・〜ています|La forma て seguida de ください expresa una petición. Con います puede indicar una acción que está pasando ahora. ましょうか sirve para ofrecer ayuda.|En el grupo I, く suele pasar a いて. La excepción más útil es 行く → 行って.
窓(まど)を[開(あ)けて]ください。|Abre la ventana, por favor.
荷物(にもつ)を持(も)ち[ましょうか]。|¿Te llevo el equipaje?
今(いま)何(なに)をしていますか。|本(ほん)を[読(よ)んで]います。|Estoy leyendo un libro.
Permiso y prohibición|てもいい・てはいけない|Pregunta si algo está permitido con てもいいですか. Para prohibir usa てはいけません. Con algunos verbos, ています indica un estado que sigue vigente.|Para decir que no sabes algo se usa 知りません. Para «lo sé», 知っています.
ここで写真(しゃしん)を撮(と)って[もいい]ですか。|¿Puedo hacer fotos aquí?
ここで泳(およ)いで[はいけません]。|Está prohibido nadar aquí.
どこに住(す)んでいますか。|大阪(おおさか)に[住(す)んで]います。|Vivo en Osaka.
Encadenar acciones|〜て、〜てから|Une acciones en orden usando て. Con てから destacas que algo ocurre después de terminar lo anterior. Para unir cualidades usa くて o で.|El tiempo de la frase se reconoce en el último verbo.
朝(あさ)ごはんを食(た)べて[から]、出(で)かけます。|Salgo después de desayunar.
この店(みせ)は[安(やす)くて]便利(べんり)です。|Esta tienda es barata y práctica.
駅(えき)からどうやって行(い)きますか。|バスに[乗(の)って]、学校(がっこう)で降(お)ります。|Cojo el autobús y me bajo en la escuela.
Obligación y forma negativa|ないで・なければ・なくても|Usa ないでください para pedir que no se haga algo. Con なければなりません expresas obligación y con なくてもいいです quitas esa obligación.|En el grupo I cambia el final a la fila de あ y añade ない. Si acaba en う pasa a わない.
ここで写真(しゃしん)を[撮(と)らないで]ください。|No hagas fotos aquí, por favor.
薬(くすり)を飲(の)ま[なければ]なりません。|Tengo que tomar la medicina.
明日(あした)も来(こ)なければなりませんか。|いいえ、[来(こ)なくても]いいです。|No, no hace falta que vengas.
Capacidades y aficiones|辞書形・ことができる|La forma de diccionario seguida de こと convierte una acción en una idea. Añade ができます para expresar capacidad. Para hablar de una afición usa 趣味は〜ことです.|Incluso en pasado, el verbo anterior a 前に va en forma de diccionario.
漢字(かんじ)を読(よ)む[ことができます]。|Sé leer kanji.
趣味(しゅみ)は写真(しゃしん)を[撮(と)る]ことです。|Mi afición es hacer fotos.
いつ本(ほん)を読(よ)みますか。|寝(ね)る[前(まえ)に]読(よ)みます。|Leo antes de dormir.
Experiencias y cambios|たことがある・たり・なる|Usa la forma た más ことがあります para experiencias. Enumera ejemplos de actividades con たり〜たりします. Los cambios se expresan con くなります o になります.|La forma た se obtiene a partir de て cambiando て por た y で por だ.
京都(きょうと)へ[行(い)った]ことがあります。|He estado en Kioto.
だんだん[暖(あたた)かく]なりました。|Poco a poco ha ido haciendo más calor.
休(やす)みの日(ひ)は何(なに)をしますか。|本(ほん)を[読(よ)んだり]、泳(およ)いだりします。|Hago cosas como leer y nadar.
Registro informal|普通形・普通体|Entre personas de confianza puedes sustituir ます por la forma simple. Al preguntar, suele bastar con subir la entonación. En afirmaciones con nombres se usa だ.|Con adjetivos en い se omite です sin añadir だ. La forma informal de 高いです es 高い.
昨日(きのう)は学校(がっこう)へ[行(い)かなかった]。|Ayer no fui a la escuela.
明日(あした)は休(やす)み[だ]。|Mañana es día libre.
もう食(た)べた？|ううん、まだ[食(た)べてない]。|No, todavía no he comido.
Opiniones y citas|と思う・と言う・でしょう|Pon la opinión en forma simple antes de と思います. と también introduce lo que alguien dijo. Con でしょう puedes buscar confirmación.|Un nombre o un adjetivo な en presente afirmativo necesita だ antes de と思います.
明日(あした)は雨(あめ)[だ]と思(おも)います。|Creo que mañana lloverá.
先生(せんせい)は「おはよう」[と]言(い)いました。|El profesor dijo buenos días.
この本(ほん)はどうですか。|面白(おもしろ)い[と思(おも)います]。|Creo que es interesante.
Describir personas y cosas|普通形 ＋ nombre|Toda la frase que describe un nombre se coloca delante de él. Usa el verbo en forma simple y marca el sujeto interno con が. La partícula posterior depende del papel del nombre en la oración principal.|Para ropa usa 着る en el torso, はく en piernas y pies, かぶる en la cabeza y かける para gafas.
これは私(わたし)[が]作(つく)ったケーキです。|Este es el pastel que hice.
昨日(きのう)[買(か)った]本(ほん)を読(よ)みます。|Voy a leer el libro que compré ayer.
田中(たなか)さんはどの人(ひと)ですか。|眼鏡(めがね)を[かけている]人(ひと)です。|Es la persona que lleva gafas.
Cuándo y cómo llegar|とき・と|とき sitúa una acción en el tiempo. 辞書形 señala una acción todavía pendiente y た una ya realizada. と enlaza una condición con un resultado habitual o previsible.|Con と de resultado automático evita terminar con una petición. Con un nombre delante de とき necesitas の.
子供(こども)[の]とき、よく泳(およ)ぎました。|Cuando era pequeño nadaba a menudo.
ここを押(お)す[と]、ドアが開(あ)きます。|Al pulsar aquí se abre la puerta.
駅(えき)はどこですか。|右(みぎ)に[曲(ま)がる]と、左(ひだり)にあります。|Al girar a la derecha queda a la izquierda.
Favores y ayuda|てくれる・てもらう・てあげる|Con てくれます, quien hace algo por mí es el sujeto. Con てもらいます, el sujeto recibe el favor. Con てあげます, el sujeto hace algo por otra persona.|Compara 友達が教えてくれた y 友達に教えてもらった. El favor es el mismo, pero cambia el punto de vista.
姉(あね)が手伝(てつだ)って[くれました]。|Mi hermana mayor me ayudó.
私(わたし)は友達(ともだち)に写真(しゃしん)を撮(と)って[もらいました]。|Un amigo me hizo una foto.
妹(いもうと)に何(なに)をしましたか。|漢字(かんじ)を教(おし)えて[あげました]。|Le enseñé kanji.
Condiciones y concesiones|〜たら・〜ても|Añade ら a la forma た para expresar una condición o algo que sucederá cuando termine otra acción. La forma て más も indica que el resultado se mantiene a pesar de una circunstancia.|Para «si es barato» usa 安かったら. Para «aunque sea caro» usa 高くても. Con nombres, usa だったら y でも.
時間(じかん)が[あったら]、散歩(さんぽ)します。|Si tengo tiempo, daré un paseo.
雨(あめ)が[降(ふ)っても]、行(い)きます。|Aunque llueva, iré.
いつ電話(でんわ)しますか。|駅(えき)に[着(つ)いたら]、電話(でんわ)します。|Cuando llegue a la estación llamaré.
`.trim().split('\n').reduce((out,line,i)=>{
 if(i%4===0){
  const [title,pattern,explain,note]=line.split('|')
  out.push({unit:out.length+1,title,pattern,explain,note,examples:[]})
 }else{
  const args=line.split('|'),es=args.pop(),jp=args.pop()
  out.at(-1).examples.push({jp,es,ask:args[0]})
 }
 return out
},[])
