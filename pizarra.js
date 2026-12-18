// Cada grupo comparte una regla. El dibujo cambia el dato necesario para responder.
// Una fila aporta una lectura de escena, un hueco y una frase para ordenar.
function classroom(){
 const groups=`
Para negar una profesión cambia です por じゃありません. Para preguntar conserva です y añade か.
work|私(わたし)は [会社員(かいしゃいん)] です|Soy empleado de una empresa.|会社員 es quien trabaja en una empresa.
!doctor|私(わたし)は 医者(いしゃ) [じゃありません]|No soy médico.|La cruz sobre el médico niega la profesión.
?teacher|先生(せんせい) です [か]|¿Eres profesor?|La interrogación pide la partícula か.

Con の el dueño precede a la cosa. La chica de rojo habla de sí misma.
me . の . bag|これは [私(わたし)] の 鞄(かばん)です|Este es mi bolso.|La chica de rojo es la dueña y habla de sí misma.
mom . の . bag|これは [母(はは)] の 鞄(かばん)です|Este es el bolso de mi madre.|La madre de rosa aparece a la izquierda de の.
teacher . の . bag|これは [先生(せんせい)] の 鞄(かばん)です|Este es el bolso del profesor.|El profesor lleva gafas y puntero.

El precio va antes de 円 y la frase cortés termina en です. 三百 se lee sanbyaku.
pen . 100|この 鉛筆(えんぴつ)は [百円(ひゃくえん)] です|El lápiz cuesta cien yenes.|La etiqueta del lápiz marca 100.
book . 300|この 本(ほん)は [三百円(さんびゃくえん)] です|El libro cuesta trescientos yenes.|En 三百 el sonido de 百 cambia a びゃく.
umbrella . 1000|この 傘(かさ)は [千円(せんえん)] です|El paraguas cuesta mil yenes.|Mil se dice 千, sin 一 delante.

に marca una hora exacta, から abre un intervalo y まで lo cierra. Mira dónde empieza o acaba la flecha.
h8 . study|八時(はちじ) [に] 勉強(べんきょう)します|Estudio a las ocho.|Una sola hora sin flechas indica el momento exacto.
h9 > work|九時(くじ) [から] 働(はたら)きます|Trabajo a partir de las nueve.|El reloj está al inicio de la flecha.
work > h5|五時(ごじ) [まで] 働(はたら)きます|Trabajo hasta las cinco.|El reloj está al final de la flecha.

と indica compañía, で el medio de transporte y へ el destino. Como partícula へ se lee e.
friend > station|友達(ともだち) [と] 駅(えき)へ 行(い)きます|Voy con un amigo a la estación.|El chico de azul te acompaña.
train > station|電車(でんしゃ) [で] 駅(えき)へ 行(い)きます|Voy en tren a la estación.|El tren es el transporte.
plane > flag|飛行機(ひこうき)で 日本(にほん) [へ] 行(い)きます|Voy a Japón en avión.|La flecha acaba en Japón. El hueco va tras el destino.

を señala qué comes o bebes. El verbo final distingue entre beber, comer y leer.
park . water|公園(こうえん)で 水(みず)を [飲(の)みます]|Bebo agua en el parque.|Para líquidos se usa 飲みます.
home . egg|家(いえ)で 卵(たまご)を [食(た)べます]|Como un huevo en casa.|El huevo es comida y se usa 食べます.
library . page|図書館(としょかん)で 新聞(しんぶん)を [読(よ)みます]|Leo el periódico en la biblioteca.|Al periódico le corresponde 読みます.

Con で señalas la herramienta. Mira qué objeto permite realizar la acción.
scissors . card|[はさみ] で 紙(かみ)を 切(き)ります|Corto papel con tijeras.|Las tijeras cortan el papel.
pen . mail|[ペン] で 手紙(てがみ)を 書(か)きます|Escribo una carta con bolígrafo.|El bolígrafo sirve para escribir la carta.
chop . rice|[箸(はし)] で ご飯(はん)を 食(た)べます|Como arroz con palillos.|Los palillos se leen はし.

Delante de un nombre conserva la い de 大きい y 小さい. Con きれい añade な.
big . home|これは [大(おお)きい] 家(いえ)です|Esta es una casa grande.|La casa grande destaca por su tamaño.
small . home|これは [小(ちい)さい] 家(いえ)です|Esta es una casa pequeña.|La señal apunta a lo pequeño.
^flower|これは [きれいな] 花(はな)です|Esta es una flor bonita.|きれい termina en い pero pertenece al grupo な.

好き indica gusto, 嫌い expresa rechazo y 上手 habla de habilidad. Los tres se combinan con が.
+tea|私(わたし)は お茶(ちゃ)が [好(す)き] です|Me gusta el té.|El corazón señala algo que gusta.
!fish . sad|私(わたし)は 魚(さかな)が [嫌(きら)い] です|No me gusta el pescado.|La cara triste junto al pescado indica rechazo.
girl . ^piano|妹(いもうと)は ピアノが [上手(じょうず)] です|Mi hermana pequeña toca bien el piano.|La estrella marca una habilidad de otra persona.

La caja sirve de referencia. Añade の y la posición. Para una llave se emplea あります.
keyTop|鍵(かぎ)は 箱(はこ)の [上(うえ)] に あります|La llave está encima de la caja.|La llave descansa sobre la tapa.
keyInside|鍵(かぎ)は 箱(はこ)の [中(なか)] に あります|La llave está dentro de la caja.|Se ve la llave por la abertura.
keySide|鍵(かぎ)は 箱(はこ)の [横(よこ)] に あります|La llave está al lado de la caja.|La llave queda fuera, justo al lado.

Elige el contador por la clase de objeto. Esta vez siempre son tres.
3*card|はがきを [三枚(さんまい)] 買(か)いました|Compré tres postales.|枚 cuenta objetos planos.
3*camera|カメラを [三台(さんだい)] 買(か)いました|Compré tres cámaras.|台 sirve para aparatos y vehículos.
3*dict|辞書(じしょ)を [三冊(さんさつ)] 買(か)いました|Compré tres diccionarios.|冊 cuenta volúmenes encuadernados.

En A は B より, B es la referencia. El dibujo señala la cualidad que se compara.
train . fast . bus|電車(でんしゃ)は バスより [速(はや)い] です|El tren es más rápido que el autobús.|Las líneas de movimiento indican rapidez.
car . high . bike|車(くるま)は 自転車(じてんしゃ)より [高(たか)い] です|El coche es más caro que la bici.|La flecha hacia arriba representa un precio más alto.
bike . low . car|自転車(じてんしゃ)は 車(くるま)より [安(やす)い] です|La bici es más barata que el coche.|La flecha hacia abajo representa un precio menor.

Con un objeto se usa 欲しい. Para acciones cambia ます por たい.
ask ~ camera|今(いま) カメラが [欲(ほ)しい] です|Ahora quiero una cámara.|カメラ es una cosa, por eso aparece が.
ask ~ tea|今(いま) お茶(ちゃ)を [飲(の)みたい] です|Ahora quiero beber té.|飲みます se transforma en 飲みたい.
ask ~ bread|今(いま) パンを [食(た)べたい] です|Ahora quiero comer pan.|食べます se transforma en 食べたい.

Una petición cortés termina en てください. La forma de 読む termina en んで.
letter . pen|名前(なまえ)を [書(か)いて] ください|Escribe tu nombre, por favor.|書く cambia く por いて.
openBook . eye|本(ほん)を [読(よ)んで] ください|Lee el libro, por favor.|En 読む, む se convierte en んで.
chair . pin|ここに [座(すわ)って] ください|Siéntate aquí, por favor.|座る es del grupo I y cambia る por って.

Fíjate en el signo junto a la cámara. Distingue pedir permiso, darlo y prohibir.
camera . question|写真(しゃしん)を 撮(と)って [もいいですか]|¿Puedo hacer fotos?|El signo de interrogación pide permiso.
camera . ok|写真(しゃしん)を 撮(と)って [もいいです]|Puedes hacer fotos.|La marca verde da permiso. No añadas か.
camera . stop|写真(しゃしん)を 撮(と)って [はいけません]|Está prohibido hacer fotos.|La señal de alto prohíbe la acción.

Sigue el orden de izquierda a derecha. La primera acción se enlaza con てから.
shower > sleep|シャワーを [浴(あ)びて] から 寝(ね)ます|Me acuesto después de ducharme.|浴びる pierde る y toma て.
book > sleep|本(ほん)を [読(よ)んで] から 寝(ね)ます|Me acuesto después de leer.|読む cambia む por んで.
tea > sleep|お茶(ちゃ)を [飲(の)んで] から 寝(ね)ます|Me acuesto después de tomar té.|飲む cambia む por んで, como 読む.

Con ないでください pides que alguien evite la acción. La forma negativa cambia según el grupo.
!window|窓(まど)を [開(あ)けないで] ください|No abras la ventana, por favor.|開ける sustituye る por ない.
!pen|ここに [書(か)かないで] ください|No escribas aquí, por favor.|書く cambia く por か antes de ない.
!speak|ここで [話(はな)さないで] ください|No hables aquí, por favor.|話す cambia す por さ antes de ない.

El verbo anterior a こと debe ir en forma de diccionario. La marca verde indica capacidad.
=jp . speak|日本語(にほんご)を [話(はな)す] ことが できます|Sé hablar japonés.|話します pasa a 話す.
=note . pen|漢字(かんじ)を [書(か)く] ことが できます|Sé escribir kanji.|書きます pasa a 書く.
=note . eye|漢字(かんじ)を [読(よ)む] ことが できます|Sé leer kanji.|読みます pasa a 読む.

Con la forma た más ことがあります cuentas una experiencia.
1回 . plane|飛行機(ひこうき)に [乗(の)った] ことが あります|He viajado en avión alguna vez.|乗る cambia る por った.
1回 . sushi|すしを [食(た)べた] ことが あります|He comido sushi alguna vez.|食べる cambia る por た.
1回 . sea . swim|海(うみ)で [泳(およ)いだ] ことが あります|He nadado en el mar alguna vez.|泳ぐ cambia ぐ por いだ.

Entre amigos se conserva el tiempo y la negación aunque se suprima la cortesía.
昨日 . film|昨日(きのう) 映画(えいが)を [見(み)た]|Ayer vi una película.|見ました pasa a 見た.
昨日 . !film|昨日(きのう) 映画(えいが)を [見(み)なかった]|Ayer no vi ninguna película.|見ませんでした pasa a 見なかった.
明日 . film|明日(あした) 映画(えいが)を [見(み)る]|Mañana veré una película.|Para el futuro informal se usa 見る.

Antes de と思います utiliza la forma simple. Un nombre en presente afirmativo necesita だ.
明日 . cold . thought|明日(あした)は [寒(さむ)い] と 思(おも)います|Creo que mañana hará frío.|寒い ya es una forma simple.
明日 . hot . thought|明日(あした)は [暑(あつ)い] と 思(おも)います|Creo que mañana hará calor.|El sol y el fuego indican 暑い.
明日 . 休 . thought|明日(あした)は [休(やす)みだ] と 思(おも)います|Creo que mañana es día libre.|休み es un nombre y lleva だ antes de と.

Identifica lo que lleva cada persona. El verbo que describe la prenda se coloca antes de 人.
girl . shoe|靴(くつ)を [履(は)いている] 人(ひと)です|Es la persona que lleva zapatos.|履く se usa para los pies y la parte inferior del cuerpo.
boy . hat|帽子(ぼうし)を [かぶっている] 人(ひと)です|Es la persona que lleva sombrero.|かぶる se usa para lo que cubre la cabeza.
friend . specs|眼鏡(めがね)を [かけている] 人(ひと)です|Es la persona que lleva gafas.|Las gafas se llevan con かける.

Con la forma simple seguida de と presentas un resultado previsible. Busca qué hay al girar.
left > bank|左(ひだり)へ 曲(ま)がると、 [銀行(ぎんこう)] が あります|Al girar a la izquierda hay un banco.|El cartel del banco dice 銀行.
turn > school|右(みぎ)へ 曲(ま)がると、 [学校(がっこう)] が あります|Al girar a la derecha hay una escuela.|学校 indica una escuela.
left > library|左(ひだり)へ 曲(ま)がると、 [図書館(としょかん)] が あります|Al girar a la izquierda hay una biblioteca.|El dibujo del libro señala la biblioteca.

La chica de rojo habla. Observa quién realiza el favor y quién lo recibe.
mom > jp > me|母(はは)が 日本語(にほんご)を 教(おし)えて [くれました]|Mi madre me enseñó japonés.|El sujeto con が es quien hace algo por mí.
me > jp > boy|私(わたし)は 弟(おとうと)に 日本語(にほんご)を 教(おし)えて [あげました]|Enseñé japonés a mi hermano pequeño.|Soy yo quien ayuda a otra persona.
me < jp < teacher|私(わたし)は 先生(せんせい)に 日本語(にほんご)を 教(おし)えて [もらいました]|Recibí clases de japonés del profesor.|Yo recibo el favor y el profesor aparece con に.

たら plantea una condición. ても indica que mantienes el plan incluso con mal tiempo.
rain > !park|雨(あめ)が [降(ふ)ったら] 公園(こうえん)へ 行(い)きません|Si llueve, no iré al parque.|La lluvia cambia la decisión. Usa la forma た seguida de ら.
rain > =park|雨(あめ)が [降(ふ)っても] 公園(こうえん)へ 行(い)きます|Aunque llueva, iré al parque.|El visto bueno mantiene el plan bajo la lluvia. Usa て más も.
sun > =park|[晴(は)れたら] 公園(こうえん)へ 行(い)きます|Si hace sol, iré al parque.|El sol es la condición y 晴れる pasa a 晴れたら.
`.trim().split('\n\n')
 const visual=[],pizarra=[]
 groups.forEach((group,i)=>{
  const unit=i+1,[rule,...rows]=group.split('\n')
  const items=rows.map(row=>{
   const [pic,model,es,why]=row.split('|')
   const pieces=bare(model).split(' '),jp=pieces.join('')+'。'
   return {pic,model,es,why,pieces,jp,gap:model.match(/\[(.+?)\]/)[1]}
  })
  items.forEach(({pic,model,es,why,pieces,jp,gap},j)=>{
   const audio=plain(jp),source='pizarra'+unit+'-'+j,base={unit,pic,desc:es,detail:audio+' · '+es,audio,source,tip:why+' '+rule}
   const meanings=items.map(x=>x.es)
   visual.push({...base,m:'visual',key:'visual'+unit+'-'+(j+3),prompt:'¿Qué frase describe el dibujo?',q:'',options:items.map(x=>x.jp),meanings,answer:[audio]})
   pizarra.push({...base,m:'pizarra',key:source+'a',prompt:'Completa la frase de la escena',q:model.replace(/\[.+?\]/,'＿').replaceAll(' ','')+'。',options:items.map(x=>x.gap),meanings,answer:[plain(gap)],hint:es})
   pizarra.push({...base,m:'pizarra',key:source+'b',prompt:'Ordena la frase de la escena',q:es,pieces,answer:[audio],review:true})
  })
 })
 return {visual,pizarra}
}
