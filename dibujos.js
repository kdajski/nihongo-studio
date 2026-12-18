// Ilustraciones originales. Los objetos comparten una cuadrícula de 100 × 100.
// Se registran una sola vez para mantener ligeras las listas de ejercicios.
const dibujos=(()=>{
 const ink='#29394b',white='#fffefa',paper='#fff4d8',skin='#ffdbb8',red='#f07354',pink='#ffafb0',blue='#78b3dd',sky='#c4e6f4',gold='#ffd46c',mint='#84c7a6',teal='#438982',wood='#c68a5c',purple='#b9aadf'
 const path=(d,f='none',s=ink,w=3)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>'
 const rect=(x,y,w,h,f,r=4,s=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'"/>'
 const dot=(x,y,r,f,s=ink,ry=r)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'"/>'
 const text=(x,y,t,size=18,f=ink)=>'<text x="'+x+'" y="'+y+'" stroke="none" fill="'+f+'" font-size="'+size+'" text-anchor="middle" font-weight="700">'+t+'</text>'
 const use=(id,x=50,y=50,size=100)=>'<use href="#ill-'+id+'" x="'+(x-size/2)+'" y="'+(y-size/2)+'" width="'+size+'" height="'+size+'"/>'
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const line=(d,s=ink,w=3)=>path(d,'none',s,w)
 const shine=line('M11 20v14m-7-7h14M89 9v9m-4-4h8','#da8839',4)
 const marks=line('M73 9l-3 9m15-3-7 8m16 2-10 3',red,4)
 const icon={}
 function person(id,hair,shirt,pose='wave',mood='smile',long=false){
  const hand=pose==='wave'?path('M74 67q6-5 5-15l-2-6q1-5 5 0l1-9q2-5 4 0v5l4-6q5-2 2 6l-2 10q0 12-10 22Z',skin)+line('M88 25l2-6m5 11 3-3',red):
    pose==='show'?path('M73 68l7-1 6-5q4-1 2 4l8-1q3 6-11 11l-9 1',skin):''
  const glasses=pose==='teacher'||pose==='glasses'
  const head=(long?path('M22 48Q9 2 47 4Q81 1 77 44L85 67Q64 79 15 68Z',hair):'')+
   path('M24 33C16 26 10 45 24 46C27 71 73 71 76 46C91 44 82 26 76 33Q76 8 52 8Q28 4 24 33Z',skin)+
   path(long?'M22 41Q9 2 48 4Q84 0 77 40L68 30L65 19L60 29L54 19Q49 29 30 30L27 40Z':'M22 40Q13 30 20 18L15 14L30 12Q41 1 54 7L61 2L64 9Q85 12 77 40L70 30L63 21L60 29L53 20Q49 27 33 29L26 39Z',hair)+
   line('M32 17q6-5 13-5','#ffffff60',3)+
   dot(33,48,5,pink,'none',2.6)+dot(68,48,5,pink,'none',2.6)+
   (mood==='joy'?line('M33 41q5-8 9 0m15 0q5-8 9 0'):dot(39,40,2.4,ink,'none',3.6)+dot(61,40,2.4,ink,'none',3.6))+
   (glasses?dot(39,40,8,'none')+dot(61,40,8,'none')+line('M47 40h6'):'')+
   (mood==='sad'?line('M45 54q5-6 10 0M31 33l9-4m20 0 8 4'):mood==='ask'?dot(50,52,3,red):mood==='joy'?path('M43 49q6 2 14 0q-6 15-14 0Z',red):line('M45 51q5 6 10 0'))
  const torso=path('M16 93Q16 62 43 60H60Q76 62 83 92Q50 99 16 93Z',shirt)+path('M39 61q10 20 22 0',skin)+line('M28 80v12m44-11 1 11')
  const prop=pose==='wave'||pose==='show'?path('M66 70l9-8 10 9q-8 15-15 13',shirt):
   pose==='teacher'?path('M36 63l14 7-8 9-9-13m30-3-13 7 9 9 8-13',white)+path('M47 72h6l2 19h-10Z',red)+line('M72 84L94 17',wood,4)+dot(72,81,6,skin):
   pose==='doctor'?line('M36 63v13a7 7 0 0 0 14 0V65M43 83v11')+line('M60 77h11m-5-6v12',red,4):
   pose==='read'?use('openBook',50,80,54)+dot(26,83,5,skin)+dot(74,83,5,skin):
   pose==='me'?path('M31 79l11-2 8-7q5-1 2 5l-3 4q6 8-16 9Z',skin)+path('M26 70l9 8-2 12q-19 2-13-12',shirt):
   pose==='think'?path('M61 87l-7-17-1-8 6-7q6-1 5 4l-3 4 2 4 9 14Z',skin)+path('M59 83l13-8q14 14-4 18Z',shirt):
   pose==='work'?rect(28,66,50,27,sky)+dot(53,79,4,white,'none')+rect(22,92,62,4,blue):
   pose==='hat'?path('M25 26Q25-2 49 6Q74-1 75 26Z',gold)+rect(14,22,72,8,gold):''
  icon[id]=hand+torso+head+prop
 }
 person('me',ink,red,'me','smile',true)
 person('friend','#874f42',blue,'wave','joy')
 person('girl','#874f42',gold,'wave','smile',true)
 person('teacher',ink,teal,'teacher')
 person('doctor','#784e48',white,'doctor','smile',true)
 person('study',ink,red,'read','smile',true)
 person('work','#865844',sky,'work')
 person('mom','#774b43',pink,'show','joy',true)
 person('ask',ink,gold,'think','ask')
 person('sad','#794c40',mint,'think','sad',true)
 person('dad','#564544',sky,'glasses')
 person('hatMan',ink,red,'hat')
 person('boy',ink,mint,'show')
 person('glasses','#9e5e3a',gold,'glasses','smile',true)
 person('you','#534658',blue,'wave','smile',true)
 icon.openBook=path('M6 22Q29 14 50 28Q73 14 94 22V81Q72 74 50 86Q29 74 6 81Z',white)+line('M50 28v58M15 36l25 5m-25 8 25 5m-25 8 15 3m31-23 23-5m-23 18 23-5m-23 18 13-3',teal)
 const book=(c,t)=>rect(16,12,68,80,c,7)+rect(16,77,68,15,white,6)+line('M27 13v63M30 85h53')+rect(35,25,40,32,paper,3)+text(55,48,t,t.length>2?14:20)
 icon.book=book(mint,'')+line('M42 35h26m-26 9h17',teal,4);icon.dict=book(red,'ABC');icon.jp=book(blue,'あ');icon.diary=book(gold,'日記')
 icon.page=rect(18,8,64,84,white)+rect(28,19,44,12,blue,1)+rect(29,40,15,23,pink,1)+line('M52 42h19m-19 10h19m-19 9h15M29 72h42m-42 9h35')
 icon.pen=path('M10 89l9-29L72 7q12-1 21 20L40 81Z',gold)+path('M19 60l21 21-30 8Z',skin)+path('M15 74l10 10-15 5Z',ink)+path('M61 18l11-11q13-1 21 20L82 38Z',pink)+line('M30 68l39-39')
 icon.key=path('M43 52L77 17h15v14h-9v12H72v9L56 67A25 25 0 1 1 43 52Z',gold)+dot(28,72,7,white)
 icon.umbrella=path('M50 6V79C50 99 25 97 29 81','none',ink,5)+path('M6 51Q12-24 94 51Q83 42 68 51Q48 42 32 51Q18 42 6 51Z',red)+path('M32 51Q31 24 50 14Q67 27 68 51Q50 42 32 51Z',pink)
 icon.bag=path('M33 43V26Q50-4 67 26V43','none',ink,7)+path('M18 35H82L91 87Q50 99 9 87Z',wood)+path('M17 33H83V57Q53 70 17 57Z',gold)+rect(43,54,14,16,paper)
 icon.box=path('M9 29L49 10L92 28V73L52 94L9 75Z',gold)+path('M9 29L52 48L92 28L49 10Z',paper)+path('M52 48L92 28V73L52 94Z',wood)+path('M28 20L69 40V55L78 50V35L39 15Z',white)+line('M19 62l13 6')
 icon.chair=rect(17,7,66,35,wood,9)+line('M24 41v49M76 41v49',ink,6)+rect(11,49,78,11,gold)
 icon.desk=rect(11,54,78,11,wood)+rect(16,65,8,28,gold)+rect(76,65,8,28,gold)
 icon.cat=path('M18 53L13 16L38 30Q53 26 62 30L86 16L82 53Q100 88 50 89Q1 88 18 53Z',paper)+path('M39 31l4 14 7-14 7 14 5-14',gold)+dot(35,57,3,ink)+dot(66,57,3,ink)+path('M46 64h8l-4 4Z',pink)+line('M50 68q-7 10-12 3m12-3q7 10 12 3M5 61l18 3m-17 9 17-3M77 64l18-3m-18 9 17 3')
 icon.dog=dot(50,52,34,gold)+path('M34 22Q5 16 6 56Q22 75 34 22M66 22Q95 16 94 56Q78 75 66 22Z',wood)+dot(36,48,3,ink)+dot(64,48,3,ink)+dot(50,68,20,white,'none',14)+dot(50,60,6,ink,ink,4)+path('M43 70Q51 76 57 70Q56 99 43 86Z',pink)
 icon.tree=rect(44,55,12,37,wood)+path('M23 70Q-3 60 17 36Q20 21 32 21Q50-8 69 21Q86 22 83 37Q106 69 64 73Z',mint)+line('M50 77V35m0 23 14-14m-14 18L34 50',teal)
 icon.sun=dot(50,50,26,gold)+many(8,i=>'<g transform="rotate('+45*i+' 50 50)">'+line('M50 8v9','#e58837',6)+'</g>')
 icon.moon=path('M63 9Q18 55 88 68A41 41 0 1 1 63 9Z',gold)+path('M74 14l4 11 11 5-11 4-4 11-4-11-11-4 11-5Z',gold)
 icon.cloud=path('M24 68C-1 69-2 35 23 36C25 6 71 5 71 34C99 26 102 66 79 68Z',white)
 icon.rain=use('cloud',50,38,95)+line('M27 62l-8 16m30-16-12 26m34-26L59 88m27-26-8 16','#4884be',5)
 icon.snow=use('cloud',50,36,95)+many(5,i=>dot(14+i*18,66+14*(i%2),5,white,blue))
 icon.water=path('M50 6C51 19 84 47 82 62C80 102 19 101 18 62C17 45 44 21 50 6Z',blue)+line('M32 58q-3 15 14 21',white,6)
 icon.sea=dot(65,40,20,gold)+many(3,i=>path('M6 '+(46+i*14)+'q11-11 22 0t22 0t22 0t22 0v11q-11 11-22 0t-22 0t-22 0t-22 0Z',[sky,blue,teal][i]))
 icon.fuji=dot(69,28,18,red,'none')+path('M3 83Q31 50 39 22H60Q69 52 97 83Z',blue)+path('M27 51L39 22H60L73 50L59 44L51 54L41 42Z',white)+line('M17 89H84M23 72l9-12m39 3 6 9')
 icon.flower=many(5,i=>'<g transform="rotate('+i*72+' 50 49)">'+dot(50,28,17,pink,ink,21)+'</g>')+dot(50,49,13,gold)
 icon.heart=path('M50 89C-43 27 36-12 50 34C65-12 143 27 50 89Z',red)+line('M22 37q2-10 11-9',white,5)
 icon.ok=dot(50,50,38,white,teal)+line('M28 48l16 16 29-34',teal,9)
 icon.no=dot(50,50,38,white,red)+line('M34 34l32 32m-32 0 32-32','#be432f',9)
 icon.question=path('M35 79Q8 74 8 44Q6 10 50 10Q94 11 92 44Q91 76 55 79L28 93Z',white)+text(50,63,'?',53)
 icon.yen=dot(50,50,41,gold)+dot(50,50,33,paper,'#b87733')+text(50,68,'¥',50)
 icon.gift=rect(13,40,74,47,pink)+rect(8,31,84,16,red)+path('M50 33C2 34 32-17 50 33C73-15 100 35 50 33Z',gold)+rect(43,31,14,56,gold,1)
 icon.mail=rect(7,22,86,57,paper)+path('M8 24L45 56Q50 61 55 56L92 24',white)+line('M8 78l30-26m54 26L62 52')+use('heart',50,57,28)
 icon.photo=rect(6,16,88,70,white)+rect(14,24,72,48,sky,1)+dot(69,37,9,gold)+path('M15 69L38 35L59 63L71 51L85 70Z',mint)
 icon.camera=rect(9,27,82,55,teal,9)+path('M13 27h17l8-12h25l9 12h16v13H13Z',sky)+dot(50,55,21,white)+dot(50,55,15,ink)+dot(55,49,5,sky,'none')+rect(16,31,11,6,gold)
 icon.phone=rect(23,5,54,90,ink,10)+rect(27,12,46,71,sky,5)+dot(50,89,3,white,'none')+path('M36 30l7-3 5 11-5 5Q48 53 55 54l5-5 7 7-4 8Q39 63 33 35Z',mint)+marks
 icon.pc=rect(10,14,80,59,ink,6)+rect(16,20,68,46,sky)+path('M10 73H90L98 85H2Z',white)+line('M39 80h22M52 28l-9 18m23-18L49 58',white,4)
 icon.tv=rect(6,21,88,60,teal,8)+rect(13,29,59,43,sky)+line('M24 6l22 15L65 5M19 83l-5 9m65-9 5 9')+dot(83,40,5,gold)+dot(83,60,5,white)
 icon.music=path('M27 74V24L80 9V65H73V27L34 39V74Z',ink)+dot(20,76,15,red,ink,11)+dot(66,66,15,teal,ink,11)+shine
 icon.piano=rect(4,21,92,59,white)+many(6,i=>line('M'+(17+i*13)+' 21v58'))+[17,30,56,69,82].map(x=>rect(x-4,21,8,34,ink,1)).join('')
 icon.film=rect(7,31,86,56,ink)+path('M8 32L88 8L92 22L10 45Z',ink)+many(4,i=>line('M'+(17+19*i)+' '+(32-5.8*i)+'l11 8',white,6))+path('M43 48l22 13-22 14Z',white)
 icon.ball=dot(50,50,38,white)+path('M33 44L50 31L67 44L60 63H40Z',ink)+line('M50 32V13M34 45L15 39m25 24L28 79m32-16 12 16m-5-34 18-6',ink,4)
 const clock=(h,min=0)=>dot(50,50,42,red)+dot(50,50,35,white)+many(12,i=>'<g transform="rotate('+30*i+' 50 50)">'+line('M50 20v3')+'</g>')+'<g transform="rotate('+(30*h+min/2)+' 50 50)">'+line('M50 50v-18',ink,5)+'</g><g transform="rotate('+min*6+' 50 50)">'+line('M50 50v-25')+'</g>'+dot(50,50,3,gold)
 for(let i=1;i<=12;i++)icon['h'+i]=clock(i)
 icon.h930=clock(9,30)
 icon.watch=rect(35,5,30,90,wood)+use('h3',50,50,74)
 const cal=t=>rect(10,18,80,70,white,8)+rect(10,14,80,20,red)+line('M27 8v14m46-14v14',ink,5)+text(50,72,t,t.length>2?21:29)
 for(const t of ['月','火','水','木','金','土','日','今','年','1週','2回','3回','1回','毎日','休','月曜','昨日','明日','今月','1年'])icon[t]=cal(t)
 icon.sleep=rect(9,27,83,60,sky,9)+rect(14,32,31,34,white,10)+dot(34,48,13,skin)+line('M26 48h4m7 0h4')+path('M12 60Q29 68 43 47Q57 25 91 45V82H12Z',purple)+text(58,29,'Z',21)+text(77,19,'z',22)
 icon.lamp=path('M40 77C39 52 16 62 20 33C27-6 81 4 80 38C79 57 61 54 60 77Z',gold)+line('M49 73V53L38 42m11 11 12-11M39 80h22m-19 7h16m-13 6h10')+marks
 icon.window=rect(11,14,78,73,white)+rect(17,21,66,59,sky)+use('sun',50,45,36)+path('M17 21L3 9V90L17 80ZM83 21L97 9V90L83 80Z',mint)+line('M1 50h14m70 0h12')
 icon.door=rect(18,9,65,84,wood)+rect(25,15,51,78,paper)+path('M25 15L65 26V96L25 93Z',gold)+dot(56,60,4,ink)
 icon.push=rect(12,9,76,82,sky,12)+dot(50,44,27,white)+dot(50,44,20,red)+path('M38 94L27 67Q27 60 35 64L43 72V45Q50 34 55 45V61L76 68V94Z',skin)+marks
 icon.wash=path('M14 41V19Q14 12 23 12H54Q61 12 61 21V40H43V28H29V41Z',sky)+line('M49 46v13m8-13v8',blue,4)+path('M8 85l20-22q5-4 18 2l26-4q14 1 4 9L40 92l-16 2Z',skin)+dot(65,49,6,white,blue)+dot(78,36,9,white,blue)
 icon.shower=path('M13 90V27Q30-13 51 24Q73 19 80 44H27Q31 26 39 25Q31 14 26 30V90Z',sky)+many(4,i=>line('M'+(38+i*13)+' 52v9m0 8v10',blue,4))
 icon.brush=rect(43,23,11,71,teal)+rect(43,10,12,35,white)+many(5,i=>line('M55 '+(14+i*7)+'h19',blue,4))+shine
 icon.pill=rect(5,35,48,52,white,8)+rect(10,24,38,12,teal)+line('M18 60h22m-11-11v22',red,7)+'<g transform="rotate(31 72 61)">'+rect(58,34,26,54,white,13)+path('M58 60V47a13 13 0 0 1 26 0v13Z',red)+'</g>'
 icon.scissors=path('M45 49L79 7Q94 5 54 59Z',sky)+path('M50 59L20 12Q18 2 34 12L56 48Z',sky)+line('M52 53L40 69m13-16 10 16',ink,5)+dot(32,77,13,'none',red)+dot(68,77,13,'none',red)+dot(52,52,4,gold)
 icon.shoe=path('M10 39L40 28Q49 50 80 55Q94 57 93 79Q78 88 8 81Z',red)+path('M9 71Q61 76 94 68V80Q70 86 8 81Z',white)+line('M45 42l-7 11m19-5-7 10m18-6-6 10',white,4)
 icon.shirt=path('M33 8Q50 25 67 8L96 26L84 47L72 42V91H28V42L16 47L4 26Z',blue)+line('M33 9Q51 40 67 9M29 81H71',white,4)+rect(51,41,14,14,sky,2)
 icon.hat=dot(50,68,46,gold,ink,15)+path('M20 65L27 29Q49 19 73 29L80 65Q52 76 20 65Z',gold)+path('M21 57Q52 64 79 57L80 66Q52 76 20 66Z',red)
 icon.specs=dot(26,54,20,sky)+dot(74,54,20,sky)+line('M46 51h8M6 48l6-20m82 20-6-20')+line('M15 54l8-10m40 10 8-10',white,5)
 const building=(sign,col=red)=>rect(15,28,70,61,paper)+rect(9,22,82,13,col)+rect(40,64,20,25,sky)+line('M50 64v23M8 90h85')+many(4,i=>rect(21+i*16,43,11,12,blue,1))+rect(28,9,44,25,white)+text(50,28,sign,sign.length>2?12:17)
 for(const [id,t,c] of [['school','学校',gold],['bank','銀行',teal],['station','駅',red],['office','会社',blue],['library','本',teal],['clinic','✚',red],['museum','美術館',purple],['post','〒',red],['uni','大学',gold],['hotel','H',teal]])icon[id]=building(t,c)
 icon.board=rect(4,12,92,68,teal)+line('M6 81h88M22 84l-4 10m59-10 4 10',wood,7)+text(50,58,'あい',29,white)+rect(56,73,23,6,gold)
 icon.home=rect(19,38,62,51,paper)+path('M6 46L50 9L94 46H78L50 25L21 46Z',red)+rect(31,56,17,33,wood)+rect(57,55,15,16,sky,1)+line('M10 90h80')
 icon.shop=rect(14,37,72,52,paper)+rect(23,51,22,38,sky)+rect(52,51,26,21,blue)+many(5,i=>path('M'+(6+i*17.6)+' 36l'+(8-i*3.2)+'-23h14.4l'+(i*3.2-4.8)+' 23q-9 19-17.6 0Z',i%2?white:red))
 icon.town=use('home',31,52,58)+use('office',71,58,66)+use('tree',13,69,32)+use('tree',51,71,42)+line('M4 91h92')
 icon.kyoto=path('M23 92L30 17H41L35 92ZM65 92L59 17H70L77 92Z',red)+rect(11,34,78,8,red,1)+path('M6 6Q50 18 94 6L90 20Q50 29 10 20Z',red)+rect(45,21,10,14,wood)
 icon.bridge=path('M4 63Q50 23 96 63V77Q50 37 4 77Z',wood)+line('M4 45Q50 5 96 45M12 40v15m38-29v15m38-1v15',red,5)+line('M8 86q7-7 14 0t14 0t14 0t14 0t14 0t14 0',blue,4)
 icon.turn=path('M18 90V30H61V11L93 40L61 70V51H39V90Z',red)
 icon.pin=path('M50 94Q14 56 18 34C22-6 78-6 82 34Q87 56 50 94Z',red)+dot(50,35,14,white)
 icon.light=rect(31,5,38,90,ink,10)+[red,gold,mint].map((c,i)=>dot(50,22+i*28,11,c)).join('')
 icon.walk=dot(56,14,10,gold)+line('M22 49l14-17 16-2 12 18 17 2M42 55l-8 22-18 10m26-32 19 12 8 24',ink,9)+line('M50 32l-7 22',teal,18)
 icon.bike=dot(22,67,18,'none')+dot(78,67,18,'none')+line('M22 67l15-26h31L45 67H22m23 0L32 29M78 67L62 21H52',teal,5)+line('M24 28h17',ink,6)
 const wheels=dot(24,73,9,ink)+dot(74,73,9,ink)+dot(24,73,4,white)+dot(74,73,4,white)
 icon.bus=rect(5,19,90,54,gold,9)+many(4,i=>rect(11+i*21,28,16,23,sky,2))+rect(71,28,15,41,sky,2)+line('M9 58h57',red,5)+wheels
 icon.car=path('M6 72V49L20 44L33 23H64L80 44Q93 46 95 60V72Z',red)+path('M28 44L37 29H60L70 44Z',sky)+line('M48 30v13M86 56h6',white,4)+wheels
 icon.train=rect(16,7,68,73,white,13)+rect(23,19,54,30,sky)+line('M17 57h66',teal,7)+line('M50 20v28M32 80L16 95M68 80L85 95M30 88h40',ink,4)+dot(29,69,5,gold)+dot(71,69,5,gold)
 icon.plane=path('M5 54L39 37L43 16Q50-6 57 16L61 37L95 54V65L60 57L56 77L68 87V94L50 90L32 94V87L44 77L40 57L5 65Z',white)+line('M45 25h10M45 68h10',blue,6)
 icon.boat=path('M5 61H94L75 84H23Z',teal)+path('M50 7V57H12ZM57 18V57H85Z',white)+line('M8 90q7-6 14 0t14 0t14 0t14 0t14 0t14 0',blue)
 icon.flag=rect(6,19,88,62,white)+dot(50,50,19,red,'none')
 icon.map=path('M6 25L35 11L66 25L94 11V77L66 91L35 77L6 91Z',mint)+line('M35 11v66m31 14V25')+use('pin',52,45,66)
 icon.apple=path('M50 34C0 3 4 97 40 91Q49 87 61 91C94 95 101 0 50 34Z',red)+line('M50 38q6-19-3-29',wood,5)+path('M53 28Q55 6 80 10Q75 30 53 28Z',mint)+line('M26 44l-2 10',white,5)
 icon.tea=path('M70 45Q100 36 93 57Q92 67 72 68',white)+path('M11 38H79Q78 81 45 81Q14 81 11 38Z',white)+dot(45,38,34,mint,ink,8)+line('M8 85h78M36 21Q26 12 35 7m17 14q-8-7 0-15',teal)
 icon.rice=path('M12 56Q9 39 20 39Q22 26 32 28Q38 11 52 22Q76 16 80 39Q95 37 88 58Z',white)+path('M9 51Q16 85 50 85Q84 85 91 51Z',blue)+line('M35 87h30M36 39l3-3m20 6 4-5')
 icon.bread=path('M14 83V51Q-4 41 16 25Q44 3 82 22Q99 32 85 52V83Z',gold)+path('M22 75V48Q8 34 29 27Q58 16 76 30Q87 39 77 48V75Z',paper)
 icon.egg=path('M52 89Q4 90 8 61Q7 38 24 33Q26 3 59 12Q96 17 87 44Q111 86 52 89Z',white)+dot(49,49,20,gold)
 icon.fish=path('M72 48L95 26V75L73 56Q28 93 4 50Q28 9 72 48Z',blue)+line('M29 31q21 19 0 38m20-29 9 10-9 10')+dot(19,47,3,ink)
 icon.sushi=rect(13,44,74,35,white,15)+path('M5 53Q10 18 36 22H76Q93 22 95 46L7 57Z',red)+line('M35 27L23 48m35-21L46 46m33-19L68 42',paper,5)
 icon.meal=rect(6,14,88,72,red,10)+rect(12,20,40,59,paper)+use('rice',32,50,45)+use('egg',69,36,35)+use('fish',69,62,41)
 icon.cake=path('M12 36L64 17L89 40V78L12 87Z',gold)+path('M11 36L65 17L89 40L12 48Z',white)+line('M15 65l71-8',white,7)+dot(52,24,12,red)
 icon.pot=rect(13,35,74,48,pink,14)+rect(9,31,82,12,red)+rect(42,21,16,10,ink)+line('M4 53h9m74 0h9M23 22l-5-10M77 22l4-10',ink,5)
 icon.chop=use('fish',41,65,78)+line('M40 55L76 5M43 57L94 14',wood,5)
 icon.swim=dot(67,49,16,skin)+path('M50 48Q50 25 75 33L85 42Z',blue)+line('M20 65l25-9-23-18 17-17',ink,11)+line('M20 65l25-9-23-18 17-17',skin,6)+many(2,i=>line('M7 '+(69+13*i)+'q7-7 14 0t14 0t14 0t14 0t14 0t14 0',i?teal:blue,5))
 icon.tag=path('M9 45L47 7L91 12L95 49L53 91Z',gold)+dot(77,25,6,white)+text(48,66,'¥',34)
 icon.stamp=rect(17,10,66,80,white,1)+use('fuji',50,45,57)+text(50,81,'85',17)
 icon.card=rect(7,22,86,56,white)+line('M48 29v40M54 54h30M54 64h21')+rect(70,28,15,17,pink)+use('flower',28,50,36)
 icon.broom=path('M9 82L23 46L50 56L47 94Z',gold)+line('M17 83l8-18m2 22 6-21m4 24 3-18M37 50L73 9',wood,6)
 icon.laundry=rect(16,7,68,86,white)+rect(16,7,68,22,sky)+dot(65,18,6,teal)+dot(49,59,24,blue)+line('M29 56q9-9 19 0t20 0',white,4)
 icon.smoke=rect(6,57,79,15,white)+rect(6,57,23,15,gold)+line('M80 49q-18-9 0-20t1-19',blue,5)
 icon.balloon=path('M32 72C-10 64 1 14 48 14C96 9 109 69 57 75L30 90Z',white)+[29,48,67].map(x=>dot(x,45,4,teal)).join('')
 icon.clock=icon.h3
 icon.fast=use('train',63,54,84)+line('M7 31h19M1 47h25M12 63h14',red,4)
 icon.doorway=use('door',39,53,90)+line('M52 49h43m-13-11 13 11-13 11',red,6)
 icon.left='<g transform="translate(100 0) scale(-1 1)">'+icon.turn+'</g>'
 icon.money=rect(6,26,88,49,mint)+use('yen',50,51,55)
 icon.suitcase=rect(32,7,36,31,white)+rect(17,23,66,65,blue,9)+line('M28 88v5m44-5v5M37 29v52m26-52v52',ink,4)+rect(53,42,24,15,gold)
 icon.fire=path('M48 7Q56 24 28 51L19 37Q-8 92 50 93Q108 79 76 26L70 43Z',red)+path('M52 40Q22 87 48 89Q74 86 52 40Z',gold)
 icon.talk=use('friend',32,62,68)+use('me',76,66,56)+use('balloon',59,21,44)
 icon.family=use('dad',30,42,65)+use('mom',70,42,65)+use('boy',50,71,56)
 icon.friends=use('me',29,54,61)+use('friend',71,54,61)
 icon.park=use('tree',35,50,93)+use('tree',73,63,65)+line('M9 94h85')
 icon.books=use('book',23,46,51)+use('dict',49,47,51)+use('jp',77,47,51)
 icon.under=use('chair',50,47,96)+use('cat',50,78,43)
 icon.over=use('desk',50,48,100)+use('key',49,34,48)
 icon.onSeat=use('chair',50,47,96)+use('bag',52,36,34)
 icon.inside=use('box',50,58,83)+use('key',53,28,54)+path('M15 41L52 58L85 41V71L51 94L15 79Z',gold)+line('M52 58v35')
 icon.inBox=use('box',50,58,83)+use('photo',51,28,54)+path('M15 41L52 58L85 41V71L51 94L15 79Z',gold)+line('M52 58v35')
 icon.place=use('desk',50,48,100)+use('books',50,37,73)
 icon.top=use('chair',50,48,98)+use('cat',50,34,38)
 icon.beside=use('chair',34,50,81)+use('cat',75,65,48)
 icon.garden=use('home',32,54,68)+use('tree',75,61,57)
 icon.stop=path('M31 8H69L92 31V69L69 92H31L8 69V31Z',red)+rect(22,43,56,14,white,1,'none')
 icon.high=path('M49 6L16 41H37V93H61V41H82Z',red)
 icon.low='<g transform="rotate(180 50 50)">'+icon.high+'</g>'
 icon.country=dot(50,50,42,sky)+path('M17 27Q42 1 50 17L43 37L26 40L8 48ZM26 51L54 61L39 85L31 66ZM84 29L60 45L75 71L90 60Z',mint)
 icon.road=path('M9 94L43 8H57L91 94Z',teal)+line('M50 22v10m0 10v17m0 13v13',white,5)
 icon.note=rect(13,13,74,74,white,9)+text(50,65,'漢',45)
 icon.hot=use('sun',38,35,66)+use('fire',70,65,62)
 icon.cold=use('snow',50,47,98)
 icon.arrive=use('pin',54,49,91)+line('M6 25h16M3 42h17M8 59h14',red,4)
 icon.help=path('M8 68l24-12 24 3q8 6-6 9h11l25-13q10 3 4 11L55 87 8 83Z',skin)+use('heart',50,31,59)
 icon.tools=path('M17 74L58 42Q45 13 77 8L67 26L78 36L94 23Q95 54 70 53L32 91Q9 95 17 74Z',sky)+dot(26,80,4,white)
 icon.gram=use('openBook')+use('pen',68,35,65)
 icon.red=dot(50,50,33,red);icon.blue=dot(50,50,33,blue);icon.white=dot(50,50,33,white);icon.black=dot(50,50,33,ink);icon.green=dot(50,50,33,teal)
 icon.ahead=use('box',40,37,69)+use('cat',55,65,68)
 icon.behind=use('cat',50,29,60)+use('box',50,60,74)
 icon.outside=use('box',32,49,66)+use('key',74,63,51)
 icon.near=use('me',24,51,60)+use('boy',78,52,51)+use('book',25,78,42)
 icon.there=use('me',24,51,60)+use('boy',78,52,51)+use('book',76,78,42)
 icon.far=use('me',24,68,50)+use('boy',74,68,50)+use('book',50,23,37)
 icon.stairs=path('M6 80H24V64H43V46H62V28H80V10H95V92H6Z',sky)
 icon.clockwise=path('M26 80A40 40 0 1 1 85 61L72 56A26 26 0 1 0 37 69Z',gold)+path('M61 49L72 77L95 55Z',gold)
 icon.turtle=dot(41,54,31,mint)+dot(81,50,13,mint)+dot(85,47,2,ink)+path('M9 61Q38-7 73 61Z',teal)+line('M16 62h56M26 80l-6 7m32-6 6 6')
 icon.face=dot(50,50,39,skin)+dot(36,43,3,ink)+dot(64,43,3,ink)+line('M35 61q15 18 30 0')
 icon.eye=path('M5 50Q50-7 95 50Q50 107 5 50Z',white)+dot(50,50,20,blue)+dot(50,50,11,ink)+dot(54,44,4,white,'none')
 icon.mouth=path('M9 45Q28 21 50 32Q74 21 91 45Q53 106 9 45Z',pink)+line('M10 45q40 14 80 0')
 icon.ear=path('M26 61C-4-7 94-7 82 43L63 76Q44 111 33 73Z',skin)+line('M34 40Q47 11 65 34Q70 46 53 53Q42 56 48 69')
 icon.hand=path('M29 61L22 28Q24 19 32 26L39 49L36 12Q42 5 47 12L51 46L55 7Q63 3 65 11L63 49L73 19Q81 14 83 23L76 65Q70 99 40 91Q26 88 8 56Q9 45 18 52Z',skin)+line('M29 61q14 1 16 15')
 icon.leg=path('M37 9H69L64 80Q64 91 53 91H15Q3 74 34 71Z',skin)+path('M33 8H73L70 49H32Z',blue)
 icon.hair=use('me')+line('M82 7L69 16m4-10-4 10 12 1',red,5)
 icon.bottle=rect(34,8,32,14,teal)+path('M35 22H65L76 36V91H24V36Z',white)+rect(24,44,52,31,sky,1)+use('water',50,59,25)
 icon.meat=path('M19 38Q38-6 72 26Q107 38 81 72Q7 106 9 61Z',pink)+dot(65,49,13,white)+line('M28 45l16 14m-18 2 9 7',white)
 icon.plant=path('M48 89Q47 7 11 20Q9 76 48 70Q97 66 89 9Q49 12 48 74',mint)+line('M48 89L73 29M48 73L27 43',teal)
 icon.horse=path('M8 57L37 25L34 7L50 19L65 8V23Q83 35 85 90H40L48 62Q9 97 8 57Z',wood)+dot(40,39,3,ink)+dot(18,60,2,ink)+line('M66 26Q84 47 86 82',ink,8)
 icon.cow=path('M11 16Q12 32 39 27H61Q88 32 89 16Q100 43 75 44H25Q1 44 11 16Z',gold)+rect(18,22,64,62,white,23)+dot(38,44,13,ink)+dot(38,45,3,white)+dot(65,45,3,ink)+rect(16,60,68,29,pink,14)+dot(35,73,3,ink)+dot(65,73,3,ink)
 icon.river=path('M17 7C102 29-19 53 23 95H84C35 59 127 43 64 7Z',blue)+line('M48 22q16 4 5 18m-12 22q-5 5-1 16',white,4)
 icon.wc=rect(6,18,88,64,blue)+text(50,62,'WC',32,white)
 icon.shelf=rect(9,8,82,84,wood)+rect(15,14,70,31,paper)+rect(15,51,70,34,paper)+many(6,i=>rect(18+i*10,20+i%3*3,9,24-i%3*3,[red,blue,mint][i%3],1))
 icon.fridge=rect(22,4,56,91,sky)+line('M23 39h54M34 20v10m0 22v20',ink,4)
 icon.seasons=use('flower',28,23,45)+use('sun',74,23,42)+use('plant',28,72,48)+use('snow',74,72,50)
 icon.star=path('M50 6L65 35L96 39L73 62L78 93L50 77L21 93L26 62L4 39L35 35Z',gold)
 icon.trophy=path('M24 24H6Q7 55 38 54M76 24H94Q93 55 62 54M22 12H78Q78 64 55 62V79H72V90H28V79H45V62Q22 64 22 12Z',gold)+use('star',50,36,35)
 icon.empty=dot(50,50,37,white,teal)
 icon.half=icon.empty+path('M50 13A37 37 0 0 0 50 87Z',mint)
 icon.full=dot(50,50,37,mint,teal)
 icon.timer=rect(20,8,60,9,wood)+rect(20,84,60,9,wood)+path('M25 17Q25 37 46 50Q25 63 25 84H75Q75 63 54 50Q75 37 75 17Z',white)+path('M32 29H68L50 50ZM31 80L50 67L69 80Z',gold)
 icon.speak=use('me',34,60,80)+use('balloon',77,26,48)
 icon.thought=dot(53,42,41,white,ink,34)+dot(27,81,6,white)+dot(17,92,3,white)+text(53,50,'…',36)
 icon.letter=rect(13,10,74,80,white)+line('M24 26h50m-50 13h40m-40 13h50m-50 13h30',teal)+use('pen',75,73,50)
 icon.arrow=path('M7 39H59V17L94 50L59 83V61H7Z',red)
 icon.backward='<g transform="translate(100 0) scale(-1 1)">'+icon.arrow+'</g>'
 icon.big=use('tree',44,48,98)+use('tree',82,74,36)
 icon.small=use('tree',34,54,61)+use('tree',78,70,31)+use('pin',79,34,41)
 icon.floor=rect(25,6,52,88,paper)+line('M26 35h50M26 65h50')+text(51,58,'2F',23)
 icon.spa=rect(7,51,86,35,sky,11)+many(3,i=>line('M'+(26+i*24)+' 43q10-8 0-17t0-17',red,4))
 icon.moneybag=path('M38 31L24 9L75 9L61 31Q119 93 50 93Q-18 93 38 31Z',gold)+line('M34 30h32',red,6)+text(50,75,'¥',34)
 icon.dots=many(3,i=>dot(22+28*i,50,10,[teal,red,gold][i]))
 for(const t of ['100','1000','1万','1億','1','2','3','4','5','6','7','8','9','10','0','1/2','1h','2h','24h','A','B','A=B','!','…','?','私','か','も','の','と','に','で','は','を','な','い','OK','S','N','E','W','ABC','ES','MX','¥?','¥1000','0回','日曜','今週','来週','先週','来月','去年','来年','毎月','毎年','あ','？','11','5時'])icon[t]=rect(5,16,90,68,white,18)+text(50,62,t,Math.min(42,124/t.length))
 icon.ticket=rect(9,24,82,52,gold)+line('M68 29v40M19 38h38M19 48h29M19 60h34')
 icon.bell=path('M12 71Q18 19 50 22Q82 19 88 71Z',gold)+rect(7,70,86,10,ink)+line('M50 22V10M42 10h16',ink,5)+marks
 icon.orange=dot(50,56,36,'#ffb44d')+path('M50 25Q58 2 77 9Q75 29 50 25Z',mint)+line('M30 43l-4 9',white,5)
 icon.leaf=path('M46 76L9 54L21 48L8 22L37 33L50 4L63 33L94 22L80 49L91 56L55 76Z',red)+line('M50 95V47M34 43l16 16 15-16')
 icon.shell=path('M47 88Q-18 41 22 32Q24 9 46 15Q64 5 78 28Q119 37 58 88Z',pink)+line('M22 33l25 47-3-63m10 64 23-50')
 icon.ruler=rect(4,36,92,32,gold)+many(9,i=>line('M'+(10+i*10)+' 36v'+(i%2?7:13)))
 icon.between=use('box',17,58,32)+use('cat',49,50,45)+use('box',82,58,32)
 for(let i=1;i<=31;i++)icon['day'+i]=cal(i+'日')
 icon['300']=rect(5,16,90,68,white,18)+text(50,62,'300',39)
 icon.keyInside=icon.inside
 icon.keySide=icon.outside
 icon.keyTop=use('box',50,65,75)+use('key',50,22,44)
 icon.pointer=path('M76 4L32 46L8 22L5 95L78 91L54 69L97 26Z',red,ink,5)
 // Objetos para la ruta de iniciación.
 icon.kaki=dot(50,56,39,'#ee863d',ink,31)+path('M50 32Q28 40 22 23L44 25L47 10H54L55 24L75 20Q69 37 50 32Z',mint)+line('M23 52q3-8 9-9',white,6)
 icon.ice=path('M25 42H75L50 95Z',gold)+line('M40 56l16 16M60 56L44 72')+dot(50,33,27,pink)+rect(19,40,62,11,paper,5)+dot(40,25,5,white,'none')
 icon.tennis=path('M21 91L12 83L44 49L52 57Z',gold)+dot(62,34,32,teal)+dot(62,34,25,sky)+line('M52 14v40m10-44v48m10-44v40M42 24h40m-44 10h48m-44 10h40',white,2)+dot(75,78,15,'#c7e577')+line('M63 74q14-3 15 16',white)
 icon.knife=path('M39 54L81 8Q104 36 51 71Z',sky)+path('M39 54L51 66L21 96L9 84Z',wood)+dot(22,83,2,white)
 icon.peach=path('M47 89C-14 68 10 5 49 30C87 5 114 66 47 89Z',pink)+line('M49 32Q68 46 55 65')+path('M48 28Q48 5 80 7Q76 26 48 28Z',mint)
 icon.tomato=dot(50,55,39,red,ink,35)+path('M49 23L24 15L35 29L24 38L46 34L56 44L59 32L80 34L61 21L59 9Z',mint)+line('M24 55l4-7',white,6)
 icon.tire=dot(50,50,43,ink)+dot(50,50,29,sky)+dot(50,50,14,white)+many(10,i=>'<g transform="rotate('+i*36+' 50 50)">'+line('M43 13l9 1',blue,3)+'</g>')
 icon.wine=path('M23 10H77Q89 66 50 66Q11 66 23 10Z',white)+path('M23 32H77Q77 62 50 62Q23 62 23 32Z','#b24b71','none')+line('M50 66V89M27 89H73')
 icon.radio=rect(7,28,86,59,gold,9)+dot(33,58,18,paper)+line('M19 27L69 5M59 60H82M59 68H82M59 76H82')+rect(55,39,28,11,sky)
 icon.pencil=path('M12 89L19 64L69 12L89 32L36 83Z',gold)+path('M69 12Q76-1 88 12T89 32Z',pink)+path('M12 89L19 64L36 83Z',paper)+line('M28 72L78 22M16 84L19 85')
 icon.hundred=dot(50,50,42,sky)+dot(50,50,36,paper)+text(50,61,'100',30)
 icon.juice=path('M21 32H79L70 90H30Z',gold)+rect(17,26,66,8,paper)+line('M55 25L60 9H81',teal,6)+dot(50,59,15,red)+line('M45 51h5',white)
 icon.wind=line('M8 37H56C80 37 74 5 58 16Q53 19 53 24M17 51H78Q96 51 89 32M7 64H48C69 64 66 91 47 84',teal,6)
 icon.coffee=path('M72 40Q108 32 91 57L75 65',white)+path('M12 35H81Q81 81 49 81Q12 81 12 35Z',white)+dot(46,35,34,'#835443',ink,9)+line('M9 85H89M33 20Q25 12 35 6M55 20Q47 11 57 6')
 icon.spain=rect(6,20,88,60,'#de4945')+rect(8,36,84,28,gold,0,'none')+path('M24 44H35V54Q30 62 24 54Z',red)
 for(let n=1;n<=10;n++)icon['n'+n]=text(50,49,n,48)+many(n,i=>dot(50+(i%5-(Math.min(n-5*Math.floor(i/5),5)-1)/2)*18,65+Math.floor(i/5)*17,6,i<5?red:mint))
 icon.sensei=use('cat',50,38,92)+path('M13 57Q31 54 50 64Q69 54 87 57V87Q70 83 50 94Q29 84 13 87Z',teal)+line('M50 64V93')+dot(15,73,9,paper)+dot(85,73,9,paper)+text(33,77,'あ',15,white)+text(67,77,'ア',15,white)
 const defs='<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>'+Object.entries(icon).map(([k,v])=>'<symbol id="ill-'+k+'" viewBox="0 0 100 100">'+v+'</symbol>').join('')+'</defs></svg>'
 function object(code){
  const k=code[0],name=code.slice(1)
  if(code.length===1&&icon[code])return use(code)
  if(k==='!')return use(name)+dot(50,50,44,'none','#d13d33')+line('M20 20L80 80','#d13d33',8)
  const badge={'+':'heart','?':'question','=':'ok','-':'no','^':'star','@':'pin'}[k]
  if(badge)return use(name,43,55,86)+use(badge,78,23,48)
  if(code.includes('*')){
   const [n,what]=code.split('*'),cols=Math.ceil(Math.sqrt(+n)),rows=Math.ceil(n/cols),size=95/cols
   return many(+n,i=>use(what,50+(i%cols-(Math.min(n-Math.floor(i/cols)*cols,cols)-1)/2)*size,50+(Math.floor(i/cols)-(rows-1)/2)*size,size))
  }
  if(!icon[code])throw Error('Falta el dibujo '+code)
  return use(code)
 }
 // Las escenas donde importan la distancia, el punto de vista o el orden
 // ocupan el ancho completo. Las demás se componen con los objetos de la frase.
 const bubble=(x,y,item)=>path('M'+(x-32)+' '+(y+22)+'q-28-58 31-59q45 0 42 39q-2 37-56 34l-26 8 12-16Z',white,ink,2.1)+figure(item,x+3,y,62)
 const desk=rect(-5,99,310,32,'#e7b689',0,'none')+line('M0 99H300','#8d665a',2)+line('M5 112h42m173 6h44M71 105h31M169 119h28','#f8d7b1',3)
 const room=use('window',36,46,57)+use('plant',257,75,47)+path('M244 88H270L266 111H248Z',wood,ink,2)
 function panel(spec){
  if(['near','there','far'].includes(spec)){
   const [x,y,size]=({near:[65,86,60],there:[231,86,60],far:[150,28,40]})[spec]
   return use('me',59,59,105)+use('boy',240,59,105)+desk+
    (spec==='far'?rect(116,44,68,6,wood,3)+line('M126 51v24m48-24v24',wood,4):'')+
    use('book',x,y,size)+use('pointer',x+size*.53,y-10,26)+
    (spec==='far'?'':dot(x-18,91,5,skin)+dot(x+18,91,5,skin))
  }
  if(spec==='shirt')return use('you',150,62,116)+use('pointer',209,77,43)
  if(['under','top','beside'].includes(spec)){
   const [x,y]=({under:[143,95],top:[143,43],beside:[222,91]})[spec]
   return use('window',46,48,67)+use('plant',267,64,43)+rect(254,78,26,21,wood)+dot(143,111,62,'#1f355517','none',7)+
    use('chair',143,62,111)+use('cat',x,y,49)+use('pointer',x+34,y-12,32)
  }
  if(spec==='me = study')return use('board',163,53,116)+use('teacher',241,66,100)+use('study',71,64,118)+use('balloon',118,24,46)
  if(spec==='girl . ?bag'||spec==='?watch . yen'||spec==='?shoe . yen'){
   const thing=spec==='girl . ?bag'?'bag':spec.split(' ')[0].slice(1)
   return use('girl',52,66,95)+use('ask',246,64,106)+desk+use(thing,147,72,86)+use('¥?',193,26,48)
  }
  if(spec==='friends . meal . park')return use('tree',35,55,104)+use('tree',263,62,90)+use('sun',222,23,41)+use('me',90,62,97)+use('friend',183,63,94)+path('M57 83H217L246 119H32Z',white,ink,2)+use('meal',144,91,66)+use('tea',82,100,35)+use('tea',205,99,35)
  if(spec==='tree . home . tree')return use('cloud',93,25,55)+use('fuji',146,49,114)+use('tree',46,64,100)+use('home',158,77,80)+use('home',93,86,61)+use('tree',238,69,93)+use('tree',201,86,64)+line('M17 115h267',teal,2)
  if(spec==='me . window')return use('plant',252,76,45)+rect(241,89,25,21,wood)+use('window',172,59,117)+use('me',62,64,111)+use('balloon',104,25,48)+line('M214 12l18-6m-13 18 21-2',red,3)
  if(spec==='?camera . museum')return use('photo',151,43,87)+use('girl',242,67,103)+use('question',110,31,53)+use('me',54,66,106)+use('camera',71,90,54)
  if(spec==='over'||spec==='place')return room+use('desk',145,41,151)+use(spec==='over'?'key':'books',145,spec==='over'?43:39,spec==='over'?61:80)+use('pointer',199,27,39)
  if(spec==='fast . bus')return line('M0 106H300M0 56H300',ink,2)+use('bus',63,73,81)+use('train',215,29,60)+line('M119 19h53M86 29h90m-38 10h34',teal,3)+line('M273 5v112',ink,3)+path('M273 6h21v18h-21Z',red)
  if(/^(turn|left) > (station|bank|school|library)$/.test(spec)){
   const right=spec.startsWith('turn'),building=spec.split(' ').at(-1)
   return line('M0 84h300M150 80v55',white,37)+use('tree',right?45:255,41,55)+use('home',right?96:205,42,45)+use(building,right?246:55,36,72)+use('pin',right?213:88,24,37)+line(right?'M150 119V84H235m-12-10 12 10-12 10':'M150 119V84H65m12-10-12 10 12 10','#cd5039',6)
  }
  if(spec==='rain . umbrella > walk')return use('rain',47,32,70)+use('rain',222,32,70)+use('cloud',104,24,51)+use('home',36,90,66)+use('walk',147,77,90)+line('M173 76l-5-38',ink,3)+use('umbrella',165,40,78)+use('arrow',218,90,46)+line('M90 95l-7 12m182-40-7 12m-145-32-7 12',blue,3)
  if(spec==='me ~ swim . sea')return use('me',66,61,109)+dot(117,67,3,white)+dot(128,58,5,white)+bubble(174,49,'swim')+use('sea',232,79,85)
  if(spec==='1週 . 2*swim'){
   return rect(18,16,264,95,white,8)+rect(18,16,264,24,red,5)+many(7,i=>text(37+i*37.6,34,'月火水木金土日'[i],15)+
   (i?line('M'+(18+i*37.6)+' 41v68','#bfd2d6',1):''))+use('swim',75,74,43)+use('swim',225,74,43)
  }
  if(spec.includes(' ~ ')&&spec.split(' ').length===3){
   const [who,,what]=spec.split(' ')
   return use(who,80,66,112)+dot(132,70,3,white)+dot(146,61,5,white)+bubble(201,51,what)
  }
  return ''
 }
 function figure(code,x,y,size){
  return '<g transform="translate('+(x-size/2)+' '+(y-size/2)+') scale('+size/100+')">'+object(code)+'</g>'
 }
 const palettes=[['#ffedd7','#ffdbb0'],['#e1f3eb','#bfe3d3'],['#e1effb','#c4def5'],['#fbe7e9','#f6cccb'],['#edeafb','#dcd5f5']]
 function scene(spec,unit=1,alt='',style=''){
  const tokens=spec.split(' '),n=(tokens.length+1)/2
  const [bg,shade]=palettes[(unit-1)%5]
  const short=style==='mini',width=short?100:300
  let body=rect(0,0,width,126,bg,0,'none')
  if(!short){
   body+=path('M0 94Q54 69 143 96T300 83V126H0Z',shade,'none')+
   line('M9 109h19m234 3h26M10 35h18m245 39h16',white,3)+
   '<g transform="translate(9 9) scale(.62)">'+shine+'</g>'+dot(276,26,6,white,'none')+dot(288,15,3,white,'none')
  }
  const span=n===3?103:n===2?125:0,size=n===3?81:n===2?98:short?94:113
  const full=short?'':panel(spec)
  if(full)body+=full
  else for(let i=0;i<n;i++){
   const x=width/2+(i-(n-1)/2)*span,code=tokens[2*i]
   body+=dot(x,111,size*.42,'#26345019','none',6)+figure(code,x,64,size)
   const op=tokens[2*i+1],mid=x+span/2
   if(op==='>'||op==='<')body+=use(op==='>'?'arrow':'backward',mid,56,n===3?25:32)
   if(op==='+'||op==='='||op==='/'||op==='?')body+=text(mid,69,op,23)
   if(op==='~')body+=dot(mid-8,67,3,white)+dot(mid+3,57,5,white)
  }
  return '<svg class="ill '+style+'" viewBox="0 0 '+width+' 126" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" '+(alt?'role="img" aria-label="'+alt.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')+'"':'aria-hidden="true"')+'>'+body+'</svg>'
 }
 // Por tema, modelo, tres pasos, prueba rápida, lectura y escucha.
 const guidesArt=`
me = study|me . は|study / !study|study . question|study + study|study . girl|me . friend
boy > watch|near . there . far|watch . ?watch|boy . の . watch|me . book|me . book|?bag . umbrella
girl . ?bag|me . pin . shop|ask . ?wc|shop . ?tag|?yen . shop|@floor . shop|bag . shop
昨日 > h7 > sun|昨日 + h7|h9 > h5|昨日 . sun|昨日 . !work|library . clock|library . clock
friends > bus > station|home > station|train / walk|friends / me|train > kyoto|girl . kyoto|train > kyoto
friends . meal . park|park . meal|me . rice|friends . ?meal|friends . ?film|home . bread|日曜 . friends
mom > book > me|me > book > mom|mom > book > me|pen . letter|girl > flower > me|dad > watch > me|letter . mail
tree . home . tree|big . town / な|tree . town|!high . tag|^home . flower|home . town|?home . lamp
+music > 毎日|me . +music|empty . half . full|+music > ear|+film|+ball|music . moon
under|cat / key|chair > under|under . ?cat|park . tree|desk . book . pen|?key . desk
1週 . 2*swim|stamp / car / book|2*book . shop|2h / 2回|3*card|2*book . stamp|apple . shop
fast . bus|train / bus|?train / ?bus|seasons . +flower|jp / dict|bus / train|town / town
me ~ swim . sea|me ~ bike|me ~ swim|walk > sea . swim|walk > film|+shoe|shop . bag
me . window|window > ok|speak . window|me . ?window|study . clock|dad . page|phone . friend
?camera . museum|camera . question|=camera / !camera|home . map|!swim|museum . camera|museum . ticket
wash > rice|sun > wash . face|wash > rice|low + tools|big + ^home|bank . yen|bus > home
明日 . -arrive|pen > !pen|!camera|pill / -yen|money . question|明日 . page|page . pen
me . =note|study . dict|=camera|me . +camera|=swim|girl . swim|piano . music
=fuji . 1回|me ~ fuji|book + pen|cold > hot|=book|snow . suitcase|plane . cold
昨日 . !school|昨日 . !walk|study . balloon|明日 . ?walk|昨日 . !rice|昨日 . rain|phone . friends
ask ~ rain . 明日|ask ~ walk|thought . rain|teacher . balloon|thought . pc|teacher . page|sun / rain
mom > pot > meal|meal|mom > meal|meal . rice|昨日 . book|shirt . boy|photo . friends
turn > station|clock . walk|boy . clock|turn > station|study . 昨日|station . road|turn . map
friend > help > me|friend > help > me|me < help < friend|me > note > girl|girl > jp > me|friend . suitcase|box . home
rain . umbrella > walk|rain > !walk|station > phone|sun / rain > walk|cold > walk|sun . fuji|rain . friends
`.trim().split('\n').map(s=>s.split('|'))
 // Las cinco frases del temario y las seis adicionales se enlazan por el identificador de su modelo.
 const phrases=`
me = study|teacher + teacher|me . !doctor|teacher . jp|me . balloon|boy . balloon|?study|boy . bank|dad . !doctor|teacher . board|boy . ES
me . book|teacher . umbrella|dict|me . 2*book|friend . umbrella|me . pen|boy . bag|far . question|dict + dict|girl . bag|pen
pin . bank|?watch . yen|@board|board . jp|¥1000|?pin . office|?shoe . yen|@bank|office . floor|MX . country|pin . meal
sun . h6|h9 > work > h5|!study|h9 . library|h11 . sleep|moon . h10 . sleep|昨日 . !work|h8 . bank|study > h6|h930|休
train > school|friends > kyoto|walk > home|日曜 . friends . sea|来月 . walk|bike > station|mom . town|family > flag|me > home|来週 . walk|bus
library . study|sun . bread|friends . film|sun . tea|meal . rice|shop . tea|friends . ball|日曜 . camera|明日 . station|bread|study . home
chop|me > flower > girl|timer . -rice|letter . jp|me > gift > friend|me > watch > friend|dad > camera > me|scissors . page|girl . dict|=rice|speak . jp
tree . town|sad . book|^town . flower|snow . cold|home . tree|kyoto . tree|shop . low|fuji . high|home . broom|red . car|friend . star
+music|!clock . !walk|ask . half|girl . music|work . clock|boy . =pot|work . !tv|!fish|!note|+music . piano|clock . friends
over|dog . park|under|inBox|dog|cat . garden|inside|onSeat|park . tree|@board|box
3*stamp|1週 . 2*swim|2*boy|place|4*apple|3*card|study . board|3*film . 今月|昨日 . study . 2h|2*car|apple
昨日 . sun > hot|昨日 . cold|+flower|fast . bus|=page|town / town|昨日 . ?page|+apple|kyoto . tree|+cat|friend . heart
me ~ ^car|sea . swim|me ~ sushi|friends > film|me ~ bike|me ~ ^pc|kyoto . camera|me ~ water|!meal|me ~ sea|library . book
window|?suitcase . help|study|pin . timer|me . ok|timer . pin|letter . pen|friend . station . clock|?lamp|music . ear|box . hand
?camera|!swim|home . town|?meal . home|ask . question|?chair|!smoke|dad . bank|girl . town|girl . ok|stop
sun . bread > walk|shop . low|bus > school|train > station|brush > sleep|home > study|home . sun|train > station|shower > school|town . flower|bread > walk
!camera|pill|明日 . -arrive|明日 . h7|money . no|!car|明日 . sun|book > 月曜|明日 . -school|h8 . arrive|pen . no
=note|+camera|study > sleep|wash > rice|=car|=piano|diary > sleep|+film|money > plane|half . ok|3*stamp
me . kyoto|cold > hot|study + swim|broom + laundry|0回|sushi . flag|study + tv|town . tree|boy . high|1回|me ~ doctor
昨日 . !school|明日 . 休|timer . !meal|昨日 . friends|!arrive|昨日 . !shop|shop . low|home . tree|明日 . friends|timer . !study|明日 . walk
ask ~ rain|teacher . sun|thought . +book|来週 . work|ask ~ sun|明日 . 休|dad . moon|+jp|明日 . -teacher|ask . ?page|friends . ok
me > cake|昨日 . book > study|glasses|mom . +meal|hatMan|boy . photo|book > library|mom . bag|girl . shoe|me ~ garden|friend . letter
boy . swim|push > door|turn . left|road > sea|clock . music|study . kyoto|push > lamp|clock . study|bridge > bank|home > wash|left > station
girl > help > me|friend > camera > me|me > note > girl|teacher > station|boy > jp > me|mom > pot > me|friend . tools . bike|me . book . boy|girl . station|friend . book|boy > help > me
clock > walk|rain . umbrella > walk|station > phone|rain > home . study|low > shop|rain > !ball|work . study|work > phone|日曜 . work|plane > flag|low . !shop
`.trim().split('\n').map(s=>s.split('|'))
 const locations=['shop . bag','train . station','shop . meal','museum . camera','friends . balloon','rain . phone']
 // Una pista por entrada, incluso para homófonos de temas distintos.
 const words=`
me you teacher teacher study work bank doctor gram uni clinic ?boy ?年 flag ok no friends family
near there far near there far book dict page page diary card pen key watch umbrella bag car desk chair dict jp question
@me @you pin ?pin turn board meal office talk bell home wc stairs country office phone shoe shop low ?tag yen
sun sleep work 休 study ok bank post library museum clock sun h3 sun h12 moon 昨日 今 明日 毎日 月 金 日
arrow backward home school station plane boat train train fast bike walk boy friend family me 先週 今週 来週 来月 年 cake ?clock
rice tea smoke eye ear study pen shop camera tools friends rice bread meal egg meat fish plant apple water tea bottle half friends
scissors mail gift help book library teacher study phone hand chop scissors flower suitcase money ticket dad mom ok timer
flower tree town star help friend 休 tools ^star big small ^book timer ok no hot cold ?page =page high low +meal +book work friend red blue white black
lamp hand heart !heart trophy sad pot tea ball plane music music photo letter note clock diary ok half small empty question
cat box dots boy girl boy girl dog cat tree box box fridge shelf park shop top under ahead behind turn left inside outside beside between
1*apple 2*apple 3*apple 4*apple 5*apple 6*apple 7*apple 8*apple 9*apple 10*apple question boy 2*boy apple orange stamp card friends boy girl boy girl study ?clock full
=page near far fast turtle 9*apple 2*apple sun water cake fire box plant seasons flower sun leaf snow cloud rain snow sea fuji kyoto question trophy
ball swim arrive sad mail door doorway heart shop meal walk box heart big small river fish 日曜 ?box ?pin
lamp !lamp window door fast timer stop turn bag hand help speak balloon tools chair walk box hand rain lamp window road turtle fast
box tools shop lamp home gram ok page clock shirt box star doctor me thought family school
bus station train shower inside outside school trophy -work push boy ruler small sun moon high walk face hair face eye ear mouth leg green
note ?note ?key yen backward doorway shirt arrow backward sad work suitcase star ok stop question ok pill sad hot cold mouth sad
ok wash piano music 3*stamp broom clockwise car diary school money heart diary letter dog horse !
fuji hotel broom laundry pen arrow sleep trophy sad face 1回 0回 turtle timer help
hand dict tools tools phone balloon tag shirt arrow stop near there far question 昨日 family question arrow
thought speak trophy sad kyoto tools -tools sad A=B star teacher work office ball thought diary country ok question ok
shirt shoe hat specs boy hat specs clock home yen home shelf sleep mom dad family pin friends
ask turn backward clockwise hand doorway arrow walk bridge left sad music road light turn bridge car office clock
help friends friends station talk map teacher tea dad mom pot dict cake full me dots meal
thought arrive plane dad tree flag 1億 question arrow suitcase diary trophy friend
`.trim().split('\n').map(s=>s.split(' '))
 const wordArt=new Map()
 words.forEach((row,i)=>{
  const terms=vocab.filter(w=>w.unit===i+1)
  if(terms.length!==row.length)throw Error('Revisar vocabulario '+(i+1)+' · '+terms.length+' / '+row.length)
  terms.forEach((w,j)=>wordArt.set(w.unit+':'+w.h,row[j]))
 })
 const signs=`
fuji river plant sun moon fire water tree money plant
1 2 3 4 5 6 7 8 9 10
100 1000 1万 yen 年 high low inside half clock
boy boy girl boy eye mouth ear hand leg trophy
dad mom arrow study study school friend book 毎日 question
ahead behind outside left turn E W S N card
cow horse fish shell rain cloud friend car door h12
big small high low ^book timer ruler 9*apple 2*apple sun
arrow backward rice eye door doorway sun pen speak tea
speak study jp h3 ear shop 休 clock 1週 road
clock friends office shop station flower country white cloud lamp
fire . fuji|水|月|木|土|昨日|明日|day1|boy|2*boy|day3|day4|day5|day6|day7|day8|day9|day10|去年|train|half|trophy|sad|1年|girl|boy|dad|family|mail|walk|school|teacher|study|毎日|毎月|毎年|flag|family|friends|friends|flag|N . S|E . W|left . turn|card|star|ahead . behind|cloud|heart|sun|h3|friend|pill|meat|bottle|car|bike|door|uni|teacher|rain|tree|ok|school|来月|来年|school|bank|meal|rice|door|doorway|suitcase|先週|来週|clock|jp|study|page|shop|watch|休|日曜|今|今週|今月|年|office|work|country|plane|train|cloud|phone|lamp|fire . star|cloud|flower
`.trim().split('\n').flatMap(row=>row.split(row.includes('|')?'|':' '))
 const kanjiArt=new Map(kanji.map((k,i)=>[k.unit+':'+k.k,signs[i]]))
 const counts=['apple','boy','book','page','car']
 function word(unit,h){return wordArt.get(unit+':'+h)}
 function of(c){
  if(c.pic)return c.pic
  if(c.m==='kanji')return kanjiArt.get(c.key.slice(1,-2))
  if(c.m==='vocab')return word(c.unit,c.audio)
  if(c.m==='verb'){
   const v=verbs[+c.key.slice(4).split('-')[0]]
   return word(c.unit,v.values[4])
  }
  if(c.m==='count'){
   const n=1+Number(c.key.split('-')[1])
   if(c.unit===7)return 'day'+n
   if(c.unit===6)return 'h'+((n-1)%12+1)
   return n+'*'+counts[c.unit-1]
  }
  if(c.m==='listen'||c.m==='read')return guidesArt[c.unit-1][c.m==='read'?5:6]
  if(c.m==='scene')return locations[c.scene]
  const id=c.source.split('-')[1]
  return phrases[c.unit-1][id.startsWith('extra')?5+Number(id.slice(5)):Number(id)]
 }
 return {defs,scene,of,word,locations,guidesArt,phrases,words,signs,icon}
})()


// Cada trío cambia solo un detalle visible. La descripción también da acceso al ejercicio sin visión.
function pictureCards(){
 const sets=`
Busca la profesión. 学生 es estudiante, 先生 es docente e 医者 es médico.|study:学生(がくせい)です。:Estudiante con un libro abierto|doctor:医者(いしゃ)です。:Profesional con bata y estetoscopio|teacher:先生(せんせい)です。:Docente con puntero y corbata
Mira el libro desde la perspectiva de la chica de rojo. これ está junto a ella, それ junto al chico y あれ lejos de ambos.|near:これは本(ほん)です。:El libro está junto a la chica de rojo|there:それは本(ほん)です。:El libro está junto al chico de verde|far:あれは本(ほん)です。:El libro está lejos de los dos
いくら pregunta el precio. Identifica el objeto que señala la etiqueta.|bag . ¥?:この鞄(かばん)はいくらですか。:Un bolso con el precio por preguntar|watch . ¥?:この時計(とけい)はいくらですか。:Un reloj con el precio por preguntar|shoe . ¥?:この靴(くつ)はいくらですか。:Un zapato con el precio por preguntar
La aguja corta marca la hora. Se lee 六時 ろくじ, 七時 しちじ y 九時 くじ.|sun . h6:六時(ろくじ)に起(お)きます。:Amanece a las seis|sun . h7:七時(しちじ)に起(お)きます。:Amanece a las siete|sun . h9:九時(くじ)に起(お)きます。:Amanece a las nueve
El destino se marca con へ y el transporte con で. Para ir a pie se usa 歩いて.|bus > school:バスで学校(がっこう)へ行(い)きます。:Un autobús va al colegio|bike > school:自転車(じてんしゃ)で学校(がっこう)へ行(い)きます。:Al colegio en bicicleta|walk > school:歩(ある)いて学校(がっこう)へ行(い)きます。:Una persona va al colegio a pie
Antes de を aparece el objeto de la acción. Distingue 読みます, leo, de 飲みます, bebo, y 食べます, como.|book:本(ほん)を読(よ)みます。:Un libro|tea:お茶(ちゃ)を飲(の)みます。:Una taza de té|bread:パンを食(た)べます。:Una rebanada de pan
La chica de rojo habla. La flecha sale de quien da y termina en quien recibe. Con あげます, に marca el destino. Con もらいます, に indica de quién recibes algo.|me > gift > friend:友達(ともだち)にプレゼントをあげます。:La chica de rojo da un regalo a su amigo|friend > gift > me:友達(ともだち)にプレゼントをもらいます。:La chica de rojo recibe un regalo de su amigo|me > flower > friend:友達(ともだち)に花(はな)をあげます。:La chica de rojo regala una flor a su amigo
Para unir estos colores con un nombre mantén la い de 赤い, 青い o 白い.|red . car:赤(あか)い車(くるま)です。:Muestra de pintura roja para el coche|blue . shirt:青(あお)いシャツです。:Camisa de color azul|white . bread:白(しろ)いパンです。:Muestra blanca junto al pan
が marca lo que le gusta a la persona. 好き expresa gusto por algo.|+music:音楽(おんがく)が好(す)きです。:Un corazón al lado de unas notas musicales|+film:映画(えいが)が好(す)きです。:Un corazón junto a una claqueta|+fish:魚(さかな)が好(す)きです。:Un corazón junto a un pescado
Toma la silla como referencia. 上 es encima, 下 es debajo y 横 es al lado. Para el gato se usa います.|top:猫(ねこ)は椅子(いす)の上(うえ)にいます。:Gato sobre el asiento|under:猫(ねこ)は椅子(いす)の下(した)にいます。:Gato bajo la silla|beside:猫(ねこ)は椅子(いす)の横(よこ)にいます。:Gato al lado de la silla
Para libros se emplea 冊. Un libro se lee いっさつ y dos se lee にさつ.|book:本(ほん)が一冊(いっさつ)あります。:Un libro|2*book:本(ほん)が二冊(にさつ)あります。:Dos libros|3*book:本(ほん)が三冊(さんさつ)あります。:Tres libros
El corazón marca la estación preferida. いちばん significa la que más.|+flower:春(はる)がいちばん好(す)きです。:La época de las flores es la preferida|+sun:夏(なつ)がいちばん好(す)きです。:La época del sol y el calor es la preferida|+snow:冬(ふゆ)がいちばん好(す)きです。:La época de la nieve es la preferida
Si deseas un objeto usa が欲しいです. Para una acción como comer sustituye ます por たいです.|ask ~ car:車(くるま)が欲(ほ)しいです。:Imagina que quiere un coche|ask ~ bike:自転車(じてんしゃ)が欲(ほ)しいです。:Imagina que quiere una bicicleta|ask ~ sushi:すしを食(た)べたいです。:Imagina que quiere comer sushi
La petición usa てください. Presta atención al objeto de la petición.|window:窓(まど)を開(あ)けてください。:Una ventana abierta|door:ドアを開(あ)けてください。:Una puerta abierta|lamp:電気(でんき)をつけてください。:Una bombilla encendida
El círculo tachado indica prohibición. Usa la forma て seguida de はいけません.|!swim:泳(およ)いではいけません。:Señal que prohíbe nadar|!camera:写真(しゃしん)を撮(と)ってはいけません。:Cámara de fotos tachada|!smoke:たばこを吸(す)ってはいけません。:Cigarrillo tachado
Sigue la flecha. La acción que termina primero lleva てから.|wash > rice:手(て)を洗(あら)ってから、食(た)べます。:Lavarse las manos y luego comer|rice > wash:食(た)べてから、手(て)を洗(あら)います。:Comer y después lavarse las manos|rice > sleep:食(た)べてから、寝(ね)ます。:Comer y después dormir
La petición negativa lleva ないでください. Distingue las raíces de 撮る, 食べる y 入る.|!camera:写真(しゃしん)を撮(と)らないでください。:Cámara tachada|!rice:食(た)べないでください。:Comida tachada|!door:入(はい)らないでください。:Acceso tachado
La marca verde señala una capacidad. Pon el verbo en forma de diccionario antes de ことができます.|=swim:泳(およ)ぐことができます。:Puede nadar|=piano:ピアノを弾(ひ)くことができます。:Puede tocar el piano|=car:運転(うんてん)することができます。:Puede conducir
La forma たり permite enumerar actividades. Busca las dos que aparecen en la imagen.|broom + laundry:掃除(そうじ)したり、洗濯(せんたく)したりします。:Escoba y lavadora|swim + study:泳(およ)いだり、本(ほん)を読(よ)んだりします。:Natación y lectura|tv + music:テレビを見(み)たり、音楽(おんがく)を聞(き)いたりします。:Televisión y música
En estilo informal 行く indica que vas, 行かない que no vas e 行かなかった que no fuiste.|明日 . school:明日(あした)、学校(がっこう)へ行(い)く。:Mañana, colegio|明日 . !school:明日(あした)、学校(がっこう)へ行(い)かない。:Mañana, colegio tachado|昨日 . !school:昨日(きのう)、学校(がっこう)へ行(い)かなかった。:Ayer, colegio tachado
El personaje piensa en una previsión. Coloca la forma simple antes de と思います.|ask ~ rain:雨(あめ)だと思(おも)います。:Piensa en la lluvia|ask ~ snow:雪(ゆき)だと思(おも)います。:Piensa en la nieve|ask ~ sun:晴(は)れだと思(おも)います。:Piensa en un cielo despejado
Elige el verbo según la prenda. Para gafas se usa かける, para sombrero かぶる y para camisa 着る.|glasses:眼鏡(めがね)をかけている人(ひと)です。:Persona con gafas|hatMan:帽子(ぼうし)をかぶっている人(ひと)です。:Persona con sombrero|shirt:青(あお)いシャツを着(き)ている人(ひと)です。:Persona con camisa azul
La flecha muestra el giro y el edificio es el resultado. と conecta la indicación con lo que encontrarás.|turn > station:右(みぎ)へ曲(ま)がると、駅(えき)があります。:Giro a la derecha y una estación|left > station:左(ひだり)へ曲(ま)がると、駅(えき)があります。:Giro a la izquierda y una estación|turn > bank:右(みぎ)へ曲(ま)がると、銀行(ぎんこう)があります。:Giro a la derecha y un banco
La chica de rojo habla. Cuando el favor viene hacia ella termina en くれました. Si ella lo hace por su amigo usa あげました.|friend > camera > me:友達(ともだち)が写真(しゃしん)を撮(と)ってくれました。:El amigo hace una foto para la chica|me > camera > friend:友達(ともだち)に写真(しゃしん)を撮(と)ってあげました。:La chica hace una foto para su amigo|friend > help > me:友達(ともだち)が手伝(てつだ)ってくれました。:El amigo presta ayuda a la chica
Sigue el cambio de tiempo. たら plantea una condición. ても mantiene el plan pese al obstáculo.|rain > home:雨(あめ)が降(ふ)ったら、家(いえ)にいます。:Si llueve se queda en casa|rain . umbrella > walk:雨(あめ)が降(ふ)っても、出(で)かけます。:A pesar de la lluvia sale con paraguas|sun > park:晴(は)れたら、公園(こうえん)へ行(い)きます。:Si hace sol va al parque
`.trim().split('\n')
 return sets.flatMap((line,i)=>{
  const [tip,...items]=line.split('|')
  const rows=items.map(x=>x.split(':')),options=rows.map(r=>r[1])
  return rows.map(([pic,jp,desc],j)=>({
   key:'visual'+(i+1)+'-'+j,m:'visual',unit:i+1,pic,options,tip,desc,
   prompt:'¿Qué frase describe el dibujo?',q:'',answer:[plain(jp)],audio:plain(jp),
   detail:plain(jp)+' · '+desc,meanings:rows.map(r=>r[2])
  }))
 })
}
