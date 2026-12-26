// Tanıtım görselleri için ortak parçalar: uygulamayı uydurma kayıtlarla, sabit bir günde açar.
import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';import path from 'node:path';
export const {chromium}=createRequire(import.meta.url)('playwright');
export const KOK=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const TIP={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml',woff2:'font/woff2',webmanifest:'application/manifest+json'};
const KANCA='window.__t={get L(){return L},get A(){return ay()},xGo,sayfa,render,review};';
export async function sunucu(){const s=createServer(async(q,r)=>{let y=decodeURIComponent(new URL(q.url,'http://x').pathname);if(y==='/')y='/index.html';const f=path.join(KOK,y);if(!f.startsWith(KOK+path.sep))return r.writeHead(403).end();
  try{let b=await readFile(f);if(y==='/index.html'){const t=b.toString(),i=t.indexOf('/* SINAMA:');b=t.slice(0,i)+KANCA+t.slice(i)}r.writeHead(200,{'content-type':TIP[f.split('.').pop()]||'application/octet-stream'}).end(b)}catch{r.writeHead(404).end()}});
  await new Promise(r=>s.listen(0,'127.0.0.1',r));return{url:`http://localhost:${s.address().port}/`,kapat:()=>s.close()}}
