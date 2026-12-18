// Cada bloque incluye una meta, una frase por partes, tres pasos, una pregunta y las dos traducciones de los interlocutores.
// En la pregunta, la primera opción es la clave. La interfaz baraja las tres.
const guides = `
Di quién eres y pregunta a otra persona a qué se dedica.
私(わたし)は/yo, como tema|学生(がくせい)/estudiante|です/soy · cortés|Soy estudiante.
Elige de quién hablas|Escribe 私(わたし) y añade は. Aquí se lee «wa». Imagina que dices *«en cuanto a mí…»*. Si ya está claro de quién hablas, puedes empezar directamente en 学生(がくせい).
Completa la presentación|Pon la profesión o el nombre y termina con です. Para negar, sustituye ese final por じゃありません. Así, 学生(がくせい)じゃありません significa *«no soy estudiante»*.
Convierte la frase en pregunta|Añade か al final, sin cambiar el orden. 学生(がくせい)ですか significa «¿Eres estudiante?». Puedes responder *はい、そうです* («sí, así es»).
Ana es estudiante. Quieres decir «yo también». ¿Qué falta en 私(わたし)＿学生(がくせい)です?|も|は|か|も significa «también» y ocupa el lugar de は. La frase queda 私(わたし)も学生(がくせい)です。
¿Eres médico?|¿Cómo te llamas?

Señala un objeto y explica a quién pertenece.
これは/esto|兄(あに)の/de mi hermano mayor|時計(とけい)です/es un reloj|Este es el reloj de mi hermano mayor.
Mira la distancia|Si tienes el objeto en la mano, usa *これ*. Para algo junto a tu interlocutor elige それ. Si está lejos de los dos, usa あれ.
Decide si vas a nombrar el objeto|«Esto» se dice これ, pero «este reloj» es この時計(とけい). La serie *この・その・あの* va siempre seguida de un sustantivo.
Pon al dueño primero|En 兄(あに)の時計(とけい) el orden es *dueño + の + objeto*. Si ya estáis hablando del reloj, basta con 兄(あに)のです («es de mi hermano»).
Tienes un libro en la mano. Completa «este libro» en ＿本(ほん).|この|これ|その|Como 本(ほん) aparece justo detrás, necesitas この. Si lo sustituyes todo por «esto», usa これ.
¿Qué es esto?|¿De quién es ese paraguas?

Pide indicaciones en una tienda y averigua el precio.
この/este|鞄(かばん)は/bolso|いくらですか/cuánto cuesta|¿Cuánto cuesta este bolso?
Sitúate en el espacio|ここ señala *aquí*, そこ indica *ahí* y あそこ indica *allí*. Piensa en lugares, por ejemplo una planta de un edificio.
Pregunta por un lugar|Para encontrar el baño di お手洗(てあら)いはどこですか. Sustituye どこ por *どちら* para preguntar con más cortesía.
Cambia de lugar a precio|Si ya tienes el producto delante, cambia どこ por いくら. En la respuesta pon *la cantidad antes de 円(えん)*. 千円(せんえん)です significa «son mil yenes».
Buscas la caja para pagar. ¿Qué completa レジは＿ですか?|どこ|いくら|だれ|Buscas un lugar, así que preguntas con どこ. いくら pregunta por un precio y だれ por una persona.
¿Dónde está el aula?|¿Cuánto cuesta eso?

Di a qué hora haces algo y cuenta qué hiciste ayer.
昨日(きのう)/ayer|七時(しちじ)に/a las siete|起(お)きました/me levanté|Ayer me levanté a las siete.
Distingue un día de una hora|Empieza con 昨日(きのう) («ayer»). Añade に tras *la hora exacta*, por ejemplo 七時(しちじ)に. El orden te lleva de lo general a lo concreto.
Marca un intervalo|九時(くじ)から五時(ごじ)まで va de nueve a cinco. Puedes usar solo el comienzo con *から* o solo el límite con *まで*.
Escoge el final|起(お)きます es «me levanto» y 起(お)きません es «no me levanto». Para hablar de ayer cambia a *起(お)きました* o, en negativo, *起(お)きませんでした*.
¿Cómo terminas «ayer no trabajé»? 昨日(きのう)、働(はたら)き＿。|ませんでした|ません|ました|昨日(きのう) sitúa la acción en el pasado. ました la afirma y ませんでした la niega.
¿Estudiaste ayer?|¿A qué hora te acuestas?

Cuenta adónde vas, cómo te desplazas y con quién.
友達(ともだち)と/con un amigo|バスで/en autobús|駅(えき)へ行(い)きます/voy a la estación|Voy a la estación en autobús con un amigo.
Traza la ruta|Empieza por el destino y un verbo de movimiento. 駅(えき)へ行(い)きます es «voy a la estación». Aquí *へ se pronuncia «e»*.
Añade el transporte|Pon で tras el vehículo. 電車(でんしゃ)で es «en tren». Si vas andando, usa *歩(ある)いて* directamente delante de 行(い)きます.
Añade la compañía|Con una persona coloca と después del nombre. Para decir que vas *sin compañía*, cambia 友達(ともだち)と por 一人(ひとり)で.
Vas a Kioto en tren. ¿Qué falta en 電車(でんしゃ)＿京都(きょうと)へ行(い)きます?|で|と|へ|電車(でんしゃ) es el medio de transporte, así que lleva で. El destino ya está señalado con へ.
¿Cómo vuelves?|¿Cuándo irás a Japón?

Invita a alguien a hacer algo en un lugar concreto.
公園(こうえん)で/en el parque|お弁当(べんとう)を/la comida para llevar|食(た)べませんか/¿comemos?|¿Comemos el almuerzo en el parque?
Localiza la acción|Elige el lugar donde *ocurre* la actividad. 公園(こうえん)で食(た)べます significa «como en el parque». 公園(こうえん)へ行(い)きます significa «voy al parque».
Señala el objeto|Pregunta «¿qué como?». Esa palabra va delante de を, que se pronuncia *«o»*. Puedes cambiar お弁当(べんとう) por パン («pan»).
Haz la invitación|Cambia ます por *ませんか* para preguntar si a la otra persona le apetece. Si acepta, podéis concretar el plan con 食(た)べましょう («vamos a comer»).
¿Cómo invitas a ver una película dejando que la otra persona decida? 映画(えいが)を見(み)＿。|ませんか|ました|ます|見(み)ませんか invita a hacer un plan. 見(み)ました cuenta algo que ya ocurrió.
¿Vemos una película juntos?|¿Dónde comes al mediodía?

Cuenta el mismo regalo desde el punto de vista de quien lo da o de quien lo recibe.
母(はは)に/de mi madre|本(ほん)を/un libro|もらいました/recibí|Mi madre me regaló un libro.
Sigue la dirección del regalo|Si el objeto sale de tus manos, usa *あげます*. 母(はは)に本(ほん)をあげました significa «le di un libro a mi madre».
Invierte la escena|Si el libro llega a ti, usa *もらいます*. Con este verbo 母(はは)に indica de quién recibes el libro. También puedes decir 母(はは)から.
Explica cómo lo haces|Para indicar una herramienta o idioma, usa で. ペンで書(か)きます es «escribo con bolígrafo» y 日本語(にほんご)で書(か)きます es «escribo en japonés».
Has recibido flores de Ana. Completa アナさんに花(はな)を＿。|もらいました|あげました|書(か)きました|El regalo llega a ti, así que usas もらいました. Con あげました serías tú quien le regaló flores a Ana.
¿Ya has escrito la carta?|¿A quién le diste el libro?

Describe algo y elige cuándo necesitas な delante del nombre.
ここは/este lugar|静(しず)かな/tranquilo|町(まち)です/es un pueblo|Este es un pueblo tranquilo.
Identifica los dos grupos|Con un adjetivo en *い* puedes decir 大(おお)きい町(まち) («pueblo grande»). Con uno del grupo *な* necesitas el enlace, como en 静(しず)かな町(まち).
Cambia de posición|Si la cualidad cierra la frase, quita な. Compara 静(しず)かな町(まち)です («es un pueblo tranquilo») con 町(まち)は静(しず)かです («el pueblo es tranquilo»).
Construye la negación|En el primer grupo cambia い por *くない*, como en 高(たか)くないです. En el segundo añade *じゃありません*, como en 静(しず)かじゃありません. La excepción いい pasa a よくない.
Quieres decir «una habitación bonita». ¿Qué va antes de 部屋(へや)?|きれいな|きれい|きれいく|きれい pertenece al grupo な. Al ir delante de 部屋(へや), se convierte en きれいな.
¿Cómo es Kioto?|¿Cómo es esa habitación?

Habla de gustos y explica el motivo de una decisión.
音楽(おんがく)が/la música|好(す)きですから/como me gusta|毎日(まいにち)聞(き)きます/la escucho cada día|Como me gusta la música, la escucho todos los días.
Señala qué te gusta|Con 好(す)き la cosa que te gusta lleva *が*. Para indicar a quién le gusta, añade 私(わたし)は al principio. Puedes omitirlo si ya se entiende.
Di cuánto entiendes|日本語(にほんご)が少(すこ)し分(わ)かります significa «entiendo un poco de japonés». Si entiendes poco, prueba con *あまり + negativo*, como あまり分(わ)かりません.
Pon el motivo primero|Une *motivo + から + decisión*. Si te preguntan どうして («¿por qué?»), puedes responder solo con el motivo, como 好(す)きですから («porque me gusta»).
Quieres decir que te gusta el cine. Completa 映画(えいが)＿好(す)きです。|が|を|で|好(す)き indica un gusto. En cambio, para la acción de ver una película dirías 映画(えいが)を見(み)ます.
¿Entiendes inglés?|¿Por qué no vas?

Explica qué hay en un lugar y dónde está lo que buscas.
椅子(いす)の下(した)に/bajo la silla|猫(ねこ)が/un gato|います/hay|Hay un gato debajo de la silla.
Observa lo que hay|Con personas y animales usa *います*. Con objetos y plantas usa *あります*. Cambia el gato por una llave y obtienes 鍵(かぎ)があります.
Construye el lugar|Parte de la referencia, 椅子(いす) («silla»). Añade の y la posición, como 下(した) («debajo»), 上(うえ) («encima») o 横(よこ) («al lado»). Termina con *に*.
Cambia el foco|Para anunciar algo nuevo, usa *lugar に + cosa が*. Si ya conoces al gato, empieza por él. 猫(ねこ)は椅子(いす)の下(した)にいます significa «el gato está debajo de la silla».
Hay un árbol en el parque. Completa 公園(こうえん)に木(き)が＿。|あります|います|します|En este patrón las plantas se presentan con あります. Para un perro elegirías います.
¿Dónde está el gato?|¿Qué animal hay en el jardín?

Cuenta cosas y di con qué frecuencia haces algo.
一週間(いっしゅうかん)に/por semana|二回(にかい)/dos veces|泳(およ)ぎます/nado|Nado dos veces a la semana.
Elige el contador|Usa 枚(まい) para objetos planos, 台(だい) para máquinas y 冊(さつ) para libros. Con personas recuerda las formas especiales *一人(ひとり)* y *二人(ふたり)*.
Coloca la cantidad|En 本(ほん)を二冊(にさつ)買(か)いました («compré dos libros»), el objeto conserva を. El bloque *número + contador* se coloca justo antes del verbo.
Separa duración y frecuencia|二時間(にじかん)泳(およ)ぎます expresa cuánto dura la actividad. Para decir cuántas veces se repite, usa *periodo + に + número de veces*.
Compraste tres postales. ¿Qué completa はがきを三(さん)＿買(か)いました?|枚(まい)|台(だい)|人(にん)|Las postales son planas y se cuentan con 枚(まい). 三枚(さんまい) significa «tres unidades planas».
¿Cuántos hermanos tienes?|¿Cuántas manzanas compraste?

Compara dos opciones, expresa una preferencia y elige una favorita.
電車(でんしゃ)は/el tren|バスより/que el autobús|速(はや)いです/es más rápido|El tren es más rápido que el autobús.
Fija la referencia|En *A は B より + cualidad*, B es el punto de comparación. Si intercambias 電車(でんしゃ) y バス, pasas a decir que el autobús es más rápido.
Elige entre dos|Para responder a どちら («¿cuál de los dos?»), pon tu elección delante de *のほうが*. 電車(でんしゃ)のほうが速(はや)いです significa «el tren es más rápido».
Destaca una entre varias|Usa *いちばん* antes de la cualidad. 季節(きせつ)で春(はる)がいちばん好(す)きです significa «de las estaciones, la que más me gusta es la primavera».
En 日本語(にほんご)は英語(えいご)より難(むずか)しいです, ¿qué idioma resulta más difícil?|El japonés|El inglés|Son iguales|英語(えいご) lleva より y sirve de referencia. La cualidad 難(むずか)しい se atribuye al japonés en mayor grado.
¿Qué estación te gusta?|¿Qué tal fue el examen de ayer?

Distingue querer algo, querer hacer algo e ir a hacerlo.
海(うみ)へ/al mar|泳(およ)ぎに/para nadar|行(い)きたいです/quiero ir|Quiero ir al mar a nadar.
Si quieres una cosa|Nombra lo que deseas y añade *が欲(ほ)しいです*. 自転車(じてんしゃ)が欲(ほ)しいです significa «quiero una bicicleta».
Si quieres una acción|Quita ます y añade *たいです*. De 泳(およ)ぎます sale 泳(およ)ぎたいです («quiero nadar»). Puedes aplicar el mismo cambio a 行(い)きます para decir «quiero ir».
Si viajas con un propósito|Quita ます de la actividad y añade *に行(い)きます*. En 泳(およ)ぎに行(い)きます, に introduce el motivo del viaje. El destino puede ir delante con へ.
Vas a ver una película. Completa 映画(えいが)を＿行(い)きます。|見(み)に|見(み)たい|見(み)ます|Parte de 見(み)ます, quita ます y añade に. La forma 見(み)たい expresa el deseo de verla.
¿Qué quieres comer?|¿Qué quieres?

Pide un favor, describe una acción en curso y ofrece ayuda.
窓(まど)を/la ventana|開(あ)けて/abrir · forma て|ください/por favor|Abre la ventana, por favor.
Forma el enlace|En el grupo II quita る y añade て. Así, 開(あ)ける pasa a *開(あ)けて*. En el grupo I mira la última sílaba. Por ejemplo, 読(よ)む pasa a 読(よ)んで.
Decide qué quieres comunicar|Añade *ください* para pedir algo. Si añades *います* describes lo que está ocurriendo. 窓(まど)を開(あ)けています puede significar «estoy abriendo la ventana».
Ofrece tu ayuda|Para ofrecerte, parte de ます y cámbialo por *ましょうか*. 窓(まど)を開(あ)けましょうか significa «¿te abro la ventana?».
Estás leyendo ahora mismo. ¿Qué falta en 今(いま)、本(ほん)を＿います?|読(よ)んで|読(よ)み|読(よ)って|読(よ)む termina en む, que pasa a んで en la forma て. Con います queda 読(よ)んでいます.
¿Qué estás haciendo ahora?|¿Cierro la ventana?

Pregunta qué está permitido y entiende una prohibición.
ここで/aquí|写真(しゃしん)を撮(と)って/hacer fotos|もいいですか/¿se permite?|¿Puedo hacer fotos aquí?
Prepara una sola forma|Conjuga la acción en て. 撮(と)る pasa a 撮(と)って. La forma que termina en *で* funciona igual, como 泳(およ)いで de 泳(およ)ぐ.
Pide permiso o marca un límite|Después de て añade *もいいですか* para pedir permiso. Con *はいけません* lo prohíbes. 撮(と)ってはいけません significa «está prohibido hacer fotos».
Reconoce un estado|住(す)んでいます expresa que vives en un lugar. 結婚(けっこん)しています indica que estás casado. Aquí *ています* describe una situación que continúa.
Un cartel dice ここで泳(およ)いではいけません。 ¿Qué indica?|Está prohibido nadar|Puedes nadar|Alguien está nadando|泳(およ)いで enlaza con はいけません. La terminación completa expresa una prohibición.
¿Dónde vives?|¿Conoces a Tanaka?

Cuenta una secuencia y enlaza dos cualidades sin repetir el final.
手(て)を洗(あら)って/lavarme las manos|から/después de|食(た)べます/como|Como después de lavarme las manos.
Ordena las acciones|Pon los primeros verbos en *forma て* y conjuga el último. 起(お)きて、顔(かお)を洗(あら)いました significa «me levanté y me lavé la cara».
Destaca qué va antes|Añade *から* a la forma て cuando quieras dejar claro que la segunda acción empieza después de terminar la primera. En la frase de arriba, primero te lavas las manos.
Une cualidades|Con adjetivos en い sustituye la última い por *くて*. Con los de tipo な y los nombres usa *で*. Así puedes decir 安(やす)くて便利(べんり)です («es barato y práctico»).
¿Cómo enlazas «grande y bonito»? ＿きれいです。|大(おお)きくて|大(おお)きいで|大(おお)きいな|大(おお)きい pertenece al grupo い. Cambia la última い por くて para enlazarlo con la siguiente cualidad.
¿Cómo se va desde la estación?|¿Qué haces antes de acostarte?

Distingue una petición negativa, una obligación y algo opcional.
明日(あした)は/mañana|来(こ)なくても/aunque no vengas|いいです/está bien|Mañana no hace falta que vengas.
Construye la forma negativa|En el grupo I cambia la última sílaba a la fila de あ y añade ない. 書(か)く pasa a 書(か)かない. En el II cambia る por *ない*. Los irregulares son しない y 来(こ)ない.
Pide que no hagan algo|Mantén ない y añade *でください*. 写真(しゃしん)を撮(と)らないでください significa «no hagas fotos, por favor».
Decide si es obligatorio|Quita ない. Con *なければなりません* expresas que tienes que hacerlo. Con *なくてもいいです* dejas que la otra persona decida. Compara 来(こ)なければなりません («tengo que venir») con el ejemplo de arriba.
¿Qué quiere decir 払(はら)わなくてもいいです?|No hace falta pagar|Hay que pagar|No pagues, por favor|なくてもいいです indica que es opcional. Para pedir que no se pague dirías 払(はら)わないでください.
¿Tengo que venir también mañana?|¿Hay que pagar?

Habla de lo que sabes hacer y convierte una actividad en una afición.
漢字(かんじ)を/kanji|読(よ)むこと/la acción de leer|ができます/sé hacerlo|Sé leer kanji.
Recupera el verbo del diccionario|En el grupo I cambia la sílaba anterior a ます de la fila de い a la de う. 読(よ)みます pasa a *読(よ)む*. En el II quita ます y añade る. Los irregulares son する y 来(く)る.
Convierte una acción en una idea|Añade *こと* al verbo de diccionario. 写真(しゃしん)を撮(と)ること es «hacer fotos». Después puedes añadir ができます para decir que sabes hacerlo.
Presenta una afición|Encaja esa misma acción entre *趣味(しゅみ)は* y *です*. 趣味(しゅみ)は写真(しゃしん)を撮(と)ることです significa «mi afición es hacer fotos».
¿Cómo dirías «sé nadar»? ＿ことができます。|泳(およ)ぐ|泳(およ)ぎます|泳(およ)いで|Delante de ことができます va el verbo en forma de diccionario. La cortesía ya está en できます.
¿Cuándo lees libros?|¿Sabes conducir?

Cuenta una experiencia, enumera actividades y explica qué ha cambiado.
富士山(ふじさん)に/al monte Fuji|登(のぼ)った/he subido|ことがあります/alguna vez|He subido al monte Fuji alguna vez.
Recuerda una experiencia|Cambia la forma て a た o la forma で a だ. Añade *ことがあります* para contar algo que has hecho alguna vez. Para una ocasión concreta como «ayer», usa el pasado normal.
Da ejemplos de tu día|Añade り a cada forma た y cierra con *します*. 読(よ)んだり、書(か)いたりします significa «hago cosas como leer y escribir». Puedes haber hecho otras cosas.
Describe un cambio|Con い usa *くなります*, como en 暖(あたた)かくなりました («ha empezado a hacer calor»). Con な o nombres usa *になります*, como 先生(せんせい)になりました («se hizo profesor»).
«He leído ese libro alguna vez». ¿Qué va en その本(ほん)を＿ことがあります?|読(よ)んだ|読(よ)む|読(よ)みます|La forma て de 読(よ)む es 読(よ)んで. Cambia で por だ antes de ことがあります.
¿Qué haces en tus días libres?|¿Has subido alguna vez al monte Fuji?

Pasa del japonés cortés a una conversación con amigos.
昨日(きのう)は/ayer|学校(がっこう)へ/a la escuela|行(い)かなかった/no fui|Ayer no fui a la escuela.
Conserva el tiempo y la negación|Para 行(い)きます usa *行(い)く*. Para 行(い)きません usa 行(い)かない. En pasado elige 行(い)った o 行(い)かなかった. Fíjate en las cuatro formas antes de cambiar de registro.
Comprueba qué cierra la frase|En una afirmación presente, los nombres y los adjetivos del grupo な suelen llevar *だ*. 学生(がくせい)です pasa a 学生(がくせい)だ. Un adjetivo en い se queda tal cual, como 高(たか)い.
Pregunta con la voz|Entre amigos puedes decir 明日(あした)行(い)く？ con entonación ascendente. Con un nombre, normalmente *omites だ* en esa pregunta, como 学生(がくせい)？.
Un amigo te pregunta si comiste ayer. Quieres decir «no comí».|食(た)べなかった|食(た)べない|食(た)べた|La forma negativa 食(た)べない cambia su final ない por なかった para expresar el pasado.
¿Ya has comido?|¿También vienes mañana?

Expresa lo que piensas y distingue tu opinión de una cita.
明日(あした)は/mañana|雨(あめ)だ/llueve|と思(おも)います/creo que|Creo que mañana lloverá.
Forma primero tu opinión|Piensa la frase en *forma simple*. Para decir «creo que irá» parte de 行(い)く y añade と思(おも)います. La cortesía va en el verbo final.
Fíjate en lo que precede a と|En presente afirmativo, un nombre o adjetivo な lleva *だ*. Por eso dices 雨(あめ)だと思(おも)います. Con un adjetivo en い usa 高(たか)いと思(おも)います.
Cita o confirma|Usa *と言(い)いました* después de las palabras de otra persona, como 「はい」と言(い)いました («dijo que sí»). Si buscas confirmación, prueba 明日(あした)は休(やす)みでしょう？ («mañana es festivo, ¿verdad?»).
«Creo que es práctico». Completa 便利(べんり)＿と思(おも)います。|だ|な|です|便利(べんり) es un adjetivo な. En la afirmación simple que precede a と toma だ.
¿Qué te parece este libro?|¿Crees que mañana hará sol?

Identifica a una persona o una cosa por lo que hace o hizo.
母(はは)が/mi madre|作(つく)った/preparó|料理(りょうり)/el plato|El plato que preparó mi madre.
Localiza el nombre central|En «el plato que preparó mi madre», lo importante es *el plato*. En japonés escribe ese nombre, 料理(りょうり), al final de todo el grupo.
Pon la descripción delante|«Mi madre preparó» se convierte en 母(はは)が作(つく)った. El sujeto interno lleva *が* y el verbo va en forma simple. Al unirlo con 料理(りょうり), el «que» español queda implícito.
Usa el bloque como una sola pieza|Para decir que comiste ese plato, añade *を食(た)べました* a todo el grupo. La partícula を marca el plato como objeto de la oración principal.
Forma «el libro que compré ayer».|昨日(きのう)買(か)った本(ほん)|本(ほん)を昨日(きのう)買(か)った|昨日(きのう)買(か)いました本(ほん)|El nombre 本(ほん) va después de 買(か)った. 本(ほん)を昨日(きのう)買(か)った sería una oración completa, «compré el libro ayer».
¿Cuál de esas personas es Tanaka?|¿Cuál de esas personas es tu hermano mayor?

Aclara cuándo ocurre algo y da indicaciones para llegar.
右(みぎ)に/a la derecha|曲(ま)がると/al girar|駅(えき)があります/hay una estación|Al girar a la derecha encontrarás una estación.
Sitúa una acción en el tiempo|Antes de とき usa *forma de diccionario* si la acción aún está por completarse y *forma た* si ya ocurrió. Compara 出(で)かけるとき («al ir a salir») y 出(で)かけたとき («cuando salí»).
Elige el enlace|Con un nombre usa の, como 子供(こども)のとき («de niño»). Con un adjetivo な escribe 暇(ひま)なとき («cuando estoy libre»). El de tipo い se une directamente, como *寒(さむ)いとき*.
Da una indicación|Añade *と* a una condición en forma simple para introducir un resultado previsible. En una ruta puedes explicar qué aparecerá tras girar o cruzar una calle.
«Cuando era estudiante» se dice 学生(がくせい)＿とき。|の|な|を|学生(がくせい) es un sustantivo. Se une con とき mediante の, igual que 子供(こども)のとき.
¿Dónde está la estación?|¿Cuándo escuchas música?

Explica quién hace un favor y quién se beneficia.
友達(ともだち)が/un amigo|手伝(てつだ)って/ayudar|くれました/me hizo el favor|Un amigo me ayudó.
Empieza por quien te ayuda|Usa *persona が + verbo en て + くれます*. El sujeto hace algo por ti o por alguien de tu entorno. En el ejemplo tu amigo es quien ayuda.
Cuenta el favor desde tu lado|Con *てもらいます* enfocas el beneficio que recibes. 私(わたし)は友達(ともだち)に手伝(てつだ)ってもらいました cuenta la misma escena. Ahora tu amigo lleva に.
Cambia quién se beneficia|Si tú ayudas a otra persona, usa *てあげます*. 妹(いもうと)に漢字(かんじ)を教(おし)えてあげました significa «le enseñé kanji a mi hermana pequeña». Al ofrecer ayuda directamente, suele sonar mejor ましょうか.
«Mi hermana me ha explicado esto». ¿Cómo termina 姉(あね)が説明(せつめい)して＿?|くれました|もらいました|あげました|El sujeto con が es tu hermana y tú recibes su ayuda. Con もらいました dirías 姉(あね)に説明(せつめい)してもらいました.
¿Qué hiciste por tu hermana pequeña?|¿Quién te enseñó japonés?

Explica qué harás si sucede algo y qué harás aunque suceda.
雨(あめ)が/la lluvia|降(ふ)っても/aunque caiga|行(い)きます/iré|Aunque llueva, iré.
Imagina una condición|Añade *ら a la forma た*. 降(ふ)る pasa a 降(ふ)った y después a 降(ふ)ったら. 雨(あめ)が降(ふ)ったら、行(い)きません significa «si llueve, no iré».
Espera a que algo termine|Cuando das por hecho que la acción sucederá, たら puede significar *«cuando»*. 着(つ)いたら電話(でんわ)します es «cuando llegue, llamaré». La llamada ocurre después de la llegada.
Mantén la decisión|Añade *も a la forma て* para expresar «aunque». En la frase de arriba vas a ir con lluvia o sin ella. En negativo, 降(ふ)らなくても significa «aunque no llueva».
Has decidido ir incluso si hace frío. Elige el inicio de la frase ＿、行(い)きます。|寒(さむ)くても|寒(さむ)かったら|寒(さむ)くて|寒(さむ)くても mantiene la decisión a pesar del frío. 寒(さむ)かったら significa «si hace frío» y plantea una condición.
¿Cuándo llamarás por teléfono?|¿Lo comprarás aunque sea caro?
`.trim().split('\n\n').map(block=>{
 const [goal,model,...lines]=block.split('\n')
 const questions=lines.pop().split('|')
 const [question,key,b,c,reason]=lines.pop().split('|')
 const parts=model.split('|'),translation=parts.pop()
 return {goal,translation,parts:parts.map(p=>p.split('/')),steps:lines.map(row=>row.split('|')),questions,question,key,options:[key,b,c],reason}
})
