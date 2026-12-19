// Nihongo Studio · Cloudflare Workers · Vincular una base de datos D1 con la variable DB.


const schema = [
  "CREATE TABLE IF NOT EXISTS accounts (\n id INTEGER PRIMARY KEY,\n name TEXT NOT NULL UNIQUE COLLATE NOCASE,\n salt TEXT NOT NULL,\n verifier TEXT NOT NULL,\n progress TEXT NOT NULL DEFAULT '{}',\n version INTEGER NOT NULL DEFAULT 0\n)",
  "CREATE TABLE IF NOT EXISTS sessions (\n digest TEXT PRIMARY KEY,\n account INTEGER NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,\n expires INTEGER NOT NULL\n)",
  "CREATE INDEX IF NOT EXISTS session_expiry ON sessions(expires)",
  "CREATE TABLE IF NOT EXISTS attempts (\n bucket TEXT PRIMARY KEY,\n uses INTEGER NOT NULL,\n expires INTEGER NOT NULL\n)",
  "CREATE INDEX IF NOT EXISTS attempts_expiry ON attempts(expires)"
];
let ready = false;
async function setup(db) {
  if(ready) return;
  const found=await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('accounts','sessions','attempts')").all();
  if(found.results.length!==3) await db.batch(schema.map(sql=>db.prepare(sql)));
  ready=true;
}


const enc = new TextEncoder();
const hex = data => Array.from(new Uint8Array(data), n => n.toString(16).padStart(2,'0')).join('');
const random = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const digest = async text => hex(await crypto.subtle.digest('SHA-256',enc.encode(text)));
const lifetime = 7*86400;
const headers = {
  'Cache-Control':'private, no-store',
  'X-Frame-Options':'DENY',
  'Referrer-Policy':'no-referrer',
  'X-Content-Type-Options':'nosniff',
  'Content-Security-Policy':"frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'; connect-src 'self'"
};
const json = (body,status=200,extra={}) => Response.json(body,{status,headers:{...headers,...extra}});
const error = (message,status=400) => json({error:message},status);

// El navegador ya ha aplicado PBKDF2 con 600 000 iteraciones. Esta segunda
// derivación añade una sal aleatoria por cuenta y evita guardar la clave recibida.
async function verifier(proof,salt) {
  const key=await crypto.subtle.importKey('raw',enc.encode(proof),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:20000},key,256));
}
async function limited(db,key,limit,seconds,now){
  const row=await db.prepare(`INSERT INTO attempts(bucket,uses,expires) VALUES(?,1,?)
    ON CONFLICT(bucket) DO UPDATE SET uses=CASE WHEN expires<=? THEN 1 ELSE uses+1 END,
    expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END RETURNING uses`)
    .bind(await digest(key),now+seconds,now,now).first();
  return row.uses>limit;
}
async function handle(request,{DB}){
  const url=new URL(request.url),path=url.pathname,now=Math.floor(Date.now()/1000);
  const local=['127.0.0.1','localhost'].includes(url.hostname);
  if(!local&&url.protocol!=='https:')return Response.redirect('https://'+url.host+path,308);
  const cookieName=local?'nihongo':'__Host-nihongo';
  const cookie=token=>({'Set-Cookie':`${cookieName}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${token?lifetime:0}${local?'':'; Secure'}`});
  if(request.method!=='GET'&&(request.method!=='POST'||request.headers.get('Origin')!==url.origin||
    request.headers.get('Content-Type')?.split(';')[0]!=='application/json'))return error('Solicitud inválida.',403);
  const token=request.headers.get('Cookie')?.split(/;\s*/).find(v=>v.startsWith(cookieName+'='))?.split('=')[1];
  const sid=token&&/^[a-f0-9]{64}$/.test(token)?await digest(token):null;
  const account=async fields=>sid&&DB.prepare(`SELECT ${fields} FROM sessions s JOIN accounts a ON a.id=s.account WHERE s.digest=? AND s.expires>?`).bind(sid,now).first();

  if(request.method==='GET'){
    if(path!=='/')return new Response(null,{status:path==='/favicon.ico'?204:404,headers});
    const user=await account('a.id,a.name,a.progress,a.version');
    const page=studio.replace('/*ACCOUNT*/null',()=>JSON.stringify(user).replaceAll('<','\\u003c'));
    return new Response(page,{headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
  }
  if(path==='/api/logout'){
    if(sid)await DB.prepare('DELETE FROM sessions WHERE digest=?').bind(sid).run();
    return json({ok:true},200,cookie(''));
  }
  const max=path==='/api/save'||path==='/api/register'?750000:1024;
  if(Number(request.headers.get('Content-Length'))>max)return error('Datos demasiado grandes.',413);
  const raw=await request.text();
  if(enc.encode(raw).length>max)return error('Datos demasiado grandes.',413);
  let body;
  try{body=JSON.parse(raw)}catch{return error('Datos inválidos.')}
  if(!body||typeof body!=='object')return error('Datos inválidos.');
  if(body.progress!==undefined){
    const p=body.progress;
    const dict=x=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype;
    const integer=x=>Number.isSafeInteger(x)&&x>=0;
    const map=(v,f)=>v===undefined||dict(v)&&Object.entries(v).every(([k,x])=>!['__proto__','constructor','prototype'].includes(k)&&f(x,k));
    const date=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
    const slots={cabeza:['flor','lazo','gorro','corona'],cara:['pecas','profe','sol','pirata'],libro:['arce','oceano','sakura','luna'],fondo:['brillo','amor','notas','alas']};
    const validPlan=c=>dict(c)&&Object.keys(c).every(k=>['date','units','start','done'].includes(k))&&date(c.start)&&date(c.date)&&c.start<=c.date&&
       (c.done===undefined||date(c.done)&&c.start<=c.done&&c.done<=c.date)&&
       Array.isArray(c.units)&&c.units.length>0&&c.units.length<=25&&new Set(c.units).size===c.units.length&&c.units.every(n=>integer(n)&&n>=1&&n<=25);
    if(!dict(p)||!integer(p.last)||p.last<1||p.last>25||
       Object.keys(p).some(k=>!['last','seen','goal','cards','stats','wrong','dates','exam','furigana','recent','zero','zeroWrong','seals','kana','path','mode','stage','favorites','worlds','calendar','examMedal','journey','look','owned','extra','easy','known'].includes(k))||
       (p.mode!==undefined&&!['','zero','course','exam'].includes(p.mode))||
       (p.stage!==undefined&&(typeof p.stage!=='string'||!/^[a-z]{0,20}$/.test(p.stage)))||
       (p.examMedal!==undefined&&typeof p.examMedal!=='boolean')||
       (p.calendar!=null&&!validPlan(p.calendar))||
       !map(p.worlds,(x,k)=>/^[1-5]$/.test(k)&&Number.isFinite(x)&&x>=0&&x<=5&&integer(x*2))||
       !map(p.favorites,(x,k)=>x===true&&k.length<=100&&/^(?:[kv]\d{1,2}:[^:]+:0|translation\d{1,2}-(?:extra)?\d+0)$/.test(k))||
       (p.recent!==undefined&&(!Array.isArray(p.recent)||p.recent.length>100||!p.recent.every(r=>Array.isArray(r)&&r.length===2&&typeof r[0]==='string'&&r[0].length<=100&&[0,.5,1].includes(r[1]))))||
       (p.goal!==undefined&&(!integer(p.goal)||p.goal>500||!p.goal))||
       (p.furigana!==undefined&&typeof p.furigana!=='boolean')||
       !map(p.kana,(x,k)=>x===true&&/^(?:[ぁ-ゖ][ゃゅょ]?|[ァ-ヶ][ャュョ]?|ー)$/.test(k))||
       !map(p.zero,(x,k)=>integer(x)&&x<=100&&/^[1-9]\d?$/.test(k))||
       !map(p.owned,(x,k)=>x===true&&Object.values(slots).some(ids=>ids.includes(k)))||
       !map(p.look,(x,k)=>Object.hasOwn(slots,k)&&slots[k].includes(x)&&p.owned?.[x]===true)||
       (p.easy!==undefined&&typeof p.easy!=='boolean')||
       !map(p.known,(x,k)=>typeof x==='boolean'&&/^[一-龠々]{1,10}$/.test(k))||
       !map(p.extra,(x,k)=>x===true&&/^(?:read(?:[1-9]|1\d|2[0-5])-2[0-4]|(?:gap|order)(?:[1-9]|1\d|2[0-5])-extra2[0-4]0|translation(?:[1-9]|1\d|2[0-5])-extra2[0-4]1)$/.test(k))||
       !map(p.journey,(x,k)=>integer(x)&&(/^w[0-9]$/.test(k)?x<=5:/^m(?:[1-9]|[1-3]\d|4[0-8])-[0-6]$/.test(k)&&x<=100))||
       !map(p.zeroWrong,(x,k)=>x===true&&/^\d{1,2}-(read|sign|meaning|word|build|trip)-\d{1,2}$/.test(k))||
       !map(p.path,(x,k)=>x===true&&k.length<=100&&/^(?:(?:mix|exam):(?:[1-9]|1\d|2[0-5]):)?(?:v\d{1,2}:[^:]+:[01]|(?:order|translation|gap|part|verb|contrast|detect|listen|audio|talk|scene|read)\d{1,3}-(?:extra)?\d+(?:-\d+)?)$/.test(k))||
       !map(p.seals,(x,k)=>x===true&&/^(visual\d{1,2}-[0-5]|pizarra\d{1,2}-[0-2][ab])$/.test(k))||
       !map(p.seen,x=>x===true)||!map(p.dates,integer)||!map(p.wrong,integer)||
       !map(p.stats,(x,k)=>dict(x)&&integer(x.n)&&x.n>0&&Number.isFinite(x.sum)&&/^[a-z]+$/.test(k))||
       !map(p.cards,x=>dict(x)&&integer(x.due)&&integer(x.step)&&x.step<=6)||
       (p.exam!==undefined&&(!Array.isArray(p.exam)||!p.exam.every(x=>dict(x)&&integer(x.n)&&typeof x.day==='string'&&Number.isFinite(x.score)&&(x.difficulty===undefined||integer(x.difficulty)&&x.difficulty<=2)&&(x.block===undefined||integer(x.block)&&x.block<=5)))))
       return error('Progreso inválido.');
  }
  if(path==='/api/save'){
    const user=await account('a.id');
    if(!user||body.id!==user.id)return error('Sesión finalizada. Exporta tu progreso y vuelve a entrar.',401);
    if(!Number.isSafeInteger(body.version)||!body.progress||!Number.isInteger(body.progress.last))return error('Progreso inválido.');
    const saved=await DB.prepare('UPDATE accounts SET progress=?,version=version+1 WHERE id=? AND version=? RETURNING version')
      .bind(JSON.stringify(body.progress),user.id,body.version).first();
    return saved?json(saved):error('Hay otra versión. Exporta tus cambios antes de recargar.',409);
  }
  const register=path==='/api/register';
  if(!register&&path!=='/api/login')return error('Ruta desconocida.',404);
  const {name,proof}=body;
  if(typeof name!=='string'||!/^[a-zA-Z0-9_-]{3,24}$/.test(name)||typeof proof!=='string'||!/^[a-f0-9]{64}$/.test(proof))return error('Comprueba el usuario y la contraseña.');
  const ip=request.headers.get('CF-Connecting-IP')||'local';
  if(await limited(DB,path+ip,register?12:40,600,now)||(!register&&await limited(DB,'user:'+name.toLowerCase(),10,300,now)))
    return error('Demasiados intentos. Espera unos minutos.',429);
  let user;
  if(register){
    const salt=random();
    user=await DB.prepare('INSERT INTO accounts(name,salt,verifier,progress) VALUES(?,?,?,?) ON CONFLICT(name) DO NOTHING RETURNING id')
      .bind(name,salt,await verifier(proof,salt),JSON.stringify(body.progress||{})).first();
    if(!user)return error('Ese usuario ya existe. Prueba con otro.',409);
  }else{
    user=await DB.prepare('SELECT id,salt,verifier FROM accounts WHERE name=?').bind(name).first();
    const expected=await verifier(proof,user?.salt||random());
    if(!user||!crypto.subtle.timingSafeEqual(enc.encode(expected),enc.encode(user.verifier)))
      return error('Usuario o contraseña incorrectos.',401);
  }
  const session=random();
  await DB.batch([
    DB.prepare('DELETE FROM sessions WHERE expires<=?').bind(now),
    DB.prepare('DELETE FROM attempts WHERE expires<=?').bind(now),
    DB.prepare('INSERT INTO sessions(digest,account,expires) VALUES(?,?,?)').bind(await digest(session),user.id,now+lifetime)
  ]);
  return json({ok:true},200,cookie(session));
}
export default {async fetch(request,env){
  try{await setup(env.DB);return await handle(request,env)}catch{return error('No se pudo conectar con la base de datos. Inténtalo de nuevo.',503)}
}};


