# Nihongo Studio　日本語

[Estudiar en la web](https://nihongo-studio.konraddajski.workers.dev/) · [Dibujar kanji](https://nihongo-studio.konraddajski.workers.dev/#escritura)

Curso interactivo en español para practicar japonés inicial. El temario comprende 25 lecciones con explicaciones, ejemplos y diálogos propios. Los 11 bloques de kanji se estudian de forma independiente.

## Estudiar por temas

En [Temario](https://nihongo-studio.konraddajski.workers.dev/#curso) puedes buscar un número, un título o una estructura y filtrar los temas pendientes. Cada guía contiene una frase por partes, tres pasos y una pregunta con explicación. La prueba rápida no altera el progreso. En Ejemplos puedes ocultar el español y escuchar por separado las dos partes de cada diálogo. La pestaña Práctica selecciona la lección que tienes abierta.

El botón de la paleta junto al perfil permite elegir entre Momiji, Matcha, Fuji, Sakura y Yoru. El color se guarda en el navegador, independientemente de la cuenta.

## Práctica

- [Leer dibujos](https://nihongo-studio.konraddajski.workers.dev/#visual) ofrece 75 escenas con tres frases a elegir y corrección explicada. Cada guía permite alternar tres escenas del tema en «Mira qué cambia» y escuchar el modelo. La chica de rojo representa a quien habla.
- Las ilustraciones originales de `dibujos.js` se incluyen en el HTML y se componen en el navegador. Los ejercicios de vocabulario, kanji, conjugación, contadores, lectura y audio permiten abrir una pista visual que también se muestra tras un fallo. Los simulacros reservan los dibujos para el informe final.

- [Profesor personal y repaso diario](https://nihongo-studio.konraddajski.workers.dev/#profesor). El plan prioriza los errores y los repasos vencidos. Usa hasta 100 resultados recientes, los temas estudiados y el objetivo diario. Se adapta durante la ronda con reglas en el navegador. El historial reciente contiene identificadores y puntuaciones, sin texto escrito por el estudiante.
- [Detective de errores](https://nihongo-studio.konraddajski.workers.dev/#detect). Primero marca el fragmento incorrecto y después escoge su sustituto.
- [Conversaciones simuladas](https://nihongo-studio.konraddajski.workers.dev/#scene). Seis escenas guiadas de tres turnos con selección de frases o escritura. [Comprensión auditiva](https://nihongo-studio.konraddajski.workers.dev/#listen) incluye 25 conversaciones con dos preguntas cada una, velocidad lenta y transcripción. La reproducción utiliza las voces japonesas disponibles en el navegador, con preferencia por las locales.
- [Simulacros](https://nihongo-studio.konraddajski.workers.dev/#exam). Cinco bloques de cinco temas con resultados desglosados. También puedes combinar los temas manualmente.

- [Práctica mixta](https://nihongo-studio.konraddajski.workers.dev/#mix) alterna hasta diez tipos de actividad. En cada tema hay seis frases para ordenar, dos contrastes gramaticales y una lectura con dos preguntas. Las frases nuevas también sirven para dictados, huecos, traducciones y diálogos.
- Al fallar, compara tu respuesta con el modelo y lee la explicación. «Otro ejemplo del tema» permite probar otra construcción sin cambiar la nota cuando quedan ejemplos disponibles. En el simulacro las soluciones aparecen al final.
- Al escribir frases puedes combinar los kanji del modelo con sus lecturas. La corrección funciona en el dispositivo mediante reglas y ejemplos. En la práctica de traducción, conversación y ordenación puedes aceptar una alternativa que consideres válida.
- Lectura y escritura de kanji. Selecciona «Sin números» para repasar 100 individuales. La opción de dibujo usa el orden y la forma de los trazos y ofrece seis candidatos. El procesamiento se realiza en el dispositivo.
- Vocabulario bidireccional, conjugación, contadores, dictados mediante la voz japonesa del sistema, frases, partículas, diálogos y simulacros con tiempo.
- La corrección usa variantes registradas. En traducción libre se puede validar una alternativa. Los sinónimos de vocabulario registrados dan medio punto.
- El progreso se queda en el navegador en modo invitado. Al registrarte se copia a tu cuenta en D1. No se piden datos de contacto ni existe recuperación de contraseña. Utiliza un alias y una clave única.

## Desarrollo

Con Node.js 26, ejecuta desde la raíz del proyecto los siguientes comandos.

```sh
node compilar.cjs
node pruebas.cjs
node local.cjs
```

Abre http://127.0.0.1:8796 para probar las cuentas en SQLite. El HTML generado se puede abrir directamente en modo invitado. El archivo index.html es una plantilla.

## Publicación

Los cambios en main ejecutan las pruebas y publican el Worker mediante la API de Cloudflare. GitHub Actions utiliza los secretos CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN y D1_ID. La base se vincula como DB. Las tablas se inicializan en la primera solicitud. No se necesita Wrangler.

## Créditos

Material de práctica original organizado según el itinerario de Minna no Nihongo I y los bloques de Nihongo Challenge. Proyecto independiente, sin afiliación a las editoriales. El [programa de Waseda](https://www.waseda.jp/inst/cjl/assets/uploads/2017/02/syllabus.pdf#page=35) sirve de referencia para agrupar caracteres. No se distribuyen libros, grabaciones ni documentos de clase.

El archivo trazos.js es una adaptación de [KanjiVG r20260714](https://github.com/KanjiVG/kanjivg/releases/tag/r20260714) © Ulrich Apel. Se seleccionaron caracteres del curso y se remuestreó cada trayectoria en diez puntos. Estos datos se distribuyen bajo [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
