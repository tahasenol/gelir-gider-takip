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
function swipe(el,can,go){let x0,y0,t0,dx=0,on=false,id=null,ban=0;const put=x=>el.style.transform=x?`translate3d(${x}px,0,0)`:'';
  el.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button)return;x0=e.clientX;y0=e.clientY;t0=e.timeStamp;dx=0;on=false;id=e.pointerId});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;dx=e.clientX-x0;if(!on){if(Math.abs(e.clientY-y0)>12&&Math.abs(dx)<12){id=null;return}if(Math.abs(dx)<10)return;on=true;try{el.setPointerCapture(id)}catch{}}put(can(dx<0?1:-1)?dx*.85:dx*.2)});
  const up=e=>{if(e.pointerId!==id)return;id=null;if(!on)return;on=false;ban=e.timeStamp;const n=dx<0?1:-1,v=Math.abs(dx)/Math.max(1,e.timeStamp-t0),x=dx*.85;put(0);
    if(e.type==='pointerup'&&can(n)&&(Math.abs(dx)>70||v>.45&&Math.abs(dx)>24)){const a=an(el,{transform:[`translate3d(${x}px,0,0)`,`translate3d(${-n*150}px,0,0)`],opacity:[1,0]},{duration:110,easing:'ease-in',fill:'both'}),f=()=>{a?.cancel();go(n)};a?a.finished.then(f,()=>{}):f()}
    else an(el,{transform:[`translate3d(${can(n)?x:dx*.2}px,0,0)`,'none']},{duration:420,easing:P})};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('click',e=>{if(ban&&e.timeStamp-ban<350){e.stopPropagation();e.preventDefault()}ban=0},true)}
/* Pencereler: telefonda alttan kayan sayfa, üstünden tutup aşağı çekerek kapanır */
function sheet(d){const shut=d.close.bind(d),show=d.showModal.bind(d),ph=()=>innerWidth<700;let a=null,from=0;
  d.showModal=()=>{if(a){a.onfinish=null;a.cancel();a=null;d.classList.remove('out')}if(!d.open)show();an(d,ph()?{transform:['translateY(105%)','none']}:{transform:['scale(.96)','none'],opacity:[0,1]},{duration:ph()?460:260})};
  d.close=()=>{if(!d.open||a)return;if(off())return shut();d.classList.add('out');a=d.animate(ph()?{transform:[`translateY(${from}px)`,'translateY(105%)']}:{transform:['none','scale(.97)'],opacity:[1,0]},{duration:ph()?230:150,easing:'cubic-bezier(.4,0,.9,.6)',fill:'both'});from=0;const b=a;a.onfinish=()=>{shut();d.classList.remove('out');d.style.transform='';b.cancel();a=null}};
  d.addEventListener('cancel',e=>{e.preventDefault();d.close()});
  let y0=null,t0,dy=0;d.addEventListener('pointerdown',e=>{if(!ph()||!e.isPrimary||d.scrollTop>0||e.target.closest('button,input,select')||e.clientY-d.getBoundingClientRect().top>76||e.target===d&&e.clientY<d.getBoundingClientRect().top)return;y0=e.clientY;t0=e.timeStamp;dy=0;try{d.setPointerCapture(e.pointerId)}catch{}});
  d.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);d.style.transform=dy?`translateY(${dy}px)`:''});
  const up=e=>{if(y0==null)return;y0=null;if(!dy)return;const v=dy/Math.max(1,e.timeStamp-t0),x=dy;dy=0;if(e.type==='pointerup'&&(x>120||v>.5&&x>30)){from=x;d.close()}else{d.style.transform='';an(d,{transform:[`translateY(${x}px)`,'none']},{duration:380})}};
  d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up)}
/* Seçim işareti seçenekler arasında kayar */
function thumb(box,sel){const i=document.createElement('i');i.className='th';box.prepend(i);box.classList.add('has');let on=false;const f=()=>{const a=box.querySelector(sel)?.closest('label,a');if(!a||!a.offsetWidth){on=false;return}if(!on)i.style.transition='none';i.style.width=a.offsetWidth+'px';i.style.height=a.offsetHeight+'px';i.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`;if(!on){i.offsetWidth;i.style.transition='';on=true}};
  new ResizeObserver(f).observe(box);box.addEventListener('change',f);f();return f}
/* Bölümler ilk kez göründüğünde yerine oturur */
function reveal(l,fx={}){if(!('IntersectionObserver'in window))return;const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io.unobserve(e.target);if(e.boundingClientRect.top>innerHeight*.6)an(e.target,{transform:['translateY(34px)','none'],opacity:[.2,1]},{duration:620});fx[e.target.id]?.()}},{rootMargin:'0px 0px -4% 0px'});for(const x of l)io.observe(x)}
/* Bütün ekranı ilgilendiren değişim: yumuşak geçiş */
const fade=fn=>{if(off()||!document.startViewTransition)return fn();document.startViewTransition(fn)};
document.addEventListener('touchstart',()=>{},{passive:true});
/* Pencerenin gerçekten dışına mı dokunuldu? İç boşluk sayılmaz */
const out=(e,d)=>{if(e.target!==d||!e.clientX&&!e.clientY)return false;const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
return{out,an,roll,slide,grow,pop,drop,swipe,sheet,thumb,reveal,fade,E,P}})();
