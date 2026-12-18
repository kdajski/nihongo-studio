const fs=require('node:fs')
const read=file=>fs.readFileSync(__dirname+'/'+file,'utf8').replace(/\r\n/g,'\n')
const js=['kanji','vocabulario','temario','practica','trazos','escritura','app'].map(n=>read(n+'.js')).join('\n;\n')
new Function(js.replace('/*ART*/','null'))
const studio=read('index.html').replace('/*STYLE*/',()=>read('estilo.css')).replace('/*APP*/',()=>js.replace('/*ART*/',()=>JSON.stringify(read('paisaje.svg'))))
fs.writeFileSync('Nihongo-Studio.html',studio)
fs.writeFileSync('Nihongo-Worker.js',read('servidor.js')+'\nconst studio='+JSON.stringify(studio)+';\n')

