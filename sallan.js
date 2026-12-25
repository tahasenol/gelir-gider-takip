/* Telefon sallanınca arpın ipleri ve üstteki boncuklar da sallanır. iPhone ve yeni Chrome hareket algılayıcısı için izin ister; oralarda Görünüm'den açılır.
   Algılayıcı verisi yalnız o anda kullanılır, hiçbir yere yazılmaz */
const Sallan=(()=>{
const D=window.DeviceMotionEvent,izinli=typeof D?.requestPermission==='function',var_=!!D&&matchMedia('(pointer:coarse)').matches,az=matchMedia('(prefers-reduced-motion:reduce)'),sik=(x,a)=>Math.max(-a,Math.min(a,x));
let ayar='',bagli=false,yer=null,kare=0,son=0,ipler=[];try{ayar=localStorage.getItem('defter1-sallan')||''}catch{}
const acik=()=>var_&&(izinli?ayar==='1':ayar!=='0'),yaz=v=>{ayar=v;try{localStorage.setItem('defter1-sallan',v)}catch{}};
/* Üstteki boncuklar: ekranın üst kenarına asılı beş küçük sarkaç. Dönüş merkezi ipin ekrandan çıktığı yerdir */
function boncuk(){kare=0;const z=performance.now(),n=son?Math.min(4,Math.max(1,Math.round((z-son)/16.67))):1;son=z;let h=false;
  for(const p of ipler){for(let i=0;i<n;i++){p.v=(p.v-p.a*.022)*.972;p.a=sik(p.a+p.v,.8)}if(Math.abs(p.a)>.004||Math.abs(p.v)>.001)h=true;p.b.style.rotate=h?(-p.a).toFixed(4)+'rad':''}
  if(h&&!document.hidden)kare=requestAnimationFrame(boncuk);else{son=0;for(const p of ipler){p.a=p.v=0;p.b.style.rotate=''}}}
function it(x,y){Arp.it(x,y);if(scrollY>150)return;if(!ipler.length)ipler=[...document.querySelectorAll('#yen i')].map(b=>({b,a:0,v:0}));ipler.forEach((p,i)=>p.v-=sik(x*.0042*(1-i*.07),.09));if(!kare)kare=requestAnimationFrame(boncuk)}
/* Yerçekimi ayıklanmış ivme yoksa yavaş değişen bölüm çıkarılır. Yürürken ya da ekrana dokunurken oynamasın diye küçük hareketler sayılmaz */
function olay(e){if(az.matches||document.hidden)return;let{x,y}=e.acceleration||{};if(x==null){const g=e.accelerationIncludingGravity;if(g?.x==null)return;yer??={x:g.x,y:g.y};yer.x+=(g.x-yer.x)*.1;yer.y+=(g.y-yer.y)*.1;x=g.x-yer.x;y=g.y-yer.y}
  x=Math.abs(x)<2.2?0:x;y=Math.abs(y||0)<5?0:y;if(x||y)it(x,y)}
const bagla=b=>{if(b===bagli)return;bagli=b;b?addEventListener('devicemotion',olay):removeEventListener('devicemotion',olay)};
async function izin(){try{return await D.requestPermission()==='granted'}catch{return false}}
/* iPhone izni uygulama kapanınca unutabilir: açıksa ilk dokunuşta yeniden istenir. Reddedilirse ayar kapanır, bir daha sorulmaz */
if(acik())if(izinli)document.addEventListener('click',async()=>{if(!acik()||bagli)return;await izin()?bagla(true):yaz('0')},{once:true,capture:true});else bagla(true);
return{var:var_,acik,async sec(b){if(b&&izinli&&!await izin()){yaz('0');bagla(false);return false}yaz(b?'1':'0');bagla(b);if(b)it(9,0);return true}}})();
