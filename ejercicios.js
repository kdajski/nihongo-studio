// Seis situaciones por tema. Los espacios separan fichas de ordenación.
// La barra vertical separa la traducción, la regla y, cuando procede, dos alternativas comentadas.
// El texto final de cada bloque lleva dos preguntas de comprensión.
const practiceUnits=`
私(わたし) [は] ルカです|Soy Luca.|は presenta a la persona de la que hablas. Después va su nombre y el cierre cortés です.|の|私の indicaría que algo es mío.|か|か convierte una frase terminada en pregunta.
ミナさん も 学生(がくせい)[ですか]|¿Mina también es estudiante?|Conserva も para «también» y añade か al final de です para preguntar.|です|Con です afirmas que lo es.|じゃありません|Esa forma negaría que sea estudiante.
兄(あに)は 銀行(ぎんこう) [の] 社員(しゃいん)です|Mi hermano mayor es empleado de un banco.|El banco indica dónde trabaja. Coloca la institución delante de の y el puesto detrás.
父(ちち)も 医者(いしゃ) [じゃありません]|Mi padre tampoco es médico.|も con una frase negativa equivale a «tampoco». La negación se coloca después de 医者.
お仕事(しごと)は何(なん)ですか。>私(わたし)は [教師(きょうし)] です|Soy profesor de profesión.|教師 es la profesión que usas al presentarte. 先生 se usa para dirigirse a un profesor o hablar de él con respeto.
日本人(にほんじん)ですか。>いいえ、 スペイン人(じん) [です]|No, soy español.|いいえ rechaza la suposición. Después afirmas tu nacionalidad, así que terminas en です.
私(わたし)はエマです。学生(がくせい)です。兄(あに)は会社員(かいしゃいん)です。母(はは)は医者(いしゃ)です。
¿A qué se dedica Emma?|Estudia|Trabaja en una empresa|Es médica|Después de presentarse, Emma dice 学生です. El tema cambia al aparecer 兄は.
¿Quién trabaja en una empresa?|El hermano mayor|La madre|Emma|会社員 va en la frase que empieza por 兄は. 母は inicia la descripción de la madre.

[この] 鉛筆(えんぴつ)は 私(わたし)のです|Este lápiz es mío.|El nombre 鉛筆 aparece justo detrás, así que necesitas この para decir «este».|これ|これ reemplaza al objeto completo. Aquí ya está escrito 鉛筆.|その|その señala algo junto a la persona que te escucha, «ese».
それは 兄(あに) [の] かばんです|Ese es el bolso de mi hermano mayor.|En una relación de posesión, el dueño va delante de の y el objeto después.|は|Ya has presentado el tema con それは. Ahora necesitas unir al dueño con su bolso.|も|も añadiría otra persona u objeto a la conversación.
あれは 何(なん) [ですか]|¿Qué es aquello?|あれ señala algo lejos de los dos. Con 何 preguntas qué es y con か cierras la pregunta.
これ [も] 英語(えいご)の 辞書(じしょ)です|Esto también es un diccionario de inglés.|El segundo diccionario comparte la descripción con el primero. も ocupa el lugar de は.
この雑誌(ざっし)は誰(だれ)のですか。>それは 妹(いもうと) [のです]|Esa es de mi hermana pequeña.|El objeto ya está claro. の permite omitir 雑誌 después de 妹.
これは鍵(かぎ)ですか。>いいえ、 それは [ペン] です|No, eso es un bolígrafo.|Cambia これ por それ si el objeto está junto a quien pregunta. ペン se escribe en katakana.
この本(ほん)は私(わたし)のです。その本(ほん)は父(ちち)のです。あれは母(はは)の辞書(じしょ)です。
¿De quién es el libro que está junto al oyente?|Del padre|De quien habla|De la madre|その本 señala el libro próximo al oyente. 父の indica quién lo posee.
¿Qué hay lejos de ambos?|Un diccionario|Un libro de quien habla|Un lápiz|あれ señala el objeto lejano. 辞書 es un diccionario y 母の indica que pertenece a la madre.

受付(うけつけ) は [どこ] ですか|¿Dónde está la recepción?|Se busca la ubicación. どこ ocupa el lugar en el que iría una respuesta como あそこ.|だれ|だれ pregunta por una persona.|いくら|いくら pide el precio de un producto.
この 靴(くつ)は [いくら] ですか|¿Cuánto cuestan estos zapatos?|いくら pide una cantidad de dinero. El nombre del producto ya aparece antes de は.|どこ|どこ preguntaría dónde están los zapatos.|なんじ|何時 pregunta la hora.
銀行(ぎんこう) は [そこ] です|El banco está ahí.|そこ designa un lugar próximo a quien escucha. それ señalaría una cosa.
会議室(かいぎしつ)は 二階(にかい) [です]|La sala de reuniones está en la segunda planta.|En este patrón puedes decir el piso directamente delante de です.
お国(くに)はどちらですか。>私(わたし)の 国(くに)は [メキシコ] です|Mi país es México.|どちら pregunta aquí por la procedencia con cortesía. メキシコ es el nombre del país.
食堂(しょくどう)はどこですか。>食堂(しょくどう) は [あそこ] です|El comedor está allí.|あそこ señala un lugar alejado de las dos personas.
ここは一階(いっかい)です。受付(うけつけ)も一階(いっかい)です。食堂(しょくどう)は三階(さんがい)です。食堂(しょくどう)のコーヒーは二百円(にひゃくえん)です。
¿En qué planta está el comedor?|Tercera|Primera|Segunda|食堂は三階です ubica el comedor. La primera planta corresponde a recepción.
¿Cuánto cuesta el café?|200 yenes|300 yenes|20 yenes|二百 son dos centenas. 円 indica dinero, mientras que 階 indica la planta.

毎晩(まいばん) 十時(じゅうじ) [に] 寝(ね)ます|Me acuesto a las diez cada noche.|十時 es la hora concreta de acostarse. La hora se marca con に.|で|で suele indicar el lugar de una actividad o su medio.|まで|まで convertiría las diez en el límite de una duración.
昨日(きのう)は 働(はたら)き [ませんでした]|Ayer no trabajé.|昨日 pide pasado. La negación de 働きました termina en ませんでした.|ました|Está en pasado, pero afirma que trabajaste.|ません|Niega la acción en presente o futuro.
銀行(ぎんこう)は 八時(はちじ) [から] です|El banco abre a partir de las ocho.|から marca la hora de inicio. まで marcaría el cierre.
午後(ごご) 六時(ろくじ) [まで] 勉強(べんきょう)します|Estudio hasta las seis de la tarde.|Se pide hasta qué hora dura el estudio. Coloca まで detrás de la hora final.
今(いま)何時(なんじ)ですか。>今(いま)は [九時(くじ)] 半(はん)です|Ahora son las nueve y media.|En 九時 la lectura de 九 es く. 半 se añade detrás de la hora.
今日(きょう)は働(はたら)きますか。>いいえ、 今日(きょう)は [休(やす)みます]|No, hoy descanso.|La pregunta se refiere a hoy. 休みます afirma que descansas y no necesita pasado.
図書館(としょかん)は火曜日(かようび)から日曜日(にちようび)までです。朝(あさ)九時(くじ)から午後(ごご)六時(ろくじ)までです。月曜日(げつようび)は休(やす)みです。
¿Qué día cierra la biblioteca por descanso?|Lunes|Martes|Domingo|月曜日は休みです señala el lunes como día de descanso. El martes comienza la semana de apertura.
¿A qué hora termina el servicio?|A las seis de la tarde|A las nueve de la mañana|A las seis de la mañana|午後 indica la tarde y まで marca el límite final. 九時から señala la apertura.

自転車(じてんしゃ) [で] 駅(えき)へ 行(い)きます|Voy a la estación en bicicleta.|La bicicleta es el medio de transporte, así que se marca con で. 駅へ ya expresa el destino.|へ|へ convertiría la bicicleta en destino.|と|と expresa compañía cuando va con la persona que te acompaña.
昨日(きのう) 母(はは) [と] 大阪(おおさか)へ 行(い)きました|Ayer fui a Osaka con mi madre.|母 es la persona que te acompañó. Pon と detrás para indicar «con».|で|で marcaría un medio de transporte.|の|母の introduciría algo que pertenece a tu madre.
来年(らいねん) 家族(かぞく)と 日本(にほん)へ [行(い)きます]|El año que viene iré a Japón con mi familia.|来年 sitúa el viaje en el futuro. La forma cortés ます también sirve para acciones futuras.
今日(きょう)は 一人(ひとり) [で] 帰(かえ)ります|Hoy vuelvo solo.|一人で es la expresión completa para hacer algo sin compañía.
いつ東京(とうきょう)へ行(い)きますか。>私(わたし)は [来週(らいしゅう)] 行(い)きます|Iré la semana que viene.|いつ pregunta cuándo. Usa 来週 sin に porque expresa un tiempo relativo.
何(なん)で学校(がっこう)へ来(き)ましたか。>バス [で] 来(き)ました|Vine en autobús.|Conserva 来ました porque el desplazamiento terminó en el lugar donde estás hablando. バスで indica el medio.
土曜日(どようび)に妹(いもうと)と京都(きょうと)へ行(い)きました。大阪(おおさか)から京都(きょうと)まで電車(でんしゃ)で行(い)きました。日曜日(にちようび)にバスで帰(かえ)りました。
¿Con quién viajó a Kioto?|Con su hermana pequeña|Con su madre|Sin compañía|妹と une a la hermana pequeña con quien hizo el viaje.
¿Cómo fue el viaje de vuelta?|En autobús|En tren|A pie|帰りました señala el regreso. El medio justo delante es バスで. 電車で corresponde a la ida.

喫茶店(きっさてん) [で] 紅茶(こうちゃ)を 飲(の)みます|Tomo té negro en una cafetería.|La cafetería es el lugar donde bebes. Usa で después del lugar de una actividad.|へ|へ indica hacia dónde vas, pero 飲みます describe una acción en el local.|を|を señala la bebida, que ya es 紅茶を.
一緒(いっしょ)に テニスを し[ませんか]|¿Jugamos juntos al tenis?|La invitación deja que la otra persona decida. Sustituye ます por ませんか.|ました|しました cuenta que ya jugaste.|ませんでした|しませんでした niega una acción pasada.
日曜日(にちようび)に 写真(しゃしん) [を] 撮(と)りました|El domingo saqué fotos.|写真 es el objeto de 撮りました y lleva を.
明日(あした) 駅(えき)で 会(あ)い[ましょう]|Quedemos mañana en la estación.|ましょう propone una acción compartida a partir de 会います.
何(なに)を食(た)べますか。>パン [を] 食(た)べます|Como pan.|Sustituye 何 por パン y conserva la partícula de objeto を.
どこで新聞(しんぶん)を読(よ)みますか。>家(いえ) [で] 読(よ)みます|Leo en casa.|La pregunta どこで busca el lugar de la lectura. Conserva で al responder.
朝(あさ)、家(いえ)でパンを食(た)べます。昼(ひる)は学校(がっこう)の食堂(しょくどう)でカレーを食(た)べます。夜(よる)は友達(ともだち)と映画(えいが)を見(み)ます。
¿Qué come al mediodía?|Curry|Pan|Sushi|昼は introduce el mediodía y カレーを identifica la comida. El pan corresponde a la mañana.
¿Qué hace con sus amigos?|Ve una película|Desayuna|Estudia|友達と aparece en la última oración junto a 映画を見ます.

友達(ともだち) [に] 時計(とけい)を あげました|Le regalé un reloj a un amigo.|Con あげました el regalo sale de tus manos. La persona que lo recibe lleva に.|を|を marca el regalo, 時計.|で|で señalaría el instrumento o el lugar de la acción.
父(ちち)から カメラを [もらいました]|Recibí una cámara de mi padre.|父から indica de quién procede la cámara. Desde el lado de quien recibe se usa もらいました.|あげました|Con あげました el sujeto entrega el regalo.|貸(か)しました|貸しました expresa que prestaste algo.
はさみ [で] 紙(かみ)を 切(き)ります|Corto papel con tijeras.|El instrumento que sirve para cortar se marca con で.
姉(あね)は 私(わたし) [に] 英語(えいご)を 教(おし)えました|Mi hermana mayor me enseñó inglés.|教えました necesita la persona a la que enseñas con に y la materia con を.
もう昼(ひる)ごはんを食(た)べましたか。>はい、 [もう] 食(た)べました|Sí, ya he comido.|もう acompaña al pasado para decir que has completado la acción.
何語(なにご)で話(はな)しますか。>日本語(にほんご) [で] 話(はな)します|Hablo en japonés.|El idioma es el medio que usas para hablar. Se marca con で.
誕生日(たんじょうび)に父(ちち)から時計(とけい)をもらいました。母(はは)からは本(ほん)をもらいました。妹(いもうと)に古(ふる)い時計(とけい)をあげました。
¿Quién regaló el libro a quien habla?|Su madre|Su padre|Su hermana|母からは sitúa el origen del libro en la madre. El padre le dio un reloj.
¿Quién recibió el reloj antiguo?|La hermana pequeña|La madre|El padre|妹に con あげました señala a la destinataria del reloj antiguo.

奈良(なら)は 静(しず)か[な] 町(まち)です|Nara es una ciudad tranquila.|静か es de tipo な. Añade な porque a continuación viene el nombre 町.|の|の une dos nombres en una relación como 日本の町.|くて|くて enlaza cualidades a partir de un adjetivo en い.
この 店(みせ)は [高(たか)くない] です|Esta tienda no es cara.|En 高い quita la última い y añade くない para negar la cualidad.|高(たか)い|高い afirma que la tienda es cara.|高(たか)いじゃありません|じゃありません sirve para negar nombres y adjetivos de tipo な.
あの 山(やま)は とても [高(たか)い] です|Aquella montaña es muy alta.|高い ya termina en い. Delante de です se conserva la forma completa.
この 部屋(へや)は きれい [じゃありません]|Esta habitación no está limpia.|きれい es de tipo な aunque termina en い. Su negativo cortés puede formarse con じゃありません.
どんな車(くるま)ですか。>[赤(あか)い] 車(くるま) です|Es un coche rojo.|赤い se coloca directamente delante de 車 y conserva la い.
日本語(にほんご)はどうですか。>とても [楽(たの)しい] です|Es muy divertido.|どう pregunta por una valoración. とても intensifica el adjetivo 楽しい.
私(わたし)の町(まち)は小(ちい)さいです。駅(えき)の前(まえ)はにぎやかです。私(わたし)の家(いえ)は静(しず)かです。
¿Qué parte tiene mucho ambiente?|La zona delante de la estación|La casa|Toda la ciudad|駅の前は delimita la zona descrita por にぎやか.
¿Cómo es la casa?|Tranquila|Ruidosa|Grande|La última frase relaciona 家 con 静か. 小さい se refiere a la localidad.

兄(あに)は 料理(りょうり) [が] 上手(じょうず)です|Mi hermano mayor cocina bien.|上手 describe una habilidad. La actividad que se domina se señala con が.|を|を iría con un verbo de acción como 料理をします.|へ|へ señala el destino de un movimiento.
忙(いそが)しいです [から] テレビを 見(み)ません|No veo la televisión porque estoy ocupado.|Coloca から detrás del motivo. La decisión de no ver la televisión viene después.|まで|まで marca un límite de tiempo o lugar.|より|より introduce el punto de referencia de una comparación.
私(わたし)は 魚(さかな) [が] 嫌(きら)いです|No me gusta el pescado.|嫌い expresa desagrado. Lo que te desagrada se señala con が.
漢字(かんじ)が 全然(ぜんぜん) [分(わ)かりません]|No entiendo nada de kanji.|En este uso 全然 refuerza el negativo ません.
どんな音楽(おんがく)が好(す)きですか。>ジャズ [が] 好(す)きです|Me gusta el jazz.|El género sustituye a どんな音楽. Conserva が antes de 好きです.
どうして帰(かえ)りますか。>用事(ようじ)が あります [から]|Porque tengo un compromiso.|どうして pide el motivo. Termina la respuesta en から.
私(わたし)は野球(やきゅう)が大好(だいす)きです。でも、今日(きょう)は時間(じかん)がありませんから、試合(しあい)を見(み)ません。
¿Qué deporte le encanta?|El béisbol|El tenis|El fútbol|La palabra situada antes de が大好きです es 野球, béisbol.
¿Por qué no verá hoy el partido?|Le falta tiempo|No le gusta el deporte|No tiene entrada|El motivo está justo antes de から. 時間がありません significa que no tiene tiempo.

庭(にわ)に 猫(ねこ)が [います]|Hay un gato en el jardín.|猫 es un animal. Para expresar su presencia se usa います.|あります|あります se utiliza aquí con objetos y plantas.|します|します expresa que realizas una actividad.
鍵(かぎ)は 箱(はこ)の 中(なか) [に] あります|La llave está dentro de la caja.|El bloque 箱の中 es el lugar donde está la llave. La ubicación con あります lleva に.|で|で marca dónde se realiza una actividad, como estudiar.|へ|へ indicaría movimiento hacia la caja.
椅子(いす) [の] 上(うえ)に かばんが あります|Hay un bolso encima de la silla.|La posición se construye con el objeto de referencia, の y 上.
公園(こうえん)に 木(き) [が] あります|Hay un árbol en el parque.|El árbol se introduce por primera vez con が. Las plantas se presentan con あります.
先生(せんせい)はどこにいますか。>教室(きょうしつ) [に] います|Está en el aula.|Para ubicar a una persona, coloca に tras el lugar y termina con います.
机(つくえ)の下(した)に何(なに)がありますか。>箱(はこ) [が] あります|Hay una caja.|Sustituye 何 por 箱 y conserva が. La caja es un objeto.
机(つくえ)の上(うえ)に本(ほん)とペンがあります。机(つくえ)の下(した)に猫(ねこ)がいます。かばんは椅子(いす)の右(みぎ)にあります。
¿Qué está debajo del escritorio?|El gato|El libro|El bolso|机の下 indica la parte inferior. います confirma que se habla del animal.
¿Dónde está el bolso?|A la derecha de la silla|Encima del escritorio|Debajo de la silla|椅子の右 se lee desde la referencia hacia la posición. 右 significa derecha.

葉書(はがき)を 三(さん)[枚(まい)] 買(か)いました|Compré tres postales.|Las postales son planas. Usa 枚 después del número, 三枚 se lee さんまい.|冊(さつ)|冊 se usa con libros y cuadernos encuadernados.|台(だい)|台 cuenta máquinas y vehículos.
教室(きょうしつ)に 学生(がくせい)が [一人(ひとり)] います|Hay un estudiante en clase.|一人 tiene una lectura especial, ひとり. Para dos personas se dice ふたり.|いちにん|Con una persona sola se usa la lectura especial ひとり.|ひとつ|ひとつ cuenta cosas y aquí se cuenta una persona.
一(いっ)か月(げつ) [に] 三回(さんかい) 映画(えいが)を 見(み)ます|Veo películas tres veces al mes.|La frecuencia sigue el orden periodo, に y número de veces con 回.
昨日(きのう) 二時間(にじかん) [勉強(べんきょう)しました]|Ayer estudié dos horas.|二時間 indica duración y va sin に. 昨日 exige el pasado しました.
車(くるま)は何台(なんだい)ありますか。>車(くるま)は [二台(にだい)] あります|Hay dos coches.|Conserva el contador 台 de 何台 y sustituye 何 por 二.
りんごをいくつ食(た)べましたか。>りんごを [一(ひと)つ] 食(た)べました|Comí una manzana.|いくつ pide un número de objetos. La primera unidad de la serie つ es ひとつ.
昨日(きのう)、本(ほん)を二冊(にさつ)と切手(きって)を五枚(ごまい)買(か)いました。今日(きょう)、本(ほん)を一冊(いっさつ)読(よ)みました。
¿Cuántos sellos compró?|Cinco|Dos|Uno|切手 se cuenta con 枚. La cantidad que acompaña a 切手 es 五枚.
¿Cuántos libros leyó hoy?|Uno|Dos|Cinco|今日 introduce la lectura y 一冊 indica un libro. 二冊 era la compra de ayer.

福岡(ふくおか)は 東京(とうきょう) [より] 静(しず)かです|Fukuoka es más tranquila que Tokio.|Después de la ciudad que sirve de referencia se coloca より. La cualidad se atribuye en mayor grado al tema 福岡.|まで|まで marcaría el punto final de una ruta.|で|で por sí sola no establece una comparación entre las dos ciudades.
昨日(きのう)の 試験(しけん)は [難(むずか)しかった] です|El examen de ayer fue difícil.|Para el pasado de 難しい quita la última い y añade かった.|難(むずか)しい|Esa es la forma de presente del adjetivo.|難(むずか)しいでした|でした forma el pasado de nombres y adjetivos de tipo な.
果物(くだもの)で りんごが [一番(いちばん)] 好(す)きです|De las frutas la que más me gusta es la manzana.|果物で delimita el conjunto. 一番 delante de 好き expresa la preferencia máxima.
先週(せんしゅう)の 京都(きょうと)は 静(しず)か [でした]|La semana pasada Kioto estaba tranquila.|静か es de tipo な. Para el pasado cortés cambia です por でした.
犬(いぬ)と猫(ねこ)とどちらが好(す)きですか。>猫(ねこ) [のほうが] 好(す)きです|Me gustan más los gatos.|Con dos opciones, coloca la elegida antes de のほうが.
旅行(りょこう)はどうでしたか。>とても [楽(たの)しかった] です|Fue muy divertido.|La pregunta termina en でしたか. Cambia 楽しい a 楽しかった para valorar algo pasado.
バスは電車(でんしゃ)より安(やす)いです。でも、電車(でんしゃ)のほうが速(はや)いです。今日(きょう)は時間(じかん)がありませんから、電車(でんしゃ)で行(い)きます。
¿Qué transporte cuesta menos?|El autobús|El tren|Cuestan igual|バスは introduce el autobús y 電車より toma el tren como referencia. 安い significa barato.
¿Por qué elige el tren hoy?|Tiene poco tiempo|Es más barato|El autobús no circula|時間がありませんから ofrece la razón. La frase anterior indica que el tren es más rápido.

私(わたし)は 新(あたら)しい パソコンが [欲(ほ)しい] です|Quiero un ordenador nuevo.|Para desear un objeto se coloca が欲しい después del nombre.|たい|たい se añade a la raíz de un verbo para querer hacer algo.|好(す)き|好き describiría lo que te gusta.
京都(きょうと)へ 写真(しゃしん)を 撮(と)り [に] 行(い)きます|Voy a Kioto a hacer fotos.|Quita ます de 撮ります. Entre la raíz 撮り y 行きます pon に para expresar el propósito.|へ|へ marca el destino físico, que aquí es Kioto.|を|を ya marca el objeto de la fotografía. Falta el enlace de finalidad.
今(いま) 水(みず)を [飲(の)みたい] です|Ahora quiero beber agua.|Quita ます de 飲みます y añade たい. El deseo se refiere a beber.
今日(きょう)は 何(なに)も [食(た)べたくない] です|Hoy no quiero comer nada.|El negativo de たい se forma sustituyendo la última い por くない. 何も acompaña la negación.
どこへ行(い)きたいですか。>海(うみ)へ [行(い)きたい] です|Quiero ir al mar.|Cambia ます por たい en 行きます. La respuesta conserva el deseo expresado en la pregunta.
何(なに)をしに行(い)きますか。>本(ほん)を [借(か)りに] 行(い)きます|Voy a pedir libros prestados.|De 借ります queda 借り. Añade に antes de 行きます para decir a qué vas.
新(あたら)しい靴(くつ)が欲(ほ)しいです。日曜日(にちようび)に友達(ともだち)と靴(くつ)を買(か)いに行(い)きます。昼(ひる)はラーメンを食(た)べたいです。
¿Qué quiere comprar?|Zapatos|Un ordenador|Un bolso|靴が欲しい expresa el objeto deseado. 靴を買いに confirma el fin del viaje.
¿Qué le apetece comer?|Ramen|Curry|Pan|食べたい expresa el deseo de comer y ラーメンを identifica el plato.

ここで 少(すこ)し [待(ま)って] ください|Espera aquí un poco, por favor.|待つ termina en つ. Para formar て sustituye つ por って, con っ pequeña, y añade ください.|待(ま)ち|待ち es la raíz de 待ちます. Antes de ください se necesita la forma て.|待(ま)いて|いて corresponde normalmente a verbos terminados en く. 待つ termina en つ.
今(いま)、 手紙(てがみ)を [書(か)いて] います|Ahora estoy escribiendo una carta.|書く termina en く y pasa a 書いて. Con います describes lo que está ocurriendo.|書(か)き|書き precede a ます. Con います debes usar la forma て.|書(か)って|って se usa con う, つ y る del grupo I. 書く sigue el patrón く → いて.
駅(えき) [で] 友達(ともだち)を 待(ま)っています|Estoy esperando a un amigo en la estación.|で marca dónde ocurre la espera. El amigo al que esperas lleva を.
電気(でんき)を 消(け)し [ましょうか]|¿Apago la luz?|Para ofrecerte, cambia el final ます de 消します por ましょうか.
何(なに)をしていますか。>音楽(おんがく)を [聞(き)いて] います|Estoy escuchando música.|聞く se convierte en 聞いて. Con います expresas la acción en curso.
何(なに)を持(も)ちましょうか。>この 箱(はこ)を [持(も)って] ください|Lleva esta caja, por favor.|持つ termina en つ y pasa a 持って. ください convierte la acción en petición.
今(いま)、父(ちち)は新聞(しんぶん)を読(よ)んでいます。母(はは)は台所(だいどころ)で料理(りょうり)をしています。私(わたし)は母(はは)を手伝(てつだ)っています。
¿Quién está leyendo?|El padre|La madre|Quien cuenta la escena|父は es el tema de 読んでいます. La madre aparece en la oración siguiente.
¿Qué hace quien cuenta la escena?|Ayuda a su madre|Lee el periódico|Sale de casa|私 indica quién habla. 母を手伝っています expresa que está ayudando a su madre.

この 椅子(いす)に 座(すわ)って [もいい] ですか|¿Puedo sentarme en esta silla?|La petición de permiso se forma con 座って seguido de もいいですか.|ください|座ってください le pediría a otra persona que se sentara. No se añade ですか a esa petición.|います|座っています describe un estado y tampoco lleva ですか detrás.
ここで たばこを 吸(す)って [はいけません]|Aquí está prohibido fumar.|Une 吸って con はいけません para expresar la prohibición.|もいいです|Esa forma daría permiso para fumar.|います|Esa forma diría que alguien está fumando.
父(ちち)は 銀行(ぎんこう) [で] 働(はたら)いています|Mi padre trabaja en un banco.|働いています expresa la ocupación actual. で señala el lugar de trabajo.
姉(あね)は 東京(とうきょう) [に] 住(す)んでいます|Mi hermana mayor vive en Tokio.|住んでいます describe una residencia estable. El lugar de residencia se señala con に.
住所(じゅうしょ)を知(し)っていますか。>はい、 [知(し)って] います|Sí, la conozco.|Para decir que conoces algo se emplea 知っています. La respuesta negativa sería 知りません.
ここで電話(でんわ)をしてもいいですか。>いいえ、 ここでは [いけません]|No, aquí no está permitido.|La pregunta ya menciona la acción. Puedes omitirla y responder con el lugar y いけません.
この美術館(びじゅつかん)では写真(しゃしん)を撮(と)ってもいいです。でも、フラッシュを使(つか)ってはいけません。飲(の)み物(もの)は外(そと)で飲(の)んでください。
¿Qué está permitido en el museo?|Hacer fotos|Usar el flash|Beber dentro|撮ってもいいです concede permiso para hacer fotos. La restricción se refiere al flash.
¿Dónde hay que beber?|Fuera|En la sala|Junto a las fotos|La petición acaba en 飲んでください y 外で indica el lugar solicitado.

家(いえ)に 帰(かえ)って [から] 宿題(しゅくだい)を します|Hago los deberes después de volver a casa.|帰ってから indica que terminas de volver a casa antes de empezar los deberes.|まで|まで indicaría hasta cuándo dura algo. Aquí interesa qué haces después.|も|帰っても significaría «aunque vuelva».
この 部屋(へや)は [広(ひろ)くて] 明(あか)るいです|Esta habitación es amplia y luminosa.|広い es un adjetivo en い. Sustituye la última い por くて para unirlo a 明るい.|広(ひろ)いで|で enlaza nombres y adjetivos de tipo な.|広(ひろ)かった|Esa forma expresa pasado y no enlaza las dos cualidades.
駅(えき) [で] 電車(でんしゃ)を 降(お)りました|Me bajé del tren en la estación.|降ります marca el punto donde bajas con で y el vehículo del que bajas con を.
朝(あさ) シャワーを [浴(あ)びて] 学校(がっこう)へ 行(い)きました|Por la mañana me duché y fui a la escuela.|浴びる es del grupo II. Cambia る por て y deja el pasado para 行きました.
どんな町(まち)ですか。>静(しず)か [で] きれいです|Es tranquila y bonita.|静か es de tipo な. Para enlazar dos cualidades usa 静かで.
何(なに)をしてから出(で)かけますか。>朝(あさ)ごはんを [食(た)べて] から 出(で)かけます|Salgo después de desayunar.|食べてから coloca el desayuno antes de la salida.
昨日(きのう)、銀行(ぎんこう)でお金(かね)を出(だ)してから、本屋(ほんや)へ行(い)きました。本(ほん)を買(か)って、家(いえ)へ帰(かえ)りました。
¿Adónde fue después de sacar dinero?|A una librería|A casa directamente|A la estación|出してから termina la primera acción. El siguiente destino es 本屋.
¿Qué hizo justo antes de volver a casa?|Compró un libro|Sacó dinero|Preparó la cena|本を買って enlaza directamente con 帰りました. El último verbo fija el pasado.

ここに 車(くるま)を [止(と)めないで] ください|No aparques aquí, por favor.|止める cambia る por ない. Añade でください para pedir que no lo hagan.|止(と)めて|止めてください pide precisamente que paren el coche.|止(と)めなくて|なくて no forma esta petición negativa. Conserva ない delante de で.
明日(あした)は 早(はや)く 起(お)き[なければ] なりません|Mañana tengo que levantarme temprano.|Quita ない de 起きない y añade なければなりません para expresar obligación.|なくても|なくても se combina con いいです para quitar la obligación.|ないで|ないでください es una petición negativa.
月曜日(げつようび) [までに] 本(ほん)を 返(かえ)してください|Devuelve el libro a más tardar el lunes.|までに fija el plazo de una acción puntual. まで indica cuánto se prolonga una actividad.
明日(あした)は 学校(がっこう)へ [行(い)かなくても] いいです|Mañana no hace falta ir a la escuela.|行く pasa a 行かない. Cambia ない por なくても y termina con いいです.
何時(なんじ)に来(こ)なければなりませんか。>八時(はちじ) [に] 来(こ)なければ なりません|Tengo que venir a las ocho.|La obligación cambia el verbo, pero la hora concreta mantiene に.
名前(なまえ)を書(か)かなければなりませんか。>いいえ、 [書(か)かなくても] いいです|No, no hace falta escribirlo.|書く pasa a 書かない. La terminación なくてもいいです indica que es opcional.
明日(あした)は試験(しけん)です。九時(くじ)までに来(こ)なければなりません。辞書(じしょ)は持(も)って来(こ)なくてもいいです。携帯電話(けいたいでんわ)を使(つか)わないでください。
¿Cuándo hay que llegar?|Como tarde a las nueve|Después de las nueve|A cualquier hora|九時までに marca el plazo y なければなりません expresa obligación.
¿Qué es opcional?|Traer diccionario|Llegar a tiempo|Hacer el examen otro día|辞書 es el tema de 持って来なくてもいいです. Se puede prescindir de él.

私(わたし)は ピアノを [弾(ひ)く] ことができます|Sé tocar el piano.|Delante de こと coloca el verbo en forma de diccionario. 弾きます pasa a 弾く.|弾(ひ)きます|La cortesía ya aparece al final en できます.|弾(ひ)いて|La forma て enlaza acciones, pero こと necesita la forma de diccionario aquí.
寝(ね)る [前(まえ)に] 日記(にっき)を 書(か)きます|Escribo un diario antes de dormir.|寝る前に coloca el diario antes de dormir. 寝る conserva la forma de diccionario.|後(あと)で|«Después de dormir» pediría 寝た後で y cambiaría el orden.|から|寝るから introduciría una causa.
趣味(しゅみ)は 映画(えいが)を [見(み)る] ことです|Mi afición es ver películas.|Con 見ること conviertes el acto de ver películas en la afición que describes.
旅行(りょこう) [の] 前(まえ)に お金(かね)を 変(か)えます|Cambio dinero antes del viaje.|旅行 es un nombre y necesita の delante de 前に. Con 旅行する se omite の.
日本語(にほんご)ができますか。>はい、 少(すこ)し [できます]|Sí, sé un poco.|Con el nombre de un idioma se puede usar directamente ができます.
何(なに)を集(あつ)めていますか。>切手(きって) [を] 集(あつ)めています|Colecciono sellos.|El objeto de 集めています es 切手. Conserva を al sustituir 何.
妹(いもうと)は泳(およ)ぐことができます。でも、自転車(じてんしゃ)に乗(の)ることができません。趣味(しゅみ)は歌(うた)を歌(うた)うことです。
¿Qué sabe hacer su hermana?|Nadar|Montar en bici|Conducir|泳ぐ va seguido de ことができます. La frase de la bicicleta acaba en できません.
¿Cuál es su afición?|Cantar|Nadar|Correr|趣味は introduce la afición. 歌を歌うこと convierte cantar en una actividad.

日本(にほん)で 寿司(すし)を [食(た)べた] ことがあります|He comido sushi en Japón alguna vez.|Para contar una experiencia usa 食べた, pasado simple de 食べる, antes de ことがあります.|食(た)べる|食べることがあります puede expresar que a veces lo comes.|食(た)べて|La forma て no señala aquí una experiencia pasada.
夜(よる)は 本(ほん)を [読(よ)んだり] テレビを 見(み)たりします|Por la noche hago cosas como leer y ver la tele.|読む pasa a 読んだ. Añade り para enumerar actividades de ejemplo junto con 見たりします.|読(よ)んで|読んで encadena acciones. Aquí la segunda actividad ya lleva たり.|読(よ)みたり|La raíz 読み necesita cambiar a la forma た antes de り.
町(まち)は とても [静(しず)かに] なりました|La ciudad se ha vuelto muy tranquila.|Con un adjetivo な se emplea に antes de なります.
子供(こども)は 大(おお)きく [なりました]|El niño ha crecido.|大きい cambia い por く delante de なる. El pasado cortés es なりました.
北海道(ほっかいどう)へ行(い)ったことがありますか。>はい、 一度(いちど) [あります]|Sí, una vez.|一度 cuenta la experiencia. Puedes omitir la acción ya mencionada y terminar en あります.
将来(しょうらい)何(なに)になりたいですか。>医者(いしゃ) [に] なりたいです|Quiero ser médico.|El estado al que aspiras es un nombre. Usa 医者に antes de なりたいです.
去年(きょねん)、初(はじ)めて北海道(ほっかいどう)へ行(い)きました。スキーをしたり、魚(さかな)を食(た)べたりしました。今(いま)はスキーが好(す)きになりました。
¿Cuándo fue por primera vez a Hokkaido?|El año pasado|Este año|Hace dos años|去年 significa el año pasado y 初めて precisa que fue la primera vez.
¿Qué cambio describe al final?|Le ha empezado a gustar el esquí|Ha dejado de esquiar|Le disgusta el pescado|好きになりました señala un cambio de gusto. El tema es スキー.

昨日(きのう)は 何(なに)も [買(か)わなかった]|Ayer no compré nada.|買う pasa a 買わない y el negativo pasado informal termina en なかった.|買(か)わない|Esa forma es negativa, pero se refiere al presente o futuro.|買(か)った|買った afirma una compra. 何も aquí pide negación.
あの 店(みせ)は [安(やす)い]|Aquella tienda es barata.|En presente informal conserva el adjetivo en い y quita です.|安(やす)いだ|Los adjetivos en い se bastan solos al final de esta afirmación.|安(やす)かった|El final かった situaría el precio en el pasado.
今日(きょう)は とても 静(しず)か [だ]|Hoy hay mucha tranquilidad.|La afirmación informal con 静か, de tipo な, puede cerrarse con だ.
明日(あした) 友達(ともだち) [と] 会(あ)う|Mañana quedaré con un amigo.|と presenta a la persona con la que has quedado. 会う es la forma simple de 会います.
もう宿題(しゅくだい)をした？>ううん、 まだ [してない]|No, aún no he hecho los deberes.|En conversación していない suele acortarse a してない. まだ indica que sigue pendiente.
明日(あした)も学校(がっこう)へ行(い)く？>うん、 明日(あした)も [行(い)く]|Sí, mañana también voy.|Entre amigos puedes responder con うん y usar 行く en vez de 行きます.
昨日(きのう)は雨(あめ)だった。だから、外(そと)へ行(い)かなかった。家(いえ)で映画(えいが)を見(み)た。今日(きょう)は晴(は)れだ。
¿Por qué se quedó en casa ayer?|Llovía|Estaba enfermo|Tenía examen|雨だった expresa el pasado informal de 雨です. だから conecta la lluvia con la decisión.
¿Qué tiempo hace hoy?|Hace sol|Llueve|Nieva|今日 señala el cambio a hoy y 晴れだ expresa que está despejado.

明日(あした)は 休(やす)み [だ] と 思(おも)います|Creo que mañana es día libre.|休み es un nombre. La afirmación simple necesita だ delante de と思います.|です|です es cortés. La cortesía de la oración ya está en 思います.|な|な enlazaría un adjetivo de ese grupo con un sustantivo.
父(ちち)は 「おやすみ」 [と] 言(い)いました|Mi padre dijo «buenas noches».|La cita es lo que dijo tu padre. El enlace entre las palabras citadas y 言いました es と.|に|に puede señalar a quién le habló, pero aquí tienes las palabras que dijo.|で|で podría señalar en qué idioma habló.
私(わたし)は 日本語(にほんご)が [面白(おもしろ)い] と 思(おも)います|Creo que el japonés es interesante.|面白い termina en い. Delante de と conserva su forma simple sin añadir だ.
先生(せんせい)は 明日(あした) [来(こ)ない] と 思(おも)います|Creo que el profesor no vendrá mañana.|Dentro de la opinión usa el negativo simple de 来る, que se pronuncia こない.
試験(しけん)はどうでしたか。>難(むずか)しかった [と] 思(おも)います|Creo que fue difícil.|El adjetivo ya lleva el pasado かった. と introduce el contenido de la opinión.
明日(あした)も暑(あつ)いでしょう？>ええ、 私(わたし)も そう [思(おも)います]|Sí, yo también lo creo.|そう retoma la opinión anterior. も muestra que estás de acuerdo.
先生(せんせい)は「明日(あした)はテストです」と言(い)いました。私(わたし)は簡単(かんたん)だと思(おも)います。友達(ともだち)は難(むずか)しいと思(おも)っています。
¿Qué anunció el profesor?|Que mañana hay examen|Que el examen será fácil|Que se cancela la clase|La cita entre 「 」 contiene las palabras del profesor. Las valoraciones vienen después.
¿Quién cree que será difícil?|Un amigo|Quien cuenta la escena|El profesor|友達は introduce la opinión sobre 難しい. 私は aparece con 簡単だ, «fácil».

これが 兄(あに) [が] 撮(と)った 写真(しゃしん)です|Esta es la foto que hizo mi hermano mayor.|兄 realiza la acción dentro de la descripción de 写真. Usa が para marcar ese sujeto.|を|兄を presentaría al hermano como la persona fotografiada.|に|に no señala aquí a quien tomó la foto.
昨日(きのう) [借(か)りた] 本(ほん)を 返(かえ)します|Voy a devolver el libro que pedí prestado ayer.|El verbo que describe a 本 va delante, en pasado simple porque el préstamo ocurrió ayer.|借(か)りました|La forma cortés se reserva para el final de esta oración.|借(か)りる|La forma de diccionario no recoge que el préstamo ya se realizó ayer.
これは 母(はは)が [作(つく)った] かばんです|Este es el bolso que hizo mi madre.|La descripción va antes de かばん. El pasado simple de 作る es 作った.
赤(あか)い 靴(くつ)を [履(は)いている] 人(ひと)は 姉(あね)です|La persona que lleva zapatos rojos es mi hermana mayor.|Para calzado usa 履く. 履いている describe el estado de llevar algo puesto.
どんな家(いえ)に住(す)みたいですか。>庭(にわ)が [ある] 家(いえ)に 住(す)みたいです|Quiero vivir en una casa que tenga jardín.|Antes de 家, 庭がある indica que tiene jardín. Con cosas usamos ある.
誰(だれ)が書(か)いた手紙(てがみ)ですか。>友達(ともだち) [が] 書(か)いた 手紙(てがみ)です|Es una carta que escribió un amigo.|友達 sustituye a 誰. Conserva が porque tu amigo escribió la carta.
青(あお)いシャツを着(き)ている人(ひと)は兄(あに)です。兄(あに)の隣(となり)にいる人(ひと)は兄(あに)の友達(ともだち)です。二人(ふたり)が持(も)っているのは母(はは)が作(つく)ったケーキです。
¿Quién lleva la camisa azul?|El hermano mayor|El amigo del hermano|La madre|La descripción 青いシャツを着ている modifica a 人. La frase identifica a esa persona como 兄.
¿Quién hizo el pastel?|La madre|Los dos chicos|El amigo|二人が持っている indica quién lo sostiene. 母が作った identifica a quien lo preparó.

学生(がくせい) [の] とき、 京都(きょうと)に 住(す)んでいました|Cuando era estudiante vivía en Kioto.|学生 es un nombre. Para situar esa etapa antes de とき necesitas の.|な|な iría después de un adjetivo como 暇.|だ|だ puede cerrar una afirmación, pero no enlaza este nombre con とき.
この ボタンを 押(お)す [と] 電気(でんき)が つきます|Al pulsar este botón se enciende la luz.|El encendido es una consecuencia previsible. Coloca と después del verbo simple 押す.|まで|まで señalaría hasta cuándo ocurre algo.|を|を señala el objeto de una acción. El botón ya lleva esa partícula.
暇(ひま) [な] とき、 本(ほん)を 読(よ)みます|Cuando tengo tiempo libre leo libros.|暇 es de tipo な. Usa な para enlazarlo con とき.
橋(はし)を 渡(わた)ると 右(みぎ) [に] 銀行(ぎんこう)が あります|Al cruzar el puente hay un banco a la derecha.|右 es la ubicación del banco. Con あります se marca con に.
いつ手(て)を洗(あら)いますか。>家(いえ)に [帰(かえ)った] とき、 洗(あら)います|Me las lavo cuando ya he vuelto a casa.|帰った marca que primero has llegado a casa. とき sitúa el lavado en ese momento.
駅(えき)はどこですか。>ここを 左(ひだり)に [曲(ま)がる] と、 駅(えき)が あります|Al girar aquí a la izquierda está la estación.|Para dar esta indicación coloca el verbo simple 曲がる delante de と.
駅(えき)を出(で)ると、正面(しょうめん)に銀行(ぎんこう)があります。銀行(ぎんこう)の前(まえ)を右(みぎ)に曲(ま)がると、左(ひだり)に郵便局(ゆうびんきょく)があります。
¿Qué se ve de frente al salir de la estación?|Un banco|Correos|Una tienda|正面に significa de frente. El edificio que introduce が es 銀行.
¿Dónde queda Correos después de girar?|A la izquierda|A la derecha|Dentro del banco|右に曲がる indica hacia dónde giras. La posición de Correos viene después de と y es 左に.

母(はは)が 私(わたし)に 料理(りょうり)を 教(おし)えて [くれました]|Mi madre me enseñó a cocinar.|母が indica quién hizo el favor y 私に quién lo recibió. Para una acción en mi beneficio se usa くれました.|もらいました|Con もらいました, la persona beneficiada sería el sujeto.|あげました|あげました presenta la ayuda desde quien la ofrece a otra persona. Aquí la recibo yo.
私(わたし)は 友達(ともだち)に 自転車(じてんしゃ)を 直(なお)して [もらいました]|Un amigo me arregló la bicicleta.|私 es quien recibe la ayuda y 友達に indica quién la realiza. Cierra con もらいました.|くれました|Con くれました encajaría 友達が como sujeto que presta la ayuda.|あげました|Con あげました sería yo quien arregló la bicicleta del amigo.
弟(おとうと)に 本(ほん)を 読(よ)んで [あげました]|Le leí un libro a mi hermano pequeño.|La acción beneficia a tu hermano. Desde tu punto de vista de quien ayuda, usa てあげました.
姉(あね) [が] 駅(えき)まで 迎(むか)えに 来(き)てくれました|Mi hermana mayor vino a recogerme a la estación.|Con 来てくれました el sujeto que se desplaza para ayudarte se marca con が.
誰(だれ)に借(か)りてもらいましたか。>友達(ともだち) [に] 借(か)りて もらいました|Un amigo lo pidió prestado por mí.|En てもらいました la persona que hizo el favor va seguida de に.
誰(だれ)が手伝(てつだ)ってくれましたか。>兄(あに)が 手伝(てつだ)って [くれました]|Mi hermano mayor me ayudó.|El hermano es el sujeto con が. La ayuda llega a quien habla, así que usas くれました.
昨日(きのう)、山田(やまだ)さんが荷物(にもつ)を持(も)ってくれました。私(わたし)は山田(やまだ)さんに地図(ちず)を描(か)いてあげました。今日(きょう)は先生(せんせい)に作文(さくぶん)を直(なお)してもらいました。
¿Qué hizo Yamada por quien habla?|Le llevó el equipaje|Le dibujó un mapa|Le corrigió la redacción|山田さんが es el sujeto de 持ってくれました. El mapa fue un favor en sentido contrario.
¿Quién corrigió la redacción?|El profesor|Yamada|Quien cuenta la escena|En 先生に直してもらいました, に señala a la persona de la que se recibe la ayuda.

雨(あめ)が [降(ふ)ったら] 試合(しあい)を 中止(ちゅうし)します|Si llueve cancelaremos el partido.|La cancelación depende de la lluvia. 降る pasa a 降った y se añade ら para formar la condición.|降(ふ)っても|降っても diría «aunque llueva». La decisión se mantendría pese a la lluvia.|降(ふ)りたい|たい expresaría un deseo de realizar la acción.
忙(いそが)し[くても] 毎日(まいにち) 日本語(にほんご)を 勉強(べんきょう)します|Aunque esté ocupado estudio japonés a diario.|El plan se mantiene incluso con poco tiempo. Quita la última い de 忙しい y añade くても.|かったら|忙しかったら significa «si estoy ocupado», que deja la acción bajo una condición.|でも|でも se añade directamente a nombres y adjetivos de tipo な.
仕事(しごと)が [終(お)わったら] 電話(でんわ)します|Cuando termine el trabajo llamaré.|El final del trabajo ocurre primero. Añade ら al pasado simple 終わった.
日曜日(にちようび) [でも] 仕事(しごと)を します|Trabajo incluso si es domingo.|Con un nombre como 日曜日 usa でも para expresar que la circunstancia no cambia la decisión.
お金(かね)があったら何(なに)をしますか。>日本(にほん)へ 旅行(りょこう)に [行(い)きます]|Iré de viaje a Japón.|La pregunta ya plantea la condición. Responde con el resultado y coloca 行きます al final.
安(やす)くても買(か)いませんか。>はい、 安(やす)くても [買(か)いません]|Así es, aunque sea barato no lo compraré.|はい confirma la pregunta negativa. 買いません conserva la decisión de no comprar.
明日(あした)、晴(は)れたら山(やま)へ行(い)きます。雨(あめ)だったら家(いえ)で映画(えいが)を見(み)ます。どんな天気(てんき)でも、夜(よる)は友達(ともだち)に電話(でんわ)します。
¿Cuál es el plan si llueve?|Ver una película en casa|Ir a la montaña|Ir al cine|雨だったら introduce el plan de lluvia. 家で sitúa la película en casa.
¿Qué hará haga el tiempo que haga?|Llamar a un amigo|Ir a la montaña|Ver una película|どんな天気でも significa «haga el tiempo que haga». La llamada se mantiene en ambos casos.
`.trim().split('\n\n').map((block,i)=>{
 const lines=block.split('\n'),unit=i+1
 const phrases=lines.slice(0,6).map((line,j)=>{
  const [s,es,tip,b,whyB,c,whyC]=line.split('|')
  const pair=s.split('>'),pieces=pair.pop().split(' '),jp=pieces.join('')+'。'
  return {unit,id:unit+'-extra'+j,ask:pair[0],jp,es,tip,pieces,alternatives:b?[[b,whyB],[c,whyC]]:[]}
 })
 const passage=lines[6]
 const reading=lines.slice(7).map((line,j)=>{
  const [q,a,b,c,tip]=line.split('|')
  return {unit,m:'read',key:'read'+unit+'-'+j,passage,prompt:'Lee el texto y responde',q,options:[a,b,c],answer:[a],tip,detail:q+' · '+a}
 })
 return {phrases,reading}
})

// Las explicaciones de los ejemplos del libro de estudio siguen su orden original.
// El cuarto ejemplo ya tiene una explicación en temario.js.
const exampleRules=`
私 es el tema. Escribe は aunque aquí se pronuncie «wa».|Luis comparte la profesión que ya se ha mencionado. Sustituye は por も para expresar «también».|いいえ rechaza la pregunta. Cambia です por じゃありません para negar la profesión.|Para decir tu nombre, ponlo antes de です. Los nombres extranjeros como María suelen escribirse en katakana.
本 está escrito justo detrás. Elige この para «este» delante de un nombre.|先生 es el dueño y 傘 el objeto. Une los dos con の en ese orden.|Quien pregunta tiene el objeto cerca y dice これ. Desde el otro lado lo señalas con それ.|田中さん indica al dueño. Añade の y omite 傘 porque ya aparece en la pregunta.
あそこ significa «allí» para un lugar alejado de las dos personas.|El reloj ya está identificado. Para preguntar por su precio coloca いくら delante de ですか.|ここ indica el lugar donde estás. これ señalaría una cosa.|Mil se dice 千 y el precio termina en 円. La combinación se lee せんえん.
六時 es una hora concreta. に señala el momento de levantarte.|九時から da la hora inicial. Después de 五時 necesitas まで para cerrar el intervalo.|昨日 sitúa el estudio en el pasado y いいえ lo niega. El negativo pasado de します es しませんでした.|La pregunta mantiene el registro cortés. Termina con 寝ます después de la hora y に.
El tren es el medio de transporte y lleva で. 学校へ ya expresa adónde vas.|La persona que viaja contigo es 友達. Añade と para expresar compañía.|Para ir andando usa 歩いて directamente delante del verbo de movimiento. No hace falta で.|来月 es el mes que viene. Úsalo sin に para contestar a いつ.
La biblioteca indica dónde sucede la lectura y lleva で. El libro ya lleva を.|El desayuno es lo que comes y por eso lleva を. El verbo termina en pasado.|いいですね acepta la invitación. Cambia ます por ましょう para proponer hacerlo juntos.|食堂 significa comedor. La partícula で ya está escrita después del hueco.
Los palillos son el instrumento que usas para comer. Pon で tras 箸.|Con あげました la hermana recibe las flores. El destinatario lleva に.|Para decir «todavía no» después de いいえ, usa まだ delante de です.|La pregunta pide a quién se lo diste. Sustituye 誰 por 友達 y deja に en su sitio.
静か pertenece al grupo な. Al ir justo delante de 町 necesita ese enlace.|Cambia la い final de 面白い por くない. El です del final ya aparece en la frase.|きれい pertenece al grupo な y delante de 町 toma la forma きれいな.|Antes de です la forma de cierre es 静か. な aparecería delante de un sustantivo.
好き expresa un gusto. La cosa que te gusta es 音楽 y lleva が.|La falta de tiempo es la razón para no ir. Escribe から al final de la razón.|あまり expresa aquí un grado bajo y pide la forma negativa de 分かります.|どうして pregunta por la causa. 忙しいからです significa «porque estoy ocupado».
La llave es un objeto. Para indicar su presencia se usa あります.|El parque es donde está el perro. Con います la ubicación se marca con に.|El gato es un animal, por eso va います después del lugar.|La pregunta usa 何がいますか. Sustituye 何 por 犬 y conserva がいます.
Los sellos son planos y se cuentan con 枚. Tres sellos se lee さんまい.|La semana es el periodo de referencia. Separa el periodo de la frecuencia 二回 con に.|Dos personas tiene la lectura especial ふたり, escrita 二人.|La pregunta usa いくつ, así que responde con la serie つ. Cuatro es よっつ.
Ayer es la referencia con la que comparas el calor de hoy. Va seguido de より.|昨日 indica pasado. Quita la última い de 寒い y añade かった.|Se comparan todas las estaciones. Para indicar la favorita coloca いちばん antes de 好き.|簡単 pertenece al grupo な. En pasado cortés, añade でした.
El deseo se refiere a un objeto, el coche. Usa 欲しい después de が.|泳ぎ es la raíz de 泳ぎます. Coloca に antes de 行きます para decir con qué propósito vas.|La acción deseada es comer. Sustituye ます por たい en 食べます.|自転車 es bicicleta. La partícula が y 欲しい ya aparecen en la respuesta.
開ける es del grupo II. Cambia る por て antes de ください.|Se ofrece ayuda. A la raíz 持ち de 持ちます se añade ましょうか.|読む termina en む y su forma て acaba en んで. Con います describe lo que haces ahora.|Para aceptar el ofrecimiento usa お願いします después de はい.
La forma て ya aparece en 撮って. Añade もいい antes de ですか para pedir permiso.|La forma de enlace de 泳ぐ es 泳いで. Para prohibir, añade はいけません.|住む cambia む por んで. 住んでいます describe dónde resides.|La respuesta negativa habitual a 知っていますか es 知りません.
La acción de desayunar debe terminar antes de salir. Añade から detrás de 食べて.|En un adjetivo en い como 安い cambia い por くて para unir dos cualidades.|乗る es del grupo I y cambia る por って. El último verbo indica el tiempo de la secuencia.|磨く termina en く. Pasa a 磨いて delante de から.
撮る pasa a 撮らない. Conserva ない y añade で antes de ください.|Parte de 飲まない. Sustituye ない por なければ antes de なりません para expresar obligación.|来ない se lee こない. Sustituye ない por なくても y añade いいです para quitar la obligación.|払う forma el negativo 払わない. Cambia ない por なくても para decir que pagar es opcional.
読む está en forma de diccionario. こと convierte la acción en una actividad y ができます expresa capacidad.|趣味 presenta tu afición. Usa la forma de diccionario 撮る justo antes de こと.|寝る va en forma de diccionario. 前に sitúa la lectura antes de dormir.|En la respuesta se omite la acción de conducir, ya conocida. できます confirma la capacidad.
行く es excepcional. La forma て es 行って, así que el pasado simple antes de こと es 行った.|暖かい pierde la última い y toma く antes de なりました.|読む pasa a 読んだ. Añade り para enumerar una actividad junto a 泳いだり.|Con la negación ありません, 一度も expresa «ni una sola vez».
行く pasa a 行かない y después a 行かなかった. Así conservas tanto la negación como el pasado.|休み es un nombre. La afirmación informal presente se cierra con だ.|食べていない se acorta a 食べてない en conversación. まだ indica que la acción está pendiente.|来る es irregular. Su negativo informal es 来ない y se pronuncia こない.
雨 es un nombre. En presente afirmativo termina la frase simple con だ antes de と.|と introduce exactamente las palabras que cita el profesor. Va después de las comillas.|面白い ya es una afirmación simple. Añade と思います para expresar una opinión.|Antes de と se usa la forma simple. 晴れる expresa la previsión de que hará sol.
私 hizo el pastel. El sujeto dentro de la descripción de ケーキ se marca con が.|昨日 sitúa la compra en el pasado. Antes de 本 usa el pasado simple 買った.|Para llevar gafas se usa かける. La forma かけている describe lo que lleva puesto esa persona.|Para un sombrero usa かぶる. かぶっている describe el estado de llevarlo puesto.
子供 es un nombre. Únelo con とき mediante の para indicar la etapa de la infancia.|La puerta se abre como resultado de pulsar. Usa と después del verbo simple 押す.|Para describir el resultado de girar, coloca la forma de diccionario 曲がる antes de と.|暇 es de tipo な y necesita な delante de とき.
姉 es quien realiza la acción en beneficio de quien habla. Con が como sujeto del favor corresponde くれました.|私 recibe el favor. La persona que hizo la foto lleva に y el verbo termina en もらいました.|Quien habla ayudó a su hermana. Usa あげました detrás de 教えて para señalar la dirección del favor.|En una construcción con てもらいました se identifica a quien ayuda con に. La pregunta pide el nombre de esa persona, 兄.
ある pasa a あった. Añade ら para expresar la condición de tener tiempo.|降る pasa a 降って. Con も indicas que irás incluso en caso de lluvia.|着く pasa a 着いた. Añade ら para indicar que la llamada tendrá lugar una vez que llegues.|Quita la última い de 安い y añade かったら. El precio bajo se convierte en condición para comprar.
`.trim().split('\n').map(line=>line.split('|'))
