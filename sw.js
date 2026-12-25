/* Çevrimdışı açılış. Büyük ve değişmeyen dosyalar önbellekten, sayfa ve kurlar önce ağdan. Kayıtlar burada tutulmaz. */
const N='defter-16',ILK=['./','brands.js','ekstre.js','hareket.js','ses.js','yedek.js','kasa.js','sahne.js','simge/180.png','piyasa.js','yazi/yazi.css','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(ILK.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
/* 15'ten eski sürümler kendini yenilemeyi bilmez; onlardan geçerken açık sayfa buradan bir kez yenilenir */
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(x=>x.startsWith('defter-')&&x!==N);await Promise.all(k.map(x=>caches.delete(x)));await self.clients.claim();if(k.some(x=>+x.slice(7)<15))for(const c of await self.clients.matchAll({type:'window'}))c.navigate?.(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(N),old=await c.match(e.request,{ignoreSearch:true}),sabit=/ocr-|tur-model|\.woff2|\.png/.test(u.pathname),net=()=>fetch(sabit?e.request:new Request(u.href,{cache:'no-cache'})).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(old&&sabit)return old;
    if(!old)return net();
    return Promise.race([net().catch(()=>old),new Promise(r=>setTimeout(()=>r(old),2500))])})())});
