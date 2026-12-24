/* Çevrimdışı açılış. Büyük ve değişmeyen dosyalar önbellekten, sayfa ve kurlar önce ağdan. Kayıtlar burada tutulmaz. */
const N='defter-12',ILK=['./','brands.js','ekstre.js','hareket.js','yedek.js','kasa.js','sahne.js','simge/180.png','piyasa.js','yazi/yazi.css','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(ILK)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('defter-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(N),old=await c.match(e.request,{ignoreSearch:true}),net=()=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(old&&/ocr-|tur-model|\.woff2|\.png/.test(u.pathname))return old;
    if(!old)return net();
    return Promise.race([net().catch(()=>old),new Promise(r=>setTimeout(()=>r(old),2500))])})())});
