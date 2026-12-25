/* Hareket katmanı. Yalnız transform ve opacity canlandırılır: bunları tarayıcı ana iş parçacığından bağımsız çizer, 120 Hz ekranda da takılmaz.
   "Hareketi azalt" açıksa hiçbiri çalışmaz, sayfa aynı sonucu anında gösterir. */
const HR=(()=>{
const rm=matchMedia('(prefers-reduced-motion:reduce)'),E='cubic-bezier(.22,1,.36,1)',P='cubic-bezier(.34,1.4,.64,1)',off=()=>rm.matches||document.hidden;
const an=(el,k,o)=>el&&!off()?el.animate(k,{easing:E,duration:340,fill:'backwards',...o}):null;
/* Sayı: yalnız değişen basamaklar döner */
function roll(el,t,quick){const o=el._t;if(o===t)return;el._t=t;if(quick||o==null||off()||el.closest('dialog:not([open])')){el.textContent=t;return}
  const v=s=>+s.replace(/\D/g,''),up=v(t)>=v(o)?1:-1,n=t.length;el.textContent='';let k=0,last;
  const ps=[...t].map((c,i)=>{const p=o[o.length-n+i];if(p===c){el.append(c);return null}const s=document.createElement('span'),a=document.createElement('b'),z=document.createElement('i');s.className='ro';a.textContent=c;z.textContent=p||'';z.setAttribute('aria-hidden','true');s.append(a,z);el.append(s);return[a,z]});
  for(const p of ps.reverse())if(p){const q={duration:420,delay:k++*22};last=an(p[0],{transform:[`translateY(${up*100}%)`,'none']},q);an(p[1],{transform:['none',`translateY(${-up*100}%)`]},{...q,fill:'both'})}
  const end=()=>{if(el._t===t)el.textContent=t};last?last.finished.then(end,end):end()}
/* Ay değişimi: içerik gidilen yönden gelir */
const slide=(els,dir)=>els.forEach((el,i)=>an(el,{transform:[`translate3d(${dir*(i?26:44)}px,0,0)`,'none'],opacity:[0,1]},{duration:380,delay:i*18}));
/* Çubuklar alttan büyür */
const grow=(l,st=22)=>[...l].forEach((el,i)=>an(el,{transform:['scaleY(0)','none']},{duration:560,delay:i*st}));
const pop=el=>an(el,{transform:['scale(.86)','none']},{duration:420,easing:P});
const drop=el=>an(el,{transform:['translateY(-10px)','none'],opacity:[0,1]},{duration:300});
/* Yatay sürükleme: içerik parmağı izler, eşiği geçince ay değişir */
function swipe(el,can,go,l=[el]){let x0,y0,t0,dx=0,on=false,id=null,ban=0;const put=x=>{for(const q of l)q.style.transform=x?`translate3d(${x}px,0,0)`:''};
  el.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button)return;x0=e.clientX;y0=e.clientY;t0=e.timeStamp;dx=0;on=false;id=e.pointerId});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;dx=e.clientX-x0;if(!on){if(Math.abs(e.clientY-y0)>12&&Math.abs(dx)<12){id=null;return}if(Math.abs(dx)<10)return;on=true;try{el.setPointerCapture(id)}catch{}}put(can(dx<0?1:-1)?dx*.85:dx*.2)});
  const up=e=>{if(e.pointerId!==id)return;id=null;if(!on)return;on=false;ban=e.timeStamp;const n=dx<0?1:-1,v=Math.abs(dx)/Math.max(1,e.timeStamp-t0),x=dx*.85;put(0);
    if(e.type==='pointerup'&&can(n)&&(Math.abs(dx)>70||v>.45&&Math.abs(dx)>24)){const A=l.map(q=>an(q,{transform:[`translate3d(${x}px,0,0)`,`translate3d(${-n*150}px,0,0)`],opacity:[1,0]},{duration:110,easing:'ease-in',fill:'both'})),a=A[0],f=()=>{for(const q of A)q?.cancel();go(n)};a?a.finished.then(f,()=>{}):f()}
    else for(const q of l)an(q,{transform:[`translate3d(${can(n)?x:dx*.2}px,0,0)`,'none']},{duration:420,easing:P})};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('click',e=>{if(ban&&e.timeStamp-ban<350){e.stopPropagation();e.preventDefault()}ban=0},true)}
/* Liste satırını sola çekme: altından düğmeler açılır. is(satır) düğmeleri [[ad,yazı]] verir ya da null; yap(ad,satır) çalışır. Aynı anda tek satır açıktır */
let cekA=null;function cek(box,is,yap){let r=null,x0,y0,t0,on=false,id=null,b=0,G=0,k=null,ban=0,x=0;const T='transform .32s '+E;
  const koy=(v,yay)=>{x=v;r.style.transition=yay&&!off()?T:'none';r.style.transform=v?`translate3d(${v}px,0,0)`:'';if(k)k.style.opacity=Math.min(1,-v/60)};
  const kapat=()=>{if(!r)return;const q=r,z=k;koy(0,true);r=k=null;if(cekA===kapat)cekA=null;setTimeout(()=>{if(q!==r){q.classList.remove('ck');q.style.transform=q.style.transition=''}z?.remove()},off()?0:320)};
  box.addEventListener('pointerdown',e=>{if(e.target.closest('.akt'))return;const q=e.target.closest('.row[data-e]');if(cekA&&q!==r){cekA();ban=e.timeStamp}if(!q||q.parentNode!==box||!e.isPrimary||e.button)return;x0=e.clientX;y0=e.clientY;t0=e.timeStamp;id=e.pointerId;on=false;b=q===r?x:0;if(q!==r&&r)kapat();box._q=q});
  box.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-x0;if(!on){if(Math.abs(e.clientY-y0)>10&&Math.abs(dx)<12){id=null;return}if(Math.abs(dx)<10)return;const q=box._q;if(q!==r){if(dx>0){id=null;return}const l=is(q);if(!l){id=null;return}r=q;k=document.createElement('div');k.className='akt';k.style.top=q.offsetTop+'px';k.style.height=q.offsetHeight+'px';for(const[a,t]of l){const z=document.createElement('button');z.type='button';z.dataset.ck=a;z.textContent=t;k.append(z)}box.append(k);G=l.length*82+8;r.classList.add('ck');cekA=kapat}on=true;try{box.setPointerCapture(id)}catch{}}
    const v=Math.min(0,b+dx);koy(v<-G?-G+(v+G)*.25:v)});
  const up=e=>{if(e.pointerId!==id)return;id=null;if(!on)return;on=false;ban=e.timeStamp;const v=(e.clientX-x0)/Math.max(1,e.timeStamp-t0);e.type==='pointerup'&&(v<-.4||v<.4&&x<-G/2)?koy(-G,true):kapat()};
  box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
  box.addEventListener('click',e=>{const z=e.target.closest('[data-ck]');if(z){e.stopPropagation();const q=r,a=z.dataset.ck;kapat();return yap(a,q)}if(ban&&e.timeStamp-ban<350){e.stopPropagation();e.preventDefault()}else if(r){e.stopPropagation();e.preventDefault();kapat()}ban=0},true)}
document.addEventListener('pointerdown',e=>{if(cekA&&!e.target.closest('.akt,.row[data-e]'))cekA()},true);
/* Aşağı çekip yenileme. olur(hedef) izin verir, ger(0-1,dx) çekildikçe çağrılır, birak() bitince gösterilecek yazıyı döndürür, bos() boştaki yazıyı verir.
   Göstergedeki boncuklar --y kadar iner. Dönen işlev aynı yenilemeyi dokunuşla başlatır */
function asagi(m,g,{olur,ger,esik,birak,bos}){let x0,y0,lx,y=0,ac=null,bek=false,gec=false;const ES=62,yz=g.querySelector('span'),koy=(v,t)=>{y=v;m.style.transition=t||'none';m.style.transform=v?`translate3d(0,${v}px,0)`:'';g.style.setProperty('--t',t?t.replace('transform ',''):'0s');g.style.setProperty('--y',v+'px')};yz.textContent=bos();
  const don=()=>{ger(0,0);koy(0,off()?'':'transform .6s '+P);setTimeout(()=>{if(!y){m.style.transform=m.style.transition='';g.classList.remove('don');yz.textContent=bos()}},620)};
  m.addEventListener('touchstart',e=>{ac=null;if(bek||e.touches.length>1||!olur(e.target))return;x0=lx=e.touches[0].clientX;y0=e.touches[0].clientY;ac=false},{passive:true});
  m.addEventListener('touchmove',e=>{if(ac===null)return;const p=e.touches[0],dy=p.clientY-y0,dx=p.clientX-x0;if(!ac){if(Math.abs(dy)<6&&Math.abs(dx)<6)return;if(dy<=Math.abs(dx)||!e.cancelable){ac=null;return}ac=true;gec=false;y0=p.clientY;yz.textContent='Yenilemek için çekin'}
    e.preventDefault();const v=Math.max(0,130*(1-Math.exp(-(p.clientY-y0)/190)));koy(v);ger(Math.min(1,v/ES),p.clientX-lx);lx=p.clientX;const q=v>ES;if(q!==gec){gec=q;yz.textContent=q?'Bırakınca yenilenir':'Yenilemek için çekin';if(q)esik()}},{passive:false});
  const son=async e=>{if(!ac)return ac=null;ac=null;if(e.type!=='touchend'||!gec)return don();yenile()};
  const yenile=async()=>{bek=true;ger(0,0);koy(ES-6,'transform .3s '+E);g.classList.add('don');yz.textContent='Yenileniyor';const t0=Date.now(),s=await birak();await new Promise(r=>setTimeout(r,Math.max(0,800-(Date.now()-t0))));yz.textContent=s;g.classList.remove('don');setTimeout(()=>{bek=false;don()},650)};
  m.addEventListener('touchend',son);m.addEventListener('touchcancel',son);
  return()=>{if(bek||ac)return;bek=true;yz.textContent='Yenileniyor';koy(ES+16,off()?'':'transform .3s '+E);setTimeout(()=>{esik();yenile()},off()?0:300)}}
/* d.kay verilmişse pencere o düğmeden büyüyerek açılır, kapanırken düğmeye toplanır. Kırpma ve renk canlandırılmaz: onlar her karede yeniden boyatır */
const kok=(d,b)=>{const r=b.getBoundingClientRect(),q=d.getBoundingClientRect();d.style.transformOrigin=`${r.x+r.width/2-q.x}px ${r.y+r.height/2-q.y}px`},KUC='scale(.3)';
/* Pencereler: telefonda alttan kayan sayfa, üstünden tutup aşağı çekerek kapanır */
function sheet(d){const shut=d.close.bind(d),show=d.showModal.bind(d),ph=()=>innerWidth<700;let a=null,from=0;
  d.showModal=()=>{if(a){a.onfinish=null;a.cancel();a=null;d.classList.remove('out')}if(!d.open)show();if(d.kay&&!off()){kok(d,d.kay);an(d,{transform:[KUC,'none']},{duration:440,easing:'cubic-bezier(.2,.9,.25,1)'});an(d,{opacity:[0,1]},{duration:150,easing:'linear'});return}d.style.transformOrigin='';an(d,ph()?{transform:['translateY(105%)','none']}:{transform:['scale(.96)','none'],opacity:[0,1]},{duration:ph()?460:260})};
  d.close=()=>{if(!d.open||a)return;const b0=d.kay;d.kay=null;if(off())return shut();d.classList.add('out');a=b0&&!from?(kok(d,b0),d.animate({transform:['none',KUC],opacity:[1,.9,0]},{duration:230,easing:'cubic-bezier(.5,0,.8,.5)',fill:'both'})):d.animate(ph()?{transform:[`translateY(${from}px)`,'translateY(105%)']}:{transform:['none','scale(.97)'],opacity:[1,0]},{duration:ph()?230:150,easing:'cubic-bezier(.4,0,.9,.6)',fill:'both'});from=0;const b=a;a.onfinish=()=>{shut();d.classList.remove('out');d.style.transform=d.style.transformOrigin='';b.cancel();a=null;if(b0)pop(b0)}};
  d.addEventListener('cancel',e=>{e.preventDefault();d.close()});
  let y0=null,t0,dy=0;d.addEventListener('pointerdown',e=>{if(!ph()||!e.isPrimary||d.scrollTop>0||e.target.closest('button,input,select')||e.clientY-d.getBoundingClientRect().top>76||e.target===d&&e.clientY<d.getBoundingClientRect().top)return;y0=e.clientY;t0=e.timeStamp;dy=0;try{d.setPointerCapture(e.pointerId)}catch{}});
  d.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);d.style.transform=dy?`translateY(${dy}px)`:''});
  const up=e=>{if(y0==null)return;y0=null;if(!dy)return;const v=dy/Math.max(1,e.timeStamp-t0),x=dy;dy=0;if(e.type==='pointerup'&&(x>120||v>.5&&x>30)){from=x;d.close()}else{d.style.transform='';an(d,{transform:[`translateY(${x}px)`,'none']},{duration:380})}};
  d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up)}
/* Seçim işareti seçenekler arasında kayar */
function thumb(box,sel){const i=document.createElement('i');i.className='th';box.prepend(i);box.classList.add('has');let on=false;const f=()=>{const a=box.querySelector(sel)?.closest('label,a');if(!a||!a.offsetWidth){on=false;return}if(!on)i.style.transition='none';i.style.width=a.offsetWidth+'px';i.style.height=a.offsetHeight+'px';i.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`;if(!on){i.offsetWidth;i.style.transition='';on=true}};
  new ResizeObserver(f).observe(box);box.addEventListener('change',f);f();return f}
/* Cam sekme çubuğu: damla parmağı yayla izler, hızlandıkça uzar, bırakınca en yakın sekmeye oturur. Konum tek bir yay ile hesaplanır, yalnız transform yazılır. */
function cam(box,sec,git){const g=document.createElement('i');g.className='cam';box.prepend(g);box.classList.add('has');const tabs=()=>[...box.querySelectorAll('a')].filter(a=>a.offsetWidth),cur=()=>box.querySelector('[aria-current]');
  let x=null,v=0,w=0,vw=0,s=1,vs=0,hx=0,hw=0,hs=1,raf=0,t0=0,id=null,on=false,x0=0,son=null,ban=0;
  const yaz=()=>{const e=Math.min(.22,Math.abs(v)/5200);g.style.transform=`translate3d(${x.toFixed(2)}px,4px,0) scale(${(s*(1+e)).toFixed(4)},${(s*(1-e*.55)).toFixed(4)})`;g.style.width=w.toFixed(1)+'px'};
  const adim=t=>{let d=Math.min(.032,(t-t0)/1000||.008);t0=t;const k=on?900:420,c=on?52:34;for(;d>0;d-=.004){const h=Math.min(d,.004);v+=((hx-x)*k-v*c)*h;x+=v*h;vw+=((hw-w)*420-vw*38)*h;w+=vw*h;vs+=((hs-s)*480-vs*26)*h;s+=vs*h}
    if(!on&&Math.abs(hx-x)<.2&&Math.abs(v)<4&&Math.abs(hw-w)<.3&&Math.abs(hs-s)<.002){x=hx;w=hw;s=hs;v=vw=vs=0;raf=0;yaz();return}yaz();raf=requestAnimationFrame(adim)};
  const kos=()=>{if(off()){x=hx;w=hw;s=1;v=0;yaz();return}if(!raf){t0=performance.now();raf=requestAnimationFrame(adim)}};
  const yer=()=>{const a=cur();if(!a||!a.offsetWidth)return;hw=a.offsetWidth;g.style.height=a.offsetHeight+'px';if(!on)hx=a.offsetLeft;if(x==null){x=hx;w=hw;yaz()}else kos()};
  const altta=px=>{const r=box.getBoundingClientRect(),l=tabs(),q=px-r.left;return l.reduce((b,a)=>Math.abs(a.offsetLeft+a.offsetWidth/2-q)<Math.abs(b.offsetLeft+b.offsetWidth/2-q)?a:b)};
  const izle=e=>{const r=box.getBoundingClientRect(),l=tabs(),min=l[0].offsetLeft,max=l.at(-1).offsetLeft+l.at(-1).offsetWidth-hw,q=e.clientX-r.left-hw/2;hx=q<min?min-(min-q)*.18:q>max?max+(q-max)*.18:q};
  box.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button)return;id=e.pointerId;x0=e.clientX;on=false;son=null;if(cur()?.contains(e.target)){hs=1.1;box.classList.add('tut');kos()}});
  box.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(!on){if(Math.abs(e.clientX-x0)<6)return;on=true;hs=1.14;box.classList.add('tut');try{box.setPointerCapture(id)}catch{}}const a=altta(e.clientX);if(a!==cur()){sec(a)}son=a;izle(e);kos()});
  const bit=e=>{if(e.pointerId!==id)return;id=null;hs=1;box.classList.remove('tut');if(on){on=false;ban=e.timeStamp;yer();if(son)git(son)}kos()};
  for(const n of['pointerup','pointercancel'])box.addEventListener(n,bit);box.addEventListener('dragstart',e=>e.preventDefault());box.addEventListener('contextmenu',e=>e.preventDefault());
  box.addEventListener('click',e=>{if(ban&&e.timeStamp-ban<350){e.stopPropagation();e.preventDefault()}ban=0},true);
  new ResizeObserver(yer).observe(box);yer();return yer}
/* Kendi akan şerit elle iki yana kaydırılır, bırakınca hızını yavaşça yitirip akışa döner. Akış bir CSS animasyonudur; burada yalnız zamanı ileri geri alınır */
function serit(box){let id=null,on=false,x0=0,lx=0,lt=0,v=0,raf=0,tm=0,ban=0;const an_=()=>box.firstElementChild?.getAnimations?.()[0],kay=dx=>{const a=an_(),w=box.firstElementChild?.offsetWidth/2;if(!a||!w)return;const T=a.effect.getComputedTiming().duration;a.currentTime=(((+a.currentTime||0)-dx/w*T)%T+T)%T};
  const birak=()=>{tm=setTimeout(()=>box.classList.remove('tutuk'),500)},dur=()=>{cancelAnimationFrame(raf);clearTimeout(tm);raf=0};
  box.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button||!an_())return;id=e.pointerId;x0=lx=e.clientX;lt=e.timeStamp;on=!!raf;v=0;dur();box.classList.add('tutuk')});
  box.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(!on){if(Math.abs(e.clientX-x0)<7)return;on=true;lx=e.clientX;lt=e.timeStamp}try{box.setPointerCapture(id)}catch{}const dx=e.clientX-lx,dt=Math.max(1,e.timeStamp-lt);v=v*.6+dx/dt*.4;lx=e.clientX;lt=e.timeStamp;kay(dx)});
  const up=e=>{if(e.pointerId!==id)return;id=null;if(!on)return birak();on=false;ban=e.timeStamp;if(e.type!=='pointerup'||e.timeStamp-lt>90)v=0;v=Math.max(-3,Math.min(3,v));let t0=performance.now();const ad=t=>{const d=Math.min(40,Math.max(0,t-t0));t0=t;v*=Math.exp(-d/420);if(Math.abs(v)<.03){raf=0;return birak()}kay(v*d);raf=requestAnimationFrame(ad)};raf=requestAnimationFrame(ad)};
  box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);box.addEventListener('click',e=>{if(ban&&e.timeStamp-ban<350){e.stopImmediatePropagation();e.preventDefault()}ban=0},true)}
/* Bölümler ilk kez göründüğünde yerine oturur */
function reveal(l,fx={}){if(!('IntersectionObserver'in window))return;const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io.unobserve(e.target);if(e.boundingClientRect.top>innerHeight*.6)an(e.target,{transform:['translateY(34px)','none'],opacity:[.2,1]},{duration:620});fx[e.target.id]?.()}},{rootMargin:'0px 0px -4% 0px'});for(const x of l)io.observe(x)}
/* Bütün ekranı ilgilendiren değişim: yumuşak geçiş */
const fade=fn=>{if(off()||!document.startViewTransition)return fn();document.startViewTransition(fn)};
document.addEventListener('touchstart',()=>{},{passive:true});
/* Pencerenin gerçekten dışına mı dokunuldu? İç boşluk sayılmaz */
const out=(e,d)=>{if(e.target!==d||!e.clientX&&!e.clientY)return false;const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
return{out,cek,serit,asagi,an,roll,slide,grow,pop,drop,swipe,sheet,thumb,cam,reveal,fade,E,P}})();
