/* Tanıtım turu: ekranı buzlu camla örter, anlatılan yeri açıkta bırakır; karttan çıkan ok orayı gösterir.
   Karttaki küçük arp ilerlemeyi gösterir: her adım bir ip, gelinen adımın boncuğu aşağı iner. Pencere ilk açılışta kurulur. */
var Tur=(()=>{
const $=i=>document.getElementById(i),nav=k=>`nav a[href="#${k}"]`;
/* s: sayfa, k: boncuk ve ışık rengi, a: açıkta kalan yer (dizi tek alan sayılır), b: ikinci okun hedefi, im: simge, p: açıklık payı, ku: yalnız tarayıcıda gösterilir */
const ADIM=[
 {s:'ay',k:4,ad:'Deftere hoş geldiniz',y:'Bir dakikada bölümleri gezelim. Okların gösterdiği yere bakın; kartı yana kaydırarak da ilerleyebilirsiniz.',im:'M12 3.500a8.500 8.500 0 1 1-8.500 8.500M10.500 7.500v9c3 0 5-1.800 5-4.500M8.500 11.700l5-2M8.500 14.200l5-2'},
 {s:'ay',k:0,a:['.amt','#wv'],ad:'Ayınız tek bakışta',y:'Her ip bir gün. İp ne kadar uzunsa o gün o kadar harcanmıştır, boncuğun rengi kategoriyi söyler.',im:'M3.500 4.500h17M7 4.500v8M12 4.500v13M17 4.500v5M7 14.500h.01M12 19.500h.01M17 11.500h.01'},
 {s:'ay',k:4,a:['.amt .duo2'],ad:'Gizleyin, dengenizi görün',y:'Göz düğmesi bütün tutarları kapatır. Halka; harcama hızınızı, maaştan kalanı ve sabit yükü 100 üzerinden puanlar.',im:'M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6M12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5'},
 {s:'ay',k:1,a:['.calt','#cal'],ad:'Nereye, hangi gün?',y:'Bir güne dokununca harcamaları açılır. Yeşil gün maaşınız, çerçeveli günler yaklaşan ödemelerdir.',im:'M5 6h14v14H5zM5 10.500h14M9 3.500V8M15 3.500V8'},
 {s:'ay',k:2,b:'#add',ad:'Yazın ya da ekstre yükleyin',y:'Artıya dokunup harcamayı elle yazın ya da ekstrenizin ekran görüntüsünü seçin. Görüntü telefonda okunur, harcamalar kategorilere ayrılır.',im:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9h8M8 12h8M8 15h5'},
 {s:'ay',k:3,a:['#one h2','#oneR','#oneM'],ad:'Bugün bilmeniz gerekenler',y:'Maaşa kadar günde ne kadar harcayabileceğiniz, yaklaşan ekstre ve zamlanan ödemeler burada sıralanır.',im:'M4 7h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7l11-3v3M15.500 13.500h.01'},
 {s:'ay',k:5,p:3,a:['#ust','#bar'],ad:'Arama, renkler, piyasa',y:'Bütün aylarda arayın, sağdaki düğmeden temanızı seçin. Akan satırda döviz, altın ve borsa vardır; dokununca hangilerini göreceğinizi belirlersiniz.',im:'M11 4.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M16 16l4.500 4.500'},
 {s:'analiz',k:6,a:['#dagilim .dnv','#tab'],b:nav('analiz'),ad:'Para nereye gitti?',y:'Kategorilerin payı ve önceki döneme göre farkı. Aşağıda en çok harcadığınız yerler ve son 12 ayın seyri var.'},
 {s:'sabit',k:1,a:['#rules'],b:nav('sabit'),ad:'Sabit giderler ve taksitler',y:'Kira, abonelik ve taksitleri bir kez yazın, her ay kendiliğinden işlensin. Sıradaki ödeme en üstte durur.'},
 {s:'arac',k:0,a:['#arL .rows'],b:nav('arac'),ad:'Almadan önce sorun',y:'“Alabilir miyim?” alımın nakit akışınıza etkisini gösterir. Kasa yatırımlarınızı ayrı parolayla saklar; abonelik, taksit ve kategori sınırları hemen altında.'},
 {s:'arac',k:4,a:['#arL [data-o=guv]'],ad:'Yedek ve kilit',y:'Kayıtlarınız yalnızca bu telefonda durur. Şifreli yedek alın, girişi kilitleyin, isterseniz Excel’e aktarın.',im:'M12 3.500l7 3v5c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9v-5zM9 12l2 2 4-4'},
 {s:'ay',k:5,ku:1,ad:'Son adım: ana ekrana ekleyin',y:'',im:'M12 14.500V3M8 6.500l4-4 4 4M7.500 10h-2v11h13V10h-2'}];
const BOS=[0,0,0,0],OK=54,az=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,kis=(x,a,b)=>Math.max(a,Math.min(b,x)),yv=x=>Math.round(x*10)/10;
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,tel=ios||/Android/.test(navigator.userAgent),kurulu=()=>navigator.standalone||matchMedia('(display-mode:standalone)').matches;
const bul=q=>{const e=document.querySelector(q);return e&&e.getClientRects().length?e:null};
const kutu=l=>{const r=(l||[]).map(bul).filter(Boolean).map(x=>x.getBoundingClientRect()).filter(x=>x.width&&x.height);return r.length?[Math.min(...r.map(x=>x.left)),Math.min(...r.map(x=>x.top)),Math.max(...r.map(x=>x.right)),Math.max(...r.map(x=>x.bottom))]:null};
const yol=([x,y,X,Y])=>{if(X-x<2||Y-y<2)return'';const r=Math.min(24,(X-x)/2,(Y-y)/2),k=(a,b)=>`A${r} ${r} 0 0 1 ${yv(a)} ${yv(b)}`;return`M${yv(x+r)} ${y}H${yv(X-r)}${k(X,y+r)}V${yv(Y-r)}${k(X-r,Y)}H${yv(x+r)}${k(x,Y-r)}V${yv(y+r)}${k(x+r,y)}Z`};
/* Karttan (sx,sy) hedefe (ex,ey) yay çizen ok; uç, yayın geliş yönüne bakar */
const okYol=(sx,sy,ex,ey)=>{const dy=ey-sy,dx=ex-sx,cy=ey-dy*.7,a=Math.atan2(ey-cy,0),u=q=>`${yv(ex-10*Math.cos(a+q))} ${yv(ey-10*Math.sin(a+q))}`;return[`M${yv(sx)} ${yv(sy)}C${yv(sx+dx*.1)} ${yv(sy+dy*.7)} ${yv(ex)} ${yv(cy)} ${yv(ex)} ${yv(ey)}`,`M${u(.58)}L${yv(ex)} ${yv(ey)}L${u(-.58)}`]};
const OKS='<g class="turOk" hidden><path pathLength="1"/><path pathLength="1"/></g>';
function kur(){const d=document.createElement('dialog');d.id='tur';d.setAttribute('aria-labelledby','turAd');d.setAttribute('aria-describedby','turY');
 d.innerHTML=`<div id="turP"></div><svg id="turH" aria-hidden="true"><defs><linearGradient id="turG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity=".35"/><stop offset=".62" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient></defs><g id="turC"><path class="isi"/><path class="par"/></g>${OKS+OKS}</svg>
 <div id="turK"><div class="turU"><span class="turD" aria-hidden="true"><svg viewBox="0 0 24 24"></svg></span><span id="turS"></span><button id="turX">Turu geç</button></div><h2 id="turAd" tabindex="-1"></h2><p id="turY"></p><div class="turA"><span id="turN" aria-hidden="true"></span><button id="turB" aria-label="Geri"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button id="turI"></button></div></div>`;document.body.append(d);return d}

/* git: sayfa değiştirir, bitti: tur kapanınca çağrılır */
return function(git,bitti){
 const d=$('tur')||kur();if(d.open)return;
 // boş defterde görünmeyen bölümler atlanır; ana ekrana ekleme yalnız telefonun tarayıcısında anlatılır
 const gz=['analiz','sabit'].filter(k=>document.querySelector(nav(k)).classList.contains('gizle')),L=ADIM.filter(x=>!gz.includes(x.s)&&(!x.ku||tel&&!kurulu())),SON=L.length-1;
 const K=$('turK'),P=$('turP'),O=[...d.querySelectorAll('.turOk')],H=[[...BOS],[...BOS]];let i=0,son='',ilk=true,sonY=null,kx=null,kd=0;
 $('turN').innerHTML=L.slice(1).map(x=>`<i style="--k:var(--c${x.k})"></i>`).join('');
 const kare=()=>{if(!d.open)return;const W=innerWidth,V=innerHeight,X=L[i],h=K.offsetHeight,pay=(q,p)=>q&&[Math.max(6,q[0]-p),Math.max(6,q[1]-p),Math.min(W-6,q[2]+p),Math.min(V-6,q[3]+p)],a=pay(kutu(X.a),X.p??8),b=pay(X.b&&kutu([X.b]),4);
  /* Kart alanın altına ya da üstüne konur. İkisine de sığmazsa altta durur ve açıklık kartın üstünde biter */
  const alt=(b?b[1]-OK:V-(X.a?26:0)-10)-h;let y=(V-h)/2;
  if(a){const s=a[1]-OK-h;if(a[3]+OK<=alt)y=a[3]+OK;else if(s>=12)y=s;else{y=alt;a[3]=Math.max(a[1]+60,Math.min(a[3],y-OK))}}else if(b)y=alt;
  y=Math.round(y);if(y!==sonY){sonY=y;K.style.transform=`translate3d(-50%,${y}px,0)`}
  const u=ilk||az()?1:.2;[a,b].forEach((q,j)=>{const h=H[j];if(!q)return h.splice(0,4,...BOS);if(h[2]-h[0]<2){const x=(q[0]+q[2])/2,y=(q[1]+q[3])/2;h.splice(0,4,x-3,y-3,x+3,y+3)}for(let k=0;k<4;k++){h[k]+=(q[k]-h[k])*u;if(Math.abs(q[k]-h[k])<.4)h[k]=q[k]}});ilk=false;
  const s=H.map(h=>yol(h.map(yv))).join('')+W+V;if(s!==son){son=s;const q=H.map(h=>yol(h.map(yv))).join('');P.style.clipPath=`path(evenodd,"M0 0H${W}V${V}H0Z${q}")`;for(const c of $('turC').children)c.setAttribute('d',q)}
  [a,b].forEach((h,j)=>{const G=O[j],kw=K.offsetWidth,sol=(W-kw)/2+34,sag=(W+kw)/2-34,ka=y+K.offsetHeight;let s='',alta=false;
   if(h){alta=h[1]>=ka;const m=(h[0]+h[2])/2,genis=h[2]-h[0]>120,yan=m>W/2+4?-1:1,ex=genis?m-yan*26:m;if((alta?h[1]-ka:y-h[3])>=26)s=okYol(kis(ex+yan*(genis?74:62),sol,sag),alta?ka+7:y-7,ex,alta?h[1]-8:h[3]+8).join('|')}
   if(G._s===s)return;G._s=s;G.toggleAttribute('hidden',!s);if(s){const[g,u]=s.split('|');G.children[0].setAttribute('d',g);G.children[1].setAttribute('d',u);G.style.setProperty('--iy',alta?'5px':'-5px')}});
  requestAnimationFrame(kare)};
 const adim=n=>{d.classList.toggle('geri',n<i);i=n;const X=L[i];git(X.s);d.style.setProperty('--v',`var(--c${X.k})`);d.classList.toggle('bas',!i);
  $('turAd').textContent=X.ad;$('turY').textContent=X.ku?(ios?'Safari’de Paylaş’a dokunup “Ana Ekrana Ekle”yi seçin.':'Tarayıcının menüsünden “Ana ekrana ekle”yi seçin.')+' Defterinizi oradan başlatın: tarayıcıda yazdıklarınız oraya geçmeyebilir.':X.y;
  d.querySelector('.turD svg').innerHTML=X.im?`<path d="${X.im}"/>`:document.querySelector(X.b+' svg').innerHTML;$('turS').textContent=i?`${i} / ${SON}`:'';[...$('turN').children].forEach((x,k)=>x.className=k<i-1?'gec':k===i-1?'on':'');
  $('turB').hidden=!i;$('turX').hidden=i===SON;$('turI').textContent=i?i===SON?'Başla':'İleri':'Gezelim';d.classList.remove('gir');void K.offsetWidth;d.classList.add('gir');
  scrollTo({top:0,behavior:'instant'});const r=kutu(X.a);if(r&&r[3]>innerHeight-K.offsetHeight-OK*(X.b?2:1)-(X.b?80:36))scrollTo({top:Math.max(0,r[1]-64),behavior:'instant'});$('turAd').focus({preventScroll:true})};
 const ileri=()=>i<SON?adim(i+1):d.close(),geri=()=>i&&adim(i-1);
 $('turI').onclick=ileri;$('turB').onclick=geri;$('turX').onclick=()=>d.close();
 K.onpointerdown=e=>{if(e.isPrimary&&!e.target.closest('button')){kx=e.clientX;kd=0;try{K.setPointerCapture(e.pointerId)}catch{}}};
 K.onpointermove=e=>{if(kx===null)return;kd=e.clientX-kx;if(!az()){K.style.transition='none';K.style.translate=`${yv(kd*.35)}px 0`}};
 K.onpointerup=K.onpointercancel=e=>{if(kx===null)return;kx=null;K.style.transition='';K.style.translate='';if(e.type==='pointerup'&&Math.abs(kd)>56){if(kd>0)geri();else if(i<SON)ileri()}};
 d.onkeydown=e=>{if(e.key==='ArrowRight'&&i<SON)ileri();else if(e.key==='ArrowLeft')geri()};
 d.onclose=()=>{git('ay');scrollTo({top:0,behavior:'instant'});bitti?.()};d.showModal();adim(0);requestAnimationFrame(kare)}})();
