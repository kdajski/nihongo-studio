# Nihongo Studio　日本語

## Primeros pasos

[Desde cero](https://nihongo-studio.konraddajski.workers.dev/#cero) ofrece 29 niveles para aprender hiragana y preparar una primera conversación. [Katakana](https://nihongo-studio.konraddajski.workers.dev/#cero/katakana) tiene 19 niveles opcionales con su propio repaso y sus estrellas. Puedes pasar al tema 1 sin cursarlos.

En [Letras](https://nihongo-studio.konraddajski.workers.dev/#cero/tabla), toca un signo para ver la secuencia completa o elige un paso numerado. Dibuja con el dedo o el ratón, levantándolo al terminar cada trazo. El taller compara inicio, dirección, longitud, orden y forma con el modelo, con cierto margen de error. Una variante manuscrita diferente puede requerir otro intento. Puedes desactivar la guía y practicar de memoria. El ✓ queda guardado al completar todos los trazos. Los dibujos se procesan en el navegador y no se envían a la cuenta.

Ganas una, dos o tres estrellas al alcanzar el 80 %, 90 % o 100 %. Se conserva tu mejor marca. Repaso recupera los fallos y los retira al acertar. Al conseguir una estrella en cada parada de la ruta principal, puedes seguir con el tema 1. Puedes abrir cualquier nivel sin perder tu avance.

[Estudiar en la web](https://nihongo-studio.konraddajski.workers.dev/) · [Dibujar kanji](https://nihongo-studio.konraddajski.workers.dev/#escritura)

Curso interactivo en español para practicar japonés inicial. El temario comprende 25 lecciones con explicaciones, ejemplos y diálogos propios. Los 11 bloques de kanji se estudian de forma independiente.

## Estudiar por temas

En [Temario](https://nihongo-studio.konraddajski.workers.dev/#curso) puedes buscar un número, un título o una estructura y filtrar los temas pendientes. Cada guía contiene una frase por partes, tres pasos y una pregunta con explicación. La prueba rápida no altera el progreso. En Ejemplos puedes ocultar el español y escuchar por separado las dos partes de cada diálogo. La pestaña Práctica selecciona la lección que tienes abierta.

El botón de la paleta junto al perfil permite elegir entre Momiji, Matcha, Fuji, Sakura y Yoru. El color se guarda en el navegador, independientemente de la cuenta.

## Práctica

- [Leer dibujos](https://nihongo-studio.konraddajski.workers.dev/#visual) ofrece 150 escenas con tres frases a elegir y corrección explicada. [Pizarra](https://nihongo-studio.konraddajski.workers.dev/#pizarra) añade 75 ejercicios de huecos y 75 de ordenar. Resuelve los [retos ilustrados](https://nihongo-studio.konraddajski.workers.dev/#reto/1) en rondas de hasta cuatro preguntas y colecciona 12 sellos por tema. Cada guía permite alternar seis escenas del tema en «Mira qué cambia» y escuchar el modelo. La chica de rojo representa a quien habla.
- Las ilustraciones originales de `dibujos.js` se incluyen en el HTML y se componen en el navegador. Los ejercicios de vocabulario, kanji, conjugación, contadores, lectura y audio permiten abrir una pista visual que también se muestra tras un fallo. Los simulacros reservan los dibujos para el informe final.

- [Profesor personal y repaso diario](https://nihongo-studio.konraddajski.workers.dev/#profesor). El plan prioriza los errores y los repasos vencidos. Usa hasta 100 resultados recientes, los temas estudiados y el objetivo diario. Se adapta durante la ronda con reglas en el navegador. El historial reciente contiene identificadores y puntuaciones, sin texto escrito por el estudiante.
- [Detective de errores](https://nihongo-studio.konraddajski.workers.dev/#detect). Primero marca el fragmento incorrecto y después escoge su sustituto.
- [Conversaciones simuladas](https://nihongo-studio.konraddajski.workers.dev/#scene). Seis escenas guiadas de tres turnos con selección de frases o escritura. [Comprensión auditiva](https://nihongo-studio.konraddajski.workers.dev/#listen) incluye 25 conversaciones con dos preguntas cada una, velocidad lenta y transcripción. Pulsa Audio para probar tres velocidades y, cuando esté disponible, cambiar la voz. En modo automático, los dispositivos táctiles, el taller y los equipos sin voz japonesa usan la pronunciación preparada para la web. Estas preferencias se guardan en el navegador.
- [Simulacros](https://nihongo-studio.konraddajski.workers.dev/#exam). Cinco bloques de cinco temas con resultados desglosados. También puedes combinar los temas manualmente. Mixto alterna formatos. Difícil pide respuestas escritas en japonés y Redacción pide frases completas. En estas dos dificultades puedes quitar los dictados. La corrección automática se limita a las variantes registradas.

- [Práctica mixta](https://nihongo-studio.konraddajski.workers.dev/#mix) alterna hasta diez tipos de actividad. En cada tema hay seis frases para ordenar, dos contrastes gramaticales y una lectura con dos preguntas. Las frases nuevas también sirven para dictados, huecos, traducciones y diálogos.
- Al fallar, compara tu respuesta con el modelo y lee la explicación. «Otro ejemplo del tema» permite probar otra construcción sin cambiar la nota cuando quedan ejemplos disponibles. En el simulacro las soluciones aparecen al final.
- Al escribir frases puedes combinar los kanji del modelo con sus lecturas. La corrección funciona en el dispositivo mediante reglas y ejemplos. En la práctica de traducción, conversación y ordenación puedes aceptar una alternativa que consideres válida.
- Lectura y escritura de kanji. Selecciona «Sin números» para repasar 100 individuales. La opción de dibujo usa el orden y la forma de los trazos y ofrece seis candidatos. El procesamiento se realiza en el dispositivo.
- Vocabulario bidireccional, conjugación, contadores, dictados a dos velocidades, frases, partículas, diálogos y simulacros con tiempo.
- La corrección usa variantes registradas. En traducción libre se puede validar una alternativa. Los sinónimos de vocabulario registrados dan medio punto.
- El progreso se queda en el navegador en modo invitado. Al registrarte se copia a tu cuenta en D1. No se piden datos de contacto ni existe recuperación de contraseña. Utiliza un alias y una clave única.

## Desarrollo

Con Node.js 26, ejecuta desde la raíz del proyecto los siguientes comandos.

```sh
node compilar.cjs
node pruebas.cjs
node local.cjs
```

Abre http://127.0.0.1:8796 para probar las cuentas en SQLite. El HTML generado se puede abrir directamente en modo invitado. Para escuchar los MP3 locales deja la carpeta voz junto al HTML. El archivo index.html es una plantilla.

## Publicación

Los cambios en main ejecutan las pruebas y publican el Worker y los MP3 mediante la [API de recursos estáticos de Cloudflare](https://developers.cloudflare.com/workers/static-assets/direct-upload/). GitHub Actions utiliza los secretos CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN y D1_ID. La base se vincula como DB. Las tablas se inicializan en la primera solicitud. No se necesita Wrangler.

## Créditos

Material de práctica original organizado según el itinerario de Minna no Nihongo I y los bloques de Nihongo Challenge. Proyecto independiente, sin afiliación a las editoriales. El [programa de Waseda](https://www.waseda.jp/inst/cjl/assets/uploads/2017/02/syllabus.pdf#page=35) sirve de referencia para agrupar caracteres. Los libros, audios originales y documentos de clase se mantienen privados.

Los MP3 de voz son síntesis de los textos de la aplicación con [pyopenjtalk-plus](https://github.com/tsukumijima/pyopenjtalk-plus) y [HTS Voice Mei](https://github.com/tsukumijima/pyopenjtalk-plus/blob/master/pyopenjtalk/htsvoice/LICENSE_mei_normal.htsvoice), MMDAgent Project Team, © 2009–2013 Nagoya Institute of Technology, Department of Computer Science, bajo [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Se han ajustado velocidad, silencios y volumen y convertido a MP3. El índice voz.json asigna cada texto a su archivo. La voz sintética puede cometer errores de lectura o entonación.

Los archivos trazos.js y trazos-kana.js son adaptaciones de [KanjiVG r20260714](https://github.com/KanjiVG/kanjivg/releases/tag/r20260714) © Ulrich Apel. Se seleccionaron los caracteres del curso y se remuestrearon las trayectorias por longitud de arco para su animación y reconocimiento. Estos datos se distribuyen bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
