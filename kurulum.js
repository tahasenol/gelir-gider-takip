/* Ana ekrana ekleme: telefonu ve tarayıcıyı tanır, yalnız ona uyan adımları küçük çizimlerle gösterir. Bağlantıya ilk dokunuşta turdan önce açılır;
   sonradan Araçlar'dan. Düzeni Külliye'deki kurulum adımından uyarlandı. Pencere ilk açılışta kurulur */
var Kur=(()=>{
const ua=navigator.userAgent,$=i=>document.getElementById(i),IOS=/iP(hone|ad|od)/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,AND=/Android/.test(ua);
/* 'ic': Instagram gibi uygulamaların kendi penceresi, oradan ana ekrana eklenemez */
const ORTAM=/Instagram|FBA[NV]|FB_IAB|Line\/|MicroMessenger|Snapchat|musical_ly|Bytedance|TikTok|LinkedInApp|Twitter|WhatsApp|GSA\//i.test(ua)||AND&&/; wv\)/.test(ua)||IOS&&!/Safari\//.test(ua)?'ic':IOS?/CriOS|EdgiOS|FxiOS|OPT\/|OPiOS|DuckDuckGo|YaBrowser/i.test(ua)?'iosDiger':+ua.match(/Version\/(\d+)/)?.[1]>=26?'safari26':'safari':/SamsungBrowser/i.test(ua)?'samsung':'android';
const PAY='M12 14.500V3M8 6.500l4-4 4 4M7.500 10h-2v11h13V10h-2',UC='M5 12h.01M12 12h.01M19 12h.01',UCD='M12 5h.01M12 12h.01M12 19h.01',ARTI='M4 4h16v16H4zM12 8.500v7M8.500 12h7',CIZGI='M4 6.500h16M4 12h16M4 17.500h16',DIS='M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',GERI='M15 5l-7 7 7 7';
/* Adım: [çizim, simge, yazı, not]; simgesi olmayan adımda uygulamanın kendi simgesi durur */
const EV=['ev','','Defter’i ana ekrandan açın'],LISTE=['liste',ARTI,'“Ana Ekrana Ekle”yi seçin','Aşağı kaydırın, sonra “Ekle”ye dokunun'],ADIM={
 safari26:[['alt26',UC,'Sağ alttaki üç noktaya dokunun','Paylaş simgesi varsa ona dokunun'],['menu26',PAY,'“Paylaş”ı seçin'],LISTE,EV],
 safari:[['altPay',PAY,'Alttaki Paylaş’a dokunun','Görünmüyorsa sayfayı biraz aşağı çekin'],LISTE,EV],
 iosDiger:[['ustPay',PAY,'Adres çubuğundaki Paylaş’a dokunun'],LISTE,EV],
 android:[['ustNok',UCD,'Tarayıcının menüsünü açın','Genellikle sağ üstteki üç nokta'],['menuAnd',ARTI,'“Ana ekrana ekle”yi seçin','Bazı telefonlarda “Uygulamayı yükle” yazar'],EV],
 samsung:[['altCiz',CIZGI,'Sağ alttaki üç çizgiye dokunun'],['menuSam',ARTI,'“Sayfa ekle”, sonra “Ana ekran”'],EV],
 ic:[['icNok',IOS?UC:UCD,'Bu pencerenin menüsünü açın','Genellikle sağ üstteki üç nokta'],['icList',DIS,'“Tarayıcıda aç”ı seçin',IOS?'“Safari’de aç” da yazabilir':'“Chrome’da aç” da yazabilir']]}[ORTAM];
const kal=d=>/^M\d+ \d+h\.01/.test(d)?' kal':'',svg=d=>`<svg viewBox="0 0 24 24" class="${kal(d)}" aria-hidden="true"><path d="${d}"/></svg>`;
/* Çizimler: telefonun ilgili yarısı; dokunulacak yer mürekkep renginde */
const im=(x,y,b,d,s='')=>`<g transform="translate(${x-b/2} ${y-b/2}) scale(${b/24})"><path class="im ${s}${kal(d)}" d="${d}"/></g>`,ku=(x,y,w,h,r,s='c1')=>`<rect class="${s}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`,yz=(x,y,t,s='')=>`<text class="${s}" x="${x}" y="${y}">${t}</text>`,hed=(x,y,r,b,d)=>`<circle class="halka" cx="${x}" cy="${y}" r="${r}"/><circle class="hed" cx="${x}" cy="${y}" r="${r}"/>`+im(x,y,b,d,'uz'),
 govde=u=>u?'<path class="cer" d="M20 222V48a36 36 0 0 1 36-36h148a36 36 0 0 1 36 36v174"/>'+ku(107,21,46,11,5.5,'c2'):'<path class="cer" d="M20 0v172a36 36 0 0 0 36 36h148a36 36 0 0 0 36-36V0"/>',
 say=y=>ku(48,y,36,36,9,'c2')+ku(94,y+5,88,9,4.5,'c2')+ku(94,y+21,56,8,4)+ku(48,y+50,164,8,4)+ku(48,y+65,128,8,4),adres=(x,y,w,h)=>ku(x,y,w,h,h/2)+ku(x+w/2-34,y+h/2-4,68,8,4,'c2'),
 sat=(x,y,w,l,s=32)=>l.map((q,i)=>{const Y=y+i*s;return q?ku(x+5,Y+2,w-10,s-4,10,'hed')+im(x+w-24,Y+s/2,15,q[1],'uz')+yz(x+17,Y+s/2+4.5,q[0],'uz'):ku(x+17,Y+s/2-4,54+i*37%48,8,4,'c2')+ku(x+w-31,Y+s/2-7,14,14,4,'c2')}).join('');
const RESIM={
 alt26:()=>govde()+say(18)+'<circle class="c1" cx="52" cy="172" r="15"/>'+im(52,172,14,GERI)+adres(74,157,112,30)+hed(208,172,15,16,UC),
 menu26:()=>govde()+say(4)+ku(84,44,142,146,20,'men')+sat(84,52,142,[['Paylaş',PAY],0,0,0]),
 altPay:()=>govde()+say(14)+adres(36,124,188,28)+im(52,178,16,GERI)+im(90,178,16,'M9 5l7 7-7 7')+hed(130,177,17,19,PAY)+im(170,178,16,'M12 6v14c-2-2-6-2-9-1.500V5c3-.5 7-.5 9 1.500 2-2 6-2 9-1.500v13.500c-3-.5-7-.5-9 1.500')+im(208,178,16,'M8 8h12v12H8zM4 16V4h12'),
 ustPay:()=>govde(1)+adres(36,46,188,32)+hed(206,62,15,16,PAY)+say(100),
 liste:()=>govde()+ku(28,14,204,186,24,'men')+[0,1,2,3].map(i=>ku(46+i*46,28,30,30,8,'c2')).join('')+sat(28,70,204,[0,0,['Ana Ekrana Ekle',ARTI],0],30),
 ustNok:()=>govde(1)+adres(36,46,152,32)+hed(208,62,15,17,UCD)+say(100),
 menuAnd:()=>govde(1)+say(100)+ku(76,44,150,166,14,'men')+sat(76,50,150,[0,0,0,['Ana ekrana ekle',ARTI],0],31),
 altCiz:()=>govde()+say(24)+im(54,172,16,GERI)+im(92,172,16,'M9 5l7 7-7 7')+im(130,172,16,'M4 11l8-7 8 7v9H4z')+im(168,172,16,'M8 8h12v12H8zM4 16V4h12')+hed(206,172,15,15,CIZGI),
 menuSam:()=>govde()+say(4)+ku(28,60,204,138,24,'men')+sat(28,68,204,[0,['Sayfa ekle',ARTI],0,0],30),
 icNok:()=>govde(1)+im(48,62,14,'M5 5l14 14M19 5L5 19')+ku(94,58,72,8,4,'c2')+hed(208,62,15,17,IOS?UC:UCD)+say(100),
 icList:()=>govde(1)+say(100)+ku(76,44,150,136,16,'men')+sat(76,50,150,[0,['Tarayıcıda aç',DIS],0,0],31),
 ev:()=>{let s=govde();for(let i=0;i<12;i++){const x=42+i%4*47,y=6+(i/4|0)*52;s+=i===6?`<rect class="halka kare" x="${x-1}" y="${y-1}" width="37" height="37" rx="10"/><image href="simge/192.png" x="${x-1}" y="${y-1}" width="37" height="37" clip-path="inset(0 round 9px)"/>`+yz(x+17.5,y+47,'Defter','ad'):ku(x,y,35,35,9)}return s+ku(34,164,192,38,18)}};
const kurulu=()=>navigator.standalone||matchMedia('(display-mode:standalone)').matches;
let istem=null,oldu=false,zam=0,bitti=null;
const dur=()=>{clearInterval(zam);zam=0},ciz=r=>{$('kurR').innerHTML=`<svg viewBox="0 0 260 222" class="${/^(ust|menuAnd|ic)/.test(r)?'ustten':'alttan'}">${RESIM[r]()}</svg>`};
const pencere=()=>{const d=document.createElement('dialog');d.id='kur';d.setAttribute('aria-labelledby','kurB');d.innerHTML='<div id="kurR" aria-hidden="true"></div><div id="kurY"><h2 id="kurB" tabindex="-1" autofocus></h2><p id="kurP"></p><ol id="kurL"></ol><p id="kurD" role="status"></p><button class="go" id="kurE"></button><button id="kurG"></button></div>';document.body.append(d);
 $('kurG').onclick=()=>d.close();$('kurE').onclick=ekle;d.onclose=()=>{dur();const f=bitti;bitti=null;f?.()};return d};
/* Adımlar kendiliğinden ilerler; dokunulan adımda durur */
function yaz(){if(!$('kur')?.open)return;dur();const ic=ORTAM==='ic',tek=oldu||istem&&!ic,L=$('kurL');
 $('kurB').textContent=oldu?'Defter ekleniyor':ic?'Önce tarayıcıda açın':'Defter’i ana ekranınıza ekleyin';
 $('kurP').textContent=oldu?'Birkaç saniye sürebilir. Bu sekmeyi kapatıp Defter’i ana ekrandan açın.':ic?'Bu pencere başka bir uygulamanın içinde, buradan ana ekrana eklenemiyor.':IOS?'Uygulama gibi tam ekran açılır, internetsiz de çalışır. Kayıtlarınız orada tutulur; tarayıcıda yazdıklarınız oraya geçmez.':'Uygulama gibi tam ekran açılır, internetsiz de çalışır. Kayıtlarınız yalnızca bu telefonda durur.';
 $('kurE').hidden=oldu||!istem&&!ic;$('kurE').textContent=!ic?'Ana ekrana ekle':IOS?'Bağlantıyı kopyala':'Chrome’da aç';$('kurG').textContent=bitti?'Tarayıcıda devam et':'Kapat';$('kurD').textContent='';L.hidden=tek;
 if(tek){L.innerHTML='';return ciz('ev')}
 L.innerHTML=ADIM.map(([,g,b,n])=>`<li><button>${g?svg(g):'<img src="simge/192.png" alt="">'}<span><b>${b}</b>${n?`<small>${n}</small>`:''}</span></button></li>`).join('');
 const B=[...L.querySelectorAll('button')],sec=i=>{B.forEach((b,k)=>k===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));ciz(ADIM[i][0])};B.forEach((b,i)=>b.onclick=()=>{dur();sec(i)});sec(0);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;let n=0;zam=setInterval(()=>{if(document.hidden)return;if(++n>B.length*4)return dur();sec(n%B.length)},2800)}
async function ekle(){if(ORTAM==='ic'){if(!IOS){location.href=`intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end`;return}
  try{await navigator.clipboard.writeText(location.origin+location.pathname);$('kurD').textContent='Kopyalandı. Safari’yi açıp adres çubuğuna yapıştırın.'}catch{$('kurD').textContent='Kopyalanamadı. Menüden “Tarayıcıda aç”ı seçin.'}return}
 // istem bir kez kullanılır; vazgeçilirse elle ekleme adımları gelir
 const q=istem;istem=null;if(!q)return yaz();try{await q.prompt();if((await q.userChoice).outcome==='accepted')oldu=true}catch{}yaz()}
if(AND){addEventListener('beforeinstallprompt',e=>{e.preventDefault();istem=e;yaz()});addEventListener('appinstalled',()=>{istem=null;oldu=true;yaz()})}
/* uygun: telefonun tarayıcısında ve henüz ana ekrandan açılmamış. ac(f): f verilirse pencere kapanınca çağrılır */
return{uygun:()=>(IOS||AND)&&!kurulu()&&top===self,ac(f){const d=$('kur')||pencere();if(d.open)return;bitti=f||null;d.showModal();d.scrollTop=0;yaz()}}})();
