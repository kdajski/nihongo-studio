const fs=require('node:fs')
const read=file=>fs.readFileSync(__dirname+'/'+file,'utf8').replace(/\r\n/g,'\n')
const js=['kanji','vocabulario','temario','guias','ejercicios','dialogos','dibujos','pizarra','practica','misiones','correccion','profesor','trazos','trazos-kana','escritura','cero','taller','aventura','tienda','viaje','entrenamiento','estudio','lectura','app'].map(n=>read(n+'.js')).join('\n;\n').replace('/*CLIPS*/',()=>read('voz.json').trim())
new Function(js.replace('/*ART*/','null'))
const version=/^[a-f0-9]{40}$/.test(process.env.GITHUB_SHA)?process.env.GITHUB_SHA:'local'
const studio=read('index.html').replace('</head>','<meta name="revision" content="'+version+'"></head>').replace('/*STYLE*/',()=>read('estilo.css')).replace('/*APP*/',()=>js.replace('/*ART*/',()=>JSON.stringify(read('paisaje.svg'))))
fs.writeFileSync('Nihongo-Studio.html',studio)
fs.writeFileSync('Nihongo-Worker.js',read('servidor.js')+'\nconst studio='+JSON.stringify(studio)+';\n')

