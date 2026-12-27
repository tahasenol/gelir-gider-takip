/* Çevrimdışı açılış. Sayfa, betikler ve büyük dosyalar önbellekten; yalnız kurlar önce ağdan. Kayıtlar burada tutulmaz.
   N değerine yayın sırasında dosyaların özeti eklenir (surum.mjs), böylece her değişiklik kurulu uygulamalara ulaşır. SB okuyucu, yazı tipi ve simgeleri tutar; sürümden sürüme kalır, yalnız bu dosyaların kendisi değişirse artırılır */
const N='defter-33',SB='defter-sabit-1',ILK=['./','brands.js','ekstre.js','hareket.js','ses.js','yedek.js','kasa.js','sahne.js','kurulum.js','tur.js','simge/desen-dolar.svg','simge/desen-altin.svg','simge/desen-lira.svg','piyasa.js','yazi/yazi.css','manifest.webmanifest'],
  ILKS=['simge/180.png',...['ibm-plex-mono-latin-500','ibm-plex-mono-latin-ext-500','inter-tight-latin-ext-wght','inter-tight-latin-wght','vt323-latin-400','vt323-latin-ext-400'].map(x=>`yazi/${x}-normal.woff2`),'yazi/newsreader-latin-600-italic.woff2','yazi/newsreader-latin-ext-600-italic.woff2'],
  sabitMi=p=>/ocr-|tur-model|\.woff2|\.png/.test(p);
self.addEventListener('install',e=>e.waitUntil((async()=>{await(await caches.open(N)).addAll(ILK.map(u=>new Request(u,{cache:'reload'})));
  const s=await caches.open(SB);for(const u of ILKS)if(!await s.match(u))await s.add(u);await self.skipWaiting()})()));
/* 15'ten eski sürümler kendini yenilemeyi bilmez; onlardan geçerken açık sayfa buradan bir kez yenilenir */
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(x=>x.startsWith('defter-')&&x!==N&&x!==SB),s=await caches.open(SB);
  // eski sürümün önbelleğindeki okuyucu yeniden indirilmesin diye taşınır
  for(const x of k){const c=await caches.open(x);for(const r of await c.keys())if(sabitMi(new URL(r.url).pathname)&&!await s.match(r,{ignoreSearch:true}))try{await s.put(r,await c.match(r))}catch{}await caches.delete(x)}
  await self.clients.claim();if(k.some(x=>+x.slice(7)<15))for(const c of await self.clients.matchAll({type:'window'}))c.navigate?.(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // elle yenilemedeki kur denetimi doğrudan ağa gider; bağlantı yoksa bunu bilmesi gerekir
  if(u.pathname.endsWith('/piyasa.js')&&u.searchParams.has('t'))return;
  e.respondWith((async()=>{const sabit=sabitMi(u.pathname),c=await caches.open(sabit?SB:N),ad=u.origin+u.pathname.replace(/\/index\.html$/,'/'),old=await c.match(ad),net=()=>fetch(sabit?e.request:new Request(u.href,{cache:'no-cache'})).then(r=>{if(r.ok)c.put(ad,r.clone()).catch(()=>{});return r});
    if(old&&!u.pathname.endsWith('/piyasa.js'))return old;
    if(!old)return net();
    return Promise.race([net().catch(()=>old),new Promise(r=>setTimeout(()=>r(old),1200))])})())});
