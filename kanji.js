// Una lectura de referencia por contexto. En los verbos y adjetivos se muestra la terminación.
const grupos = ['Naturaleza','Números','Tiempo y posición','Personas y cuerpo','Escuela y familia','Direcciones','Animales y clima','Adjetivos','Acciones','Comunicación y tiempo','Lugares y sociedad']
const caracteres = `
山やま montaña/monte;川かわ río;田た arrozal;日ひ día/sol;月つき luna;火ひ fuego;水みず agua;木き árbol;金かね dinero;土つち tierra
一いち uno;二に dos;三さん tres;四よん/し cuatro;五ご cinco;六ろく seis;七なな/しち siete;八はち ocho;九きゅう/く nueve;十じゅう diez
百ひゃく cien;千せん mil;万まん diez mil;円えん yen;年とし año;上うえ arriba;下した abajo;中なか dentro;半はん mitad;分ふん/ぷん minuto
人ひと persona;子こ niño;女おんな mujer;男おとこ hombre;目め ojo;口くち boca;耳みみ oreja/oído;手て mano;足あし pie/pierna;力ちから fuerza
父ちち mi padre;母はは mi madre;先さき antes;生せい estudiante 学生;学がく estudio 学校;校こう escuela 学校;友とも amigo;本ほん libro;毎まい cada 毎日;何なに/なん qué
前まえ delante;後うしろ detrás;外そと fuera;左ひだり izquierda;右みぎ derecha;東ひがし este;西にし oeste;南みなみ sur;北きた norte;名な nombre
牛うし vaca;馬うま caballo;魚さかな pez/pescado;貝かい concha;雨あめ lluvia;天てん cielo 天気;気き ánimo 元気;車くるま coche;門もん portón;午ご mediodía 正午
大おお grande 大きい;小ちい pequeño 小さい;高たか alto/caro 高い;安やす barato 安い;新あたら nuevo 新しい;古ふる antiguo/viejo 古い;長なが largo 長い;多おお mucho 多い;少すく poco 少ない;早はや temprano 早い
行い ir 行く;来く venir 来る;食た comer 食べる;見み ver 見る;入はい entrar 入る;出で salir 出る;立た levantarse/ponerse de pie 立つ;書か escribir 書く;言い decir 言う;飲の beber 飲む
話はな hablar 話す;読よ leer 読む;語ご idioma 日本語;間あいだ intervalo/entre;聞き escuchar 聞く;買か comprar 買う;休やす descansar 休む;時とき momento;週しゅう semana;道みち camino
今いま ahora;会あ encontrarse 会う;社しゃ empresa 会社;店みせ tienda;駅えき estación;花はな flor;国くに país;白しろ blanco 白い;空そら cielo;電でん electricidad 電気
`.trim().split('\n').flatMap((line,i)=>line.split(';').map(s=>{
 const [main,...rest]=s.split(' '),end=rest.at(-1),context=/[一-龠]/.test(end)?rest.pop():''
 return {unit:i+1,k:main[0],h:main.slice(1),es:rest.join(' '),context}
}))
const compuestos = `
火山かざん volcán;水曜日すいようび miércoles;月曜日げつようび lunes;木曜日もくようび jueves;土曜日どようび sábado;昨日きのう ayer;明日あした/あす mañana
一日ついたち primer día del mes;一人ひとり una persona;二人ふたり dos personas;三日みっか día tres;四日よっか día cuatro;五日いつか día cinco;六日むいか día seis;七日なのか día siete;八日ようか día ocho;九日ここのか día nueve;十日とおか día diez
去年きょねん año pasado;地下鉄ちかてつ metro;半分はんぶん la mitad;上手じょうず hábil;下手へた poco hábil;一年いちねん un año
女の子おんなのこ niña;男の子おとこのこ niño varón;大人おとな adulto;人口じんこう población;手紙てがみ carta;足音あしおと pasos
学校がっこう colegio/escuela;先生せんせい profesor;学生がくせい estudiante;毎日まいにち todos los días;毎月まいつき/まいげつ todos los meses;毎年まいとし/まいねん todos los años;日本人にほんじん japonés de nacionalidad;父母ふぼ padres;友人ゆうじん amigo cercano;親友しんゆう mejor amigo;日本にほん/にっぽん Japón
南北なんぼく norte y sur;東西とうざい este y oeste;左右さゆう izquierda y derecha;名前なまえ nombre propio;有名ゆうめい famoso;前後ぜんご antes y después
天気てんき tiempo atmosférico;人気にんき popularidad;午前ごぜん antes del mediodía;午後ごご después del mediodía;元気げんき con energía;病気びょうき enfermedad;牛肉ぎゅうにく carne de ternera;牛乳ぎゅうにゅう leche de vaca;自動車じどうしゃ automóvil;自転車じてんしゃ bicicleta;正門せいもん puerta principal
大学だいがく universidad;校長こうちょう director del colegio;大雨おおあめ lluvia fuerte;安心あんしん tranquilidad;安全あんぜん seguridad;高校こうこう instituto de bachillerato
来月らいげつ mes que viene;来年らいねん año que viene;見学けんがく visita de estudio;銀行ぎんこう banco;食堂しょくどう comedor;食事しょくじ comida;入口いりぐち entrada;出口でぐち salida;旅行りょこう viaje
先週せんしゅう semana pasada;来週らいしゅう semana que viene;時間じかん tiempo;日本語にほんご idioma japonés;読書どくしょ lectura;新聞しんぶん periódico;買い物かいもの compras;時計とけい reloj;休日きゅうじつ día libre;週末しゅうまつ fin de semana
今日きょう hoy;今週こんしゅう esta semana;今月こんげつ este mes;今年ことし este año;会社かいしゃ compañía;社長しゃちょう presidente de empresa;外国がいこく país extranjero;外国人がいこくじん extranjero;電車でんしゃ tren;空気くうき aire;電話でんわ teléfono;電気でんき luz eléctrica;花火はなび fuegos artificiales;天国てんごく paraíso;花見はなみ contemplación de los cerezos en flor
`.trim().split('\n').flatMap((line,i)=>line.split(';').map(s=>{
 const [,k,h,es]=s.match(/^(.+?[一-龠])([ぁ-ん/]+) (.+)$/)
 return {unit:i+1,k,h,es,compound:true}
}))
const kanji=[...caracteres,...compuestos]
