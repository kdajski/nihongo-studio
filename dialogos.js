// Cada intercambio alterna dos interlocutores. Las preguntas y sus pistas se muestran por separado.
const makeListening=()=>`
El primer día|初(はじ)めまして。私(わたし)はソラです。学生(がくせい)です。|初(はじ)めまして。マリアです。私(わたし)も学生(がくせい)です。|スペイン人(じん)ですか。|いいえ、メキシコ人(じん)です。
¿Qué tienen en común?|Estudian|Son de España|Trabajan juntos|私も学生です indica que María también estudia.
¿De dónde es María?|México|España|Japón|María rechaza スペイン人ですか con いいえ y responde メキシコ人です.

Objetos perdidos|この傘(かさ)は山田(やまだ)さんのですか。|いいえ、田中(たなか)さんのです。|じゃ、このかばんは？|あ、それは私(わたし)のです。
¿A quién pertenece el paraguas?|A Tanaka|A Yamada|A quien pregunta|La primera respuesta corrige al interlocutor con 田中さんのです.
¿Qué reconoce Yamada como suyo?|Un bolso|Un paraguas|Un reloj|La pregunta cambia a かばん. それは私のです confirma la posesión.

En los grandes almacenes|すみません、靴(くつ)の売(う)り場(ば)はどこですか。|三階(さんがい)です。|この靴(くつ)はいくらですか。|四千円(よんせんえん)です。
¿En qué planta venden zapatos?|Tercera|Cuarta|Primera|三階 se refiere a la planta. No lo confundas con el precio.
¿Cuánto cuestan los zapatos?|4.000 yenes|400 yenes|3.000 yenes|四千円 se compone de cuatro, mil y yenes.

El horario de la biblioteca|図書館(としょかん)は何時(なんじ)からですか。|九時(くじ)からです。|今日(きょう)も六時(ろくじ)までですか。|いいえ、今日(きょう)は五時(ごじ)までです。
¿A qué hora abre la biblioteca?|A las nueve|A las seis|A las cinco|九時から da la hora de apertura.
¿A qué hora cierra hoy?|A las cinco|A las seis|A las nueve|La última respuesta corrige la hora propuesta. 五時まで marca el cierre.

Rumbo a Kioto|明日(あした)、どこへ行(い)きますか。|京都(きょうと)へ行(い)きます。|バスで行(い)きますか。|いいえ、兄(あに)と電車(でんしゃ)で行(い)きます。
¿Cómo viajará a Kioto?|En tren|En autobús|En coche|バス aparece en la pregunta. La respuesta lo descarta y especifica 電車で.
¿Con quién viajará?|Con su hermano mayor|Con su padre|En solitario|兄と expresa la compañía del hermano mayor.

El plan del domingo|日曜日(にちようび)、一緒(いっしょ)に映画(えいが)を見(み)ませんか。|いいですね。どこで会(あ)いますか。|駅(えき)で会(あ)いましょう。|じゃ、二時(にじ)に会(あ)いましょう。
¿Qué propone la primera persona?|Ver una película|Jugar al tenis|Ir de compras|映画を見ませんか es una invitación a ver una película.
¿Dónde han quedado?|En la estación|En el cine|En un restaurante|駅で es el lugar de encuentro. 二時に indica la hora.

La carta|もう手紙(てがみ)を書(か)きましたか。|はい、母(はは)に書(か)きました。|何語(なにご)で書(か)きましたか。|スペイン語(ご)で書(か)きました。
¿A quién va dirigida la carta?|A su madre|A su hermana|A su profesora|母に identifica a la persona para quien se escribió la carta.
¿En qué idioma está escrita?|Español|Japonés|Inglés|スペイン語 seguido de で indica el idioma empleado.

Un piso nuevo|新(あたら)しい部屋(へや)はどうですか。|小(ちい)さいですが、明(あか)るいです。|静(しず)かですか。|いいえ、あまり静(しず)かじゃありません。
¿Qué cualidad positiva tiene el piso?|Es luminoso|Es grande|Es barato|Después de が aparece 明るい, luminoso.
¿Es tranquilo?|No mucho|Muchísimo|Solo por la noche|あまり acompaña a la negación 静かじゃありません.

Noche de concierto|音楽(おんがく)が好(す)きですか。|はい、ジャズが大好(だいす)きです。|今晩(こんばん)、コンサートに行(い)きませんか。|すみません、用事(ようじ)がありますから。
¿Qué música le encanta?|Jazz|Música clásica|Rock|ジャズ aparece antes de が大好きです.
¿Por qué rechaza la invitación?|Tiene un compromiso|No le gusta la música|No tiene entrada|用事がありますから indica que tiene algo que hacer.

Buscando las llaves|鍵(かぎ)はどこにありますか。|机(つくえ)の上(うえ)にありますよ。|あれ、ありませんよ。|あ、椅子(いす)の下(した)にあります。
¿Dónde cree al principio que están las llaves?|Encima del escritorio|Bajo la silla|En la mochila|La primera respuesta dice 机の上. Más tarde cambia la ubicación.
¿Dónde las encuentra al final?|Debajo de la silla|Encima del escritorio|En el bolso|La última intervención corrige el dato con 椅子の下.

En la frutería|りんごをいくつ買(か)いましたか。|六(むっ)つ買(か)いました。|みかんも買(か)いましたか。|はい、三(みっ)つ買(か)いました。
¿Cuántas manzanas compró?|Seis|Tres|Nueve|六つ se pronuncia むっつ y responde a la pregunta sobre りんご.
¿Cuántas piezas compró en total?|Nueve|Seis|Doce|Seis manzanas y tres mandarinas suman nueve.

Dos ciudades|大阪(おおさか)と京都(きょうと)と、どちらがにぎやかですか。|大阪(おおさか)のほうがにぎやかです。|どちらが好(す)きですか。|静(しず)かな京都(きょうと)のほうが好(す)きです。
¿Qué ciudad tiene más ambiente?|Osaka|Kioto|Son iguales|大阪のほうがにぎやかです señala Osaka al comparar el ambiente.
¿Qué ciudad prefiere la segunda persona?|Kioto|Osaka|Ninguna|Con 好き cambia el criterio. La respuesta destaca la tranquilidad de Kioto.

De compras|何(なに)が欲(ほ)しいですか。|新(あたら)しい靴(くつ)が欲(ほ)しいです。|今日(きょう)、買(か)いに行(い)きませんか。|今日(きょう)はちょっと。明日(あした)、行(い)きましょう。
¿Qué quiere comprar?|Zapatos|Un bolso|Una camisa|靴が欲しい expresa el objeto deseado.
¿Qué día propone al final?|Mañana|Hoy|Pasado mañana|今日 は ちょっと rechaza con cortesía el plan de hoy y 明日 propone el día siguiente.

Una llamada|今(いま)、何(なに)をしていますか。|料理(りょうり)をしています。|手伝(てつだ)いましょうか。|はい、野菜(やさい)を洗(あら)ってください。
¿Qué está haciendo quien responde?|Cocinando|Limpiando la casa|Leyendo|料理をしています indica una acción que está ocurriendo.
¿Qué ayuda pide?|Lavar las verduras|Cortar el pan|Comprar carne|野菜を洗ってください termina con una petición. 洗う significa lavar.

En el museo|ここで写真(しゃしん)を撮(と)ってもいいですか。|はい、いいですよ。でも、フラッシュを使(つか)ってはいけません。|ビデオは？|ビデオもいけません。
¿Qué se permite?|Hacer fotos sin flash|Grabar vídeo|Usar el flash|La primera respuesta permite las fotos. La restricción se introduce con でも.
¿Qué otra cosa queda prohibida?|Grabar vídeo|Entrar solo|Llevar una cámara|ビデオもいけません añade el vídeo a lo prohibido.

La vuelta a casa|駅(えき)からどうやって帰(かえ)りますか。|バスに乗(の)って、学校(がっこう)の前(まえ)で降(お)ります。|それから？|家(いえ)まで十分(じゅっぷん)歩(ある)きます。
¿Dónde baja del autobús?|Delante de la escuela|En la estación|Justo en casa|学校の前で es el lugar de 降ります. La estación es el punto de partida.
¿Cuánto camina después?|Diez minutos|Media hora|Cinco minutos|十分 se lee じゅっぷん cuando representa diez minutos.

Antes del examen|明日(あした)、辞書(じしょ)を持(も)って来(こ)なければなりませんか。|いいえ、持(も)って来(こ)なくてもいいです。|鉛筆(えんぴつ)は？|鉛筆(えんぴつ)は持(も)って来(き)てください。
¿Es obligatorio llevar diccionario?|Es opcional|Está prohibido|Es obligatorio|なくてもいいです elimina la obligación sin prohibirlo.
¿Qué material se pide traer?|Un lápiz|Un libro|Un diccionario|La petición final se refiere a 鉛筆, lápiz.

El club de música|ギターを弾(ひ)くことができますか。|いいえ、でもピアノを弾(ひ)くことができます。|趣味(しゅみ)は何(なん)ですか。|歌(うた)を歌(うた)うことです。
¿Qué instrumento sabe tocar?|El piano|La guitarra|El violín|La guitarra recibe una respuesta negativa. ピアノ aparece con ことができます.
¿Cuál es su afición?|Cantar|Tocar la guitarra|Bailar|趣味は pregunta por el pasatiempo y 歌を歌うこと responde «cantar».

Viajes al norte|北海道(ほっかいどう)へ行(い)ったことがありますか。|はい、二回(にかい)あります。|何(なに)をしましたか。|スキーをしたり、魚(さかな)を食(た)べたりしました。
¿Cuántas veces ha ido a Hokkaido?|Dos|Una|Ninguna|二回 cuenta las dos ocasiones en las que ha vivido esa experiencia.
¿Qué hizo durante sus viajes?|Esquió y comió pescado|Nadó y esquió|Visitó un museo|たり enumera dos ejemplos de actividades. Escucha スキー y 魚.

Mensajes entre amigos|もう宿題(しゅくだい)した？|ううん、まだ。|今(いま)、何(なに)してる？|ゲームしてる。宿題(しゅくだい)は後(あと)でするよ。
¿Ya acabó los deberes?|Todavía no|Sí, hace un rato|No tiene deberes|ううん es una negativa informal y まだ expresa que queda pendiente.
¿Qué hace ahora?|Juega|Estudia|Duerme|ゲームしてる es la forma coloquial de ゲームをしている.

El tiempo de mañana|先生(せんせい)は何(なん)と言(い)いましたか。|「明日(あした)は雨(あめ)です」と言(い)いました。|どう思(おも)いますか。|私(わたし)は晴(は)れると思(おも)います。
¿Qué dijo el profesor?|Que lloverá|Que hará sol|Que nevará|La cita introducida por と言いました contiene 雨です.
¿Qué cree quien responde?|Que hará sol|Que lloverá|Que nevará|と思います introduce su opinión personal, 晴れる.

En la foto|山田(やまだ)さんはどの人(ひと)ですか。|眼鏡(めがね)をかけている人(ひと)です。|隣(となり)にいる人(ひと)は？|私(わたし)の兄(あに)です。
¿Cómo identificas a Yamada?|Lleva gafas|Lleva sombrero|Lleva una bufanda|眼鏡をかけている describe a la persona buscada.
¿Quién está a su lado?|El hermano mayor de quien responde|El hermano de Yamada|Un profesor|私の兄 se refiere al hermano de la persona que está hablando.

En la calle|郵便局(ゆうびんきょく)はどこですか。|あの角(かど)を左(ひだり)に曲(ま)がると、右(みぎ)にあります。|銀行(ぎんこう)の隣(となり)ですか。|はい、そうです。
¿Hacia dónde hay que girar?|A la izquierda|A la derecha|Hay que seguir recto|左に曲がる indica el giro. 右に indica dónde está el edificio después.
¿Qué hay al lado de Correos?|Un banco|Un hospital|La estación|La última respuesta confirma la ubicación propuesta en 銀行の隣ですか.

Una mudanza|昨日(きのう)、誰(だれ)が手伝(てつだ)ってくれましたか。|兄(あに)が荷物(にもつ)を運(はこ)んでくれました。|友達(ともだち)は？|友達(ともだち)に車(くるま)を貸(か)してもらいました。
¿Quién llevó las cosas?|El hermano mayor|Un amigo|El padre|兄が marca al autor del favor 運んでくれました.
¿Qué hizo el amigo?|Le prestó el coche|Le compró un coche|Llevó las cosas|貸してもらいました expresa el favor recibido. El objeto del préstamo es 車.

Una excursión|明日(あした)、雨(あめ)が降(ふ)ったらどうしますか。|美術館(びじゅつかん)へ行(い)きます。|晴(は)れたら？|公園(こうえん)へ行(い)きます。でも、どんな天気(てんき)でも、夜(よる)は家(いえ)で食(た)べます。
¿Adónde irá si llueve?|Al museo de arte|Al parque|A la estación|雨が降ったら plantea la condición de lluvia. La primera respuesta menciona 美術館.
¿Qué hará sea cual sea el tiempo?|Cenará en casa|Visitará el parque|Comerá en un restaurante|どんな天気でも indica que el plan de la noche se mantiene.
`.trim().split('\n\n').map((block,i)=>{
 const lines=block.split('\n'),[title,...dialog]=lines.shift().split('|')
 return lines.map((row,j)=>{
  const [q,a,b,c,tip]=row.split('|')
  return {key:'listen'+(i+1)+'-'+j,unit:i+1,m:'listen',title,dialog,prompt:'Escucha la conversación',q,options:[a,b,c],answer:[a],tip,audio:dialog.map(plain).join(' '),detail:q+' · '+a}
 })
})

// Cada escena tiene un objetivo y tres turnos. El interlocutor se oye por separado.
const makeScenes=()=>`
3|En la tienda|店|Dependiente|Localiza la sección de zapatos, pregunta el precio y compra un par.
いらっしゃいませ。|Pregunta dónde venden zapatos.|靴(くつ)の売(う)り場(ば)はどこですか。|靴(くつ)はいくらですか。|本(ほん)の売(う)り場(ば)はどこですか。|靴の売り場 es la sección de zapatos. どこ pregunta por su ubicación, いくら por el precio.
あちらです。この靴(くつ)はどうですか。|Pregunta cuánto cuestan estos zapatos.|この靴(くつ)はいくらですか。|この靴(くつ)は誰(だれ)のですか。|靴(くつ)はどこですか。|Usa この delante de 靴 y pregunta por el precio con いくら.
三千円(さんぜんえん)です。|Pide estos zapatos.|この靴(くつ)をください。|その本(ほん)をください。|この靴(くつ)は高(たか)いです。|El artículo que pides lleva を delante de ください. 高い solo comenta el precio.
ありがとうございます。|Has comprado los zapatos por 3.000 yenes.

5|En la estación|駅|Personal de la estación|Viaja a Kioto en tren y averigua la hora de salida.
どこまでですか。|Indica que vas hasta Kioto.|京都(きょうと)までお願(ねが)いします。|京都(きょうと)から来(き)ました。|東京(とうきょう)までお願(ねが)いします。|まで indica el destino final. から convierte Kioto en el lugar de origen.
バスで行(い)きますか。|Rechaza el autobús y aclara que vas en tren.|いいえ、電車(でんしゃ)で行(い)きます。|はい、バスで行(い)きます。|いいえ、歩(ある)いて行(い)きます。|いいえ corrige la suposición. Usa 電車で para expresar el medio.
電車(でんしゃ)ですね。|Pregunta a qué hora sale el tren.|電車(でんしゃ)は何時(なんじ)に出(で)ますか。|電車(でんしゃ)はいくらですか。|電車(でんしゃ)はどこですか。|何時に pregunta por una hora concreta y 出ます indica la salida.
十時(じゅうじ)に出(で)ます。|Ya sabes que el tren a Kioto sale a las diez.

11|En el restaurante|食|Camarera|Consigue mesa para dos, pide dos platos y agua.
いらっしゃいませ。何名様(なんめいさま)ですか。|Di que sois dos.|二人(ふたり)です。|二(ふた)つです。|二時(にじ)です。|La pregunta es por personas. Usa la lectura especial ふたり. ふたつ cuenta objetos.
ご注文(ちゅうもん)は？|Pide dos platos de curry.|カレーを二(ふた)つお願(ねが)いします。|カレーを一(ひと)つお願(ねが)いします。|ラーメンを二(ふた)つお願(ねが)いします。|カレー identifica el plato y 二つ da la cantidad antes de お願いします.
お飲(の)み物(もの)は？|Pide agua.|お水(みず)をください。|お茶(ちゃ)をください。|大丈夫(だいじょうぶ)です。|お水 significa agua. El prefijo お da cortesía y をください completa la petición.
かしこまりました。|La camarera ha tomado nota de los dos platos y del agua.

15|En el museo|写|Guía|Pregunta por las fotos, confirma las normas y localiza la cafetería.
何(なに)かご質問(しつもん)はありますか。|Pregunta si puedes hacer fotos.|写真(しゃしん)を撮(と)ってもいいですか。|写真(しゃしん)を撮(と)ってください。|写真(しゃしん)を撮(と)りましょうか。|てもいいですか pide permiso. てください pediría al guía que hiciera la foto.
はい。でも、フラッシュを使(つか)ってはいけません。|Confirma que no usarás flash.|はい、使(つか)いません。|はい、使(つか)います。|もう使(つか)いました。|El guía ha prohibido el flash. 使いません es una promesa en negativo.
ほかに何(なに)かありますか。|Pregunta dónde está la cafetería.|喫茶店(きっさてん)はどこですか。|喫茶店(きっさてん)は何時(なんじ)までですか。|駅(えき)はどこですか。|喫茶店 significa cafetería. Para ubicarla usa どこ.
二階(にかい)にあります。|Puedes hacer fotos sin flash y la cafetería está en la segunda planta.

20|Planes con amigos|友|Yuki|Habla de manera informal y queda con Yuki para ver una película.
明日(あした)、暇(ひま)？|Contesta que tienes tiempo libre, de manera informal.|うん、暇(ひま)だよ。|はい、暇(ひま)です。|ううん、忙(いそが)しい。|うん y だよ encajan entre amigos. 暇です es correcto en una conversación cortés.
映画(えいが)、見(み)に行(い)かない？|Acepta con entusiasmo.|いいね、行(い)こう！|ごめん、行(い)けない。|もう見(み)たよ。|行かない？ funciona como invitación. 行こう es la propuesta informal «vamos».
何時(なんじ)に会(あ)う？|Propón veros a las tres.|三時(さんじ)に会(あ)おう。|三人(さんにん)で行(い)こう。|駅(えき)で会(あ)おう。|La pregunta pide una hora. 三時に responde cuándo y 会おう propone el encuentro.
じゃ、三時(さんじ)にね！|Habéis quedado para ver una película a las tres.

25|Cambio de planes|雨|Anfitrión|Acuerda una alternativa si llueve y avisa cuando llegues.
明日(あした)、雨(あめ)が降(ふ)ったらどうしますか。|Propón ir al museo si llueve.|雨(あめ)が降(ふ)ったら、美術館(びじゅつかん)へ行(い)きましょう。|晴(は)れたら、美術館(びじゅつかん)へ行(い)きましょう。|雨(あめ)が降(ふ)ったら、家(いえ)にいましょう。|La condición es 雨が降ったら. La propuesta termina en 行きましょう.
寒(さむ)くても行(い)きますか。|Confirma que irás aunque haga frío.|はい、寒(さむ)くても行(い)きます。|いいえ、寒(さむ)かったら行(い)きません。|はい、暑(あつ)くても行(い)きます。|寒くても conserva la decisión pese al frío. 暑くても se refiere al calor.
いつ電話(でんわ)しますか。|Promete llamar al llegar a la estación.|駅(えき)に着(つ)いたら電話(でんわ)します。|駅(えき)に着(つ)く前(まえ)に電話(でんわ)します。|駅(えき)に着(つ)いても電話(でんわ)しません。|着いたら sitúa la llamada después de llegar. 着く前に la adelantaría.
わかりました。待(ま)っています。|Tu anfitrión sabe dónde iréis y cuándo recibirá tu llamada.
`.trim().split('\n\n').map((block,i)=>{
 const lines=block.split('\n'),[unit,name,sign,role,goal]=lines.shift().split('|')
 const [end,summary]=lines.pop().split('|')
 const turns=lines.map((s,j)=>{
  const [q,hint,a,b,c,tip]=s.split('|')
  return {key:'scene'+i+'-'+j,unit:+unit,m:'scene',scene:i,turn:j,prompt:role,q,hint,options:[a,b,c],answer:[plain(a)+'/'+kana(a)],writing:a,jp:true,review:true,tip,audio:plain(a),detail:plain(a)+' · '+hint}
 })
 return {name,sign,goal,role,turns,end,summary,unit:+unit}
})
