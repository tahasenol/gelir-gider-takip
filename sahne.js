/* Karşılama ekranındaki eski bilgisayar. Veriyi sayfa verir: {bas, S:[satırlar, satırlar], D:günlük tutarlar, lim, sel, q:kayıt sayısı, son:{n,c}}.
   Yalnızca bir şey değişince çizer; yazı bitince imleç kısa süre yanıp söner, sonra durur. Tuval 400x390 birimdir, genişliğe sığdırılır */
const Sahne=(()=>{
const G=25,F='#5dffa0',az=matchMedia('(prefers-reduced-motion:reduce)'),TAU=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let cv,g,w,q=1,DP=1,kasa=null,koyu=null,v=null,imza='',sf=0,n=0,ac=true,gc=1,dk=0,dr=null,kb=-1,kt=0,bos=0,t=0,kare=0,son=0,sec=null,gorunur=true;
const kutu=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)},gr=(x,a,d)=>{const y=a.length===4?x.createLinearGradient(...a):x.createRadialGradient(...a);for(const[p,c]of d)y.addColorStop(p,c);return y};
const tk=i=>{const r=i/11|0,k=i%11,y=306+r*18,m=62-(y-300)*.42+9,w=(400-2*m)/11;return[m+k*w+1.5,y,w-3,14]};
/* Değişmeyen gövde bir kez çizilir */
function govde(){const c=document.createElement('canvas');c.width=400*q*DP;c.height=390*q*DP;const x=c.getContext('2d');x.scale(q*DP,q*DP);
  const B=gr(x,[60,0,340,290],[[0,'#efe6d0'],[.6,'#ddd1b5'],[1,'#b9ab8b']]);x.save();x.translate(0,384);x.scale(1,.06);x.fillStyle=gr(x,[200,0,20,200,0,190],[[0,koyu?'rgba(255,255,255,.14)':'rgba(0,0,0,.26)'],[1,'rgba(128,128,128,0)']]);x.fillRect(0,-200,400,400);x.restore();
  x.fillStyle='#8f8264';kutu(x,112,282,176,14,3);x.fill();x.fillStyle=B;kutu(x,46,6,308,280,[20,20,12,12]);x.fill();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1.6;kutu(x,48,8,304,276,[18,18,10,10]);x.stroke();
  x.fillStyle=gr(x,[0,24,0,228],[[0,'#9c8f70'],[.2,'#c4b796'],[1,'#ece2ca']]);kutu(x,64,24,272,204,16);x.fill();x.fillStyle='#0b0f0c';kutu(x,76,34,248,184,22);x.fill();
  x.fillStyle='#8f8264';for(let i=0;i<7;i++){kutu(x,70+i*8,246,3.5,24,1.7);x.fill()}x.fillStyle='#3a3325';kutu(x,176,250,112,11,2);x.fill();x.fillStyle='#a89b7b';kutu(x,214,246,36,19,3);x.fill();
  x.fillStyle=gr(x,[0,300,0,382],[[0,'#e9dfc7'],[1,'#b9ab8b']]);x.beginPath();x.moveTo(62,300);x.lineTo(338,300);x.lineTo(372,378);x.quadraticCurveTo(372,384,364,384);x.lineTo(36,384);x.quadraticCurveTo(28,384,28,378);x.closePath();x.fill();return c}
const uz=()=>sf<2?v.S[sf].join('').length:v.S[2].join('').length+v.D.length;
function adim(){t++;let z=false;const h=ac?1:0,o=gc;gc+=(h-gc)*.13;if(Math.abs(h-gc)<.004)gc=h;if(gc!==o)z=true;if(kt>0){kt--;if(!kt)z=true}
  if(dk>0){dk--;n=0;return true}if(ac&&n<uz()){n=Math.min(uz(),n+2);bos=0;return true}if(++bos%32===0)z=true;return z}
const surer=()=>dk>0||kt>0||gc!==(ac?1:0)||ac&&(n<uz()||bos<640);
function ciz(){if(!kasa)kasa=govde();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.drawImage(kasa,0,0);g.scale(q*DP,q*DP);
  for(let i=0;i<33;i++){const[x,y,w,h]=tk(i),b=kt>0&&(i===kb||i===(kb*7+5)%33)?2:0;g.fillStyle='#7f7355';kutu(g,x,y+2,w,h,3);g.fill();g.fillStyle=i%11===10||i%11===0?'#b7a986':'#f5eedd';kutu(g,x,y+b,w,h-1,3);g.fill()}
  g.fillStyle='#7f7355';kutu(g,108,362,184,15,3);g.fill();g.fillStyle='#f5eedd';kutu(g,108,360,184,14,3);g.fill();
  g.fillStyle='#8f8264';g.beginPath();g.arc(314,257,11,0,TAU);g.fill();g.fillStyle=ac?'#39d98a':'#5a5139';g.beginPath();g.arc(314,257,7.5,0,TAU);g.fill();
  if(dk>0){const p=clamp((130-dk)/80,0,1),e=p*p*(3-2*p);g.save();g.beginPath();g.rect(150,255,200,135);g.clip();g.translate(232,256+(1-e)*70-e*86);g.fillStyle='#2b2f3a';kutu(g,-44,0,88,86,4);g.fill();g.fillStyle='#c3c7cf';g.fillRect(-20,0,40,24);g.fillStyle=dr.r;g.fillRect(-34,40,68,42);g.font='700 12.5px "Inter Tight",system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(dr.n,0,61,64);g.restore()}
  g.save();kutu(g,76,34,248,184,22);g.clip();const a=gc;if(a>.01&&v){g.save();g.translate(200,126);g.scale(Math.min(1,a*3),a<.5?Math.max(.012,a*a):Math.max(.25,a*a));g.translate(-200,-126);g.fillStyle=gr(g,[200,120,10,200,126,160],[[0,'#0f3a22'],[1,'#04130b']]);g.fillRect(76,34,248,184);if(a<.6){g.fillStyle=`rgba(170,255,205,${.8-a})`;g.fillRect(76,34,248,184)}
    g.font='21px VT323,"IBM Plex Mono",monospace';g.textBaseline='top';g.textAlign='left';g.shadowColor=F;g.shadowBlur=6*q*DP;g.fillStyle=F;const cw=g.measureText('M').width,Z=dk>0?['DİSKET OKUNUYOR'+'.'.repeat((t>>3)%4)]:v.S[sf];let k=dk>0?99:n,y=46,sx=92,sy=y;
    for(const l of Z){const d=l.slice(0,Math.max(0,k));if(d.trim())g.fillText(d,92,y,216);if(d.length){sx=92+d.length*cw;sy=y}k-=l.length;y+=20}
    if(sf===2&&dk<=0){const D=v.D,N=D.length,m=Math.sqrt(Math.max(...D,1)),s=216/N;for(let i=0;i<N&&k>0;i++,k--){const h=Math.ceil(Math.sqrt(D[i])/m*17);g.globalAlpha=v.sel?v.sel===i+1?1:.35:i<v.lim?1:.35;for(let j=0;j<Math.max(1,h);j++)g.fillRect(92+i*s,190-j*5.4,s-2,3.8)}g.globalAlpha=1;g.fillText('1',92,194);g.textAlign='right';g.fillText(N,308,194)}
    else if((bos>>5)%2===0)g.fillRect(Math.min(sx+3,308),sy+3,8,14);
    g.shadowBlur=0;g.restore();g.fillStyle='rgba(0,0,0,.24)';for(let y=34;y<218;y+=3)g.fillRect(76,y,248,1)}
  g.fillStyle=gr(g,[200,126,80,200,126,168],[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.6)']]);g.fillRect(76,34,248,184);g.fillStyle=gr(g,[90,34,200,190],[[0,'rgba(255,255,255,.15)'],[.55,'rgba(255,255,255,.02)'],[1,'rgba(255,255,255,0)']]);g.beginPath();g.moveTo(76,34);g.lineTo(262,34);g.quadraticCurveTo(150,80,112,218);g.lineTo(76,218);g.fill();g.restore()}
/* Saniyede 60 adım; 120 Hz ekranda da hız aynıdır */
function don(z){kare=0;if(!gorunur||document.hidden)return void(son=0);const k=son?clamp(Math.round((z-son)/16.67),0,4):1;let b=false;if(k){son=son&&k<4?son+k*16.67:z;for(let i=0;i<k;i++)b=adim()||b}if(b)ciz();if(surer())kare=requestAnimationFrame(don);else{son=0;bos=0;ciz()}}
function uyan(){if(!cv||!v||!q)return;if(az.matches){dk=kt=0;gc=ac?1:0;n=uz();bos=0;ciz();return}ciz();if(!kare){son=0;kare=requestAnimationFrame(don)}}
const oku=()=>{const s=!ac?'Bilgisayar kapalı, açmak için dokunun':v.S[sf].filter(x=>x.trim()).map(x=>x.replace(/\s{2,}/g,': ')).join('. ');cv.setAttribute('aria-label',s+(ac?'. Sonraki sayfa için dokunun':''))};
const tus=()=>{bos=0;if(!ac)ac=true;else sf=(sf+1)%3;n=0;oku();uyan()};
function kur(c,f){cv=c;g=c.getContext('2d');sec=f;
  c.onclick=e=>{const r=c.getBoundingClientRect(),X=(e.clientX-r.left)/q,Y=(e.clientY-r.top)/q;if(!e.detail)return tus();bos=0;if(Math.hypot(X-314,Y-257)<26){ac=!ac;n=0;oku();return uyan()}
    if(ac&&sf===2&&Y>72&&Y<218&&X>84&&X<316)return sec(clamp(Math.floor((X-92)/216*v.D.length)+1,1,v.D.length));
    if(Y>296){let en=1e9;for(let i=0;i<33;i++){const[a,b,w]=tk(i),d=Math.hypot(X-a-w/2,Y-b-7);if(d<en){en=d;kb=i}}kt=9}tus()};
  c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tus()}};
  new IntersectionObserver(l=>{gorunur=l.at(-1).isIntersecting;if(gorunur&&v&&surer())uyan()}).observe(c);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&v&&!c.hidden)uyan()});
  for(const f of['21px VT323','700 12px "Inter Tight"'])document.fonts?.load(f,'Ağ1').then(()=>{if(v&&!c.hidden)uyan()}).catch(()=>{});
  const tm=()=>{if(v&&!c.hidden)ayar(v)};new MutationObserver(tm).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-renk']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',tm)}
/* Aynı bilgi yeniden gelirse yazı baştan yazılmaz */
function ayar(y){const W=cv.clientWidth,H=cv.clientHeight,D=Math.min(3,devicePixelRatio||1),k=getComputedStyle(document.documentElement).colorScheme,kk=k==='dark'||k!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches;if(!W||!H)return;
  if(w!==W||DP!==D||kk!==koyu){w=W;DP=D;koyu=kk;q=W/400;cv.width=Math.round(W*D);cv.height=Math.round(H*D);kasa=null}
  const eski=v;v=y;const im=JSON.stringify([y.S,y.D]);if(im!==imza){imza=im;n=eski&&eski.ay===y.ay&&sf===2?uz():0;bos=0}
  if(eski&&y.q>eski.q&&y.son&&!az.matches){ac=true;dk=150;sf=0;const e=document.createElement('i');e.style.color=`var(--c${y.son.c})`;document.body.append(e);dr={n:y.q-eski.q>1?'Ekstre':y.son.n.split(' ')[0],r:getComputedStyle(e).color};e.remove()}
  oku();uyan()}
return{kur,ayar}})();
/* Arp: her gün bir ip, boyu o günün harcamasının karekökü, ucundaki renk günün en büyük kategorisi. Parmak geçince ipler sallanır, gün seçilir.
   Veri: {ay, D:günlük tutarlar, C:gün renkleri (CSS değişken adı), lim, sel, pd:maaş günü} */
const Arp=(()=>{
const az=matchMedia('(prefers-reduced-motion:reduce)'),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),TAU=Math.PI*2,UST=7,ALT=26;
let cv,g,W=0,H=0,v=null,P=[],R={},renk={},kare=0,son=0,par=null,lx=0,gorunur=true,gr=0;
const X=i=>22+i*(W-44)/Math.max(1,P.length-1),boy=i=>{const a=v.D[i],b=a?26+Math.sqrt(a/Math.max(...v.D,1))*(H-UST-ALT-36):i<v.lim?15:9;return gr?Math.min(H-UST-ALT,b*(1+gr*.45)):b};
function renkler(){const e=document.createElement('i');document.body.append(e);for(const k of['ink','mute','line','pay','c0','c1','c2','c3','c4','c5','c6','c7','c8']){e.style.color=`var(--${k})`;renk[k]=getComputedStyle(e).color}e.remove()}
function adim(){let h=0;P.forEach((p,i)=>{if(p.gc>0){h=1;if(!--p.gc)p.v+=p.gv}if(p.b>0){p.b--;h=1;return}const b=boy(i),f=(b-p.u)*.09;p.w=(p.w+f)*.72;p.u+=p.w;p.v+=-p.a*1.5/(p.u+34);p.v*=.974;p.a=clamp(p.a+p.v,-1.1,1.1);h=Math.max(h,Math.abs(b-p.u),Math.abs(p.w),Math.abs(p.a)*60,Math.abs(p.v)*200)});return h>.35}
function ciz(){g.setTransform(cv.width/W,0,0,cv.height/H,0,0);g.clearRect(0,0,W,H);g.lineCap='round';g.strokeStyle=renk.ink;g.lineWidth=2.5;g.beginPath();g.moveTo(14,UST);g.lineTo(W-14,UST);g.stroke();
  P.forEach((p,i)=>{const x=X(i),d=i+1,s=v.sel===d,sn=v.sel&&!s,ile=d>v.lim,dolu=v.D[i]>0,m=d===v.pd,bx=x+Math.sin(p.a)*p.u,by=UST+Math.cos(p.a)*p.u;
    g.strokeStyle=s?renk.ink:m?renk.pay:dolu||!ile?renk.mute:renk.line;g.globalAlpha=s||m?1:sn?.28:dolu?.6:.45;g.lineWidth=s?2:1.2;g.beginPath();g.moveTo(x,UST);g.quadraticCurveTo(x+Math.sin(p.a)*p.u*.12,UST+p.u*.55,bx,by);g.stroke();
    g.globalAlpha=sn?.38:dolu&&ile?.45:1;g.fillStyle=dolu?renk[v.C[i]]:m?renk.pay:ile?renk.line:renk.mute;g.beginPath();g.arc(bx,by,dolu?s?7.5:5.4:2,0,TAU);g.fill()});
  g.globalAlpha=1;g.textBaseline='alphabetic';const y=(t,x,c,a,w)=>{g.font=`${w||400} 13px "Inter Tight",system-ui,sans-serif`;g.textAlign=a;g.fillStyle=c;g.fillText(t,x,H-6)},q=v.sel||v.pd,k=clamp(X(q-1),24,W-24);if(k>50)y('1',18,renk.mute,'left');if(k<W-50)y(P.length,W-18,renk.mute,'right');y(v.sel||'Maaş',k,v.sel?renk.ink:renk.pay,'center',600)}
function don(z){kare=0;if(!gorunur||document.hidden)return void(son=0);const n=son?clamp(Math.round((z-son)/16.67),0,4):1;let h=true;if(n){son=son&&n<4?son+n*16.67:z;for(let i=0;i<n;i++)h=adim();ciz()}if(h||par!==null)kare=requestAnimationFrame(don);else son=0}
function uyan(){if(!cv||!v||!W)return;if(az.matches){P.forEach((p,i)=>{p.u=boy(i);p.a=p.v=p.w=p.b=0});ciz();return}ciz();if(!kare){son=0;kare=requestAnimationFrame(don)}}
/* sec(gün, ilk): ilk dokunuşta aynı gün seçimi kaldırır */
function kur(c,sec){cv=c;g=c.getContext('2d');const gun=x=>clamp(Math.round((x-22)/(W-44)*(P.length-1)),0,P.length-1)+1,xi=e=>e.clientX-c.getBoundingClientRect().left;
  c.onpointerdown=e=>{if(par!==null||!v)return;par=e.pointerId;try{c.setPointerCapture(par)}catch{}lx=xi(e);const d=gun(lx);P[d-1].v+=.045;sec(d,true);uyan()};
  c.onpointermove=e=>{if(e.pointerId!==par)return;const x=xi(e),h=x-lx;P.forEach((p,i)=>{const z=X(i);if(z>Math.min(x,lx)-3&&z<Math.max(x,lx)+3)p.v+=clamp(h*.006,-.09,.09)});if(Math.abs(h)>=1){const o=gun(lx),d=gun(x);lx=x;if(d!==o)sec(d,false)}uyan()};
  c.onpointerup=c.onpointercancel=e=>{if(e.pointerId===par)par=null};
  new IntersectionObserver(l=>{gorunur=l.at(-1).isIntersecting;if(gorunur&&!c.hidden)uyan()}).observe(c);document.addEventListener('visibilitychange',()=>{par=null;if(!document.hidden&&!c.hidden)uyan()});
  const tm=()=>{renkler();if(!c.hidden)uyan()};new MutationObserver(tm).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-renk']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',tm);document.fonts?.ready.then(()=>{if(!c.hidden)uyan()});renkler()}
function ayar(y){const w=cv.clientWidth,h=cv.clientHeight,D=Math.min(3,devicePixelRatio||1);if(!w||!h)return;if(w!==W||h!==H||cv.width!==Math.round(w*D)){W=w;H=h;cv.width=Math.round(w*D);cv.height=Math.round(h*D)}
  const o=v,n=y.D.length;v=y;if(P.length!==n)P=Array.from({length:n},(_,i)=>P[i]||{a:0,v:0,u:0,w:0,b:0});if(!o)P.forEach((p,i)=>{p.b=i;p.v=.02});else if(o.ay!==y.ay)P.forEach(p=>{p.v+=y.ay>o.ay?-.03:.03});else y.D.forEach((a,i)=>{if(a>o.D[i])P[i].v+=.05});uyan()}
/* Rüzgâr: soldan sağa ipleri sallar; gün verilirse yalnız o ip ve komşuları çekilir */
function salla(d){if(az.matches||cv?.hidden)return;P.forEach((p,i)=>{if(d){const u=i+1-d;if(Math.abs(u)<4){p.gc=1+Math.abs(u)*4;p.gv=(u<0?-1:1)*.075/(1+Math.abs(u))}}else{p.gc=1+Math.round(i*1.6);p.gv=.085}});uyan()}
/* Sayfa çekilirken ipler uzar, parmak yana kaydıkça savrulur; bırakınca yaylanır */
function ger(o,dx){if(az.matches||cv?.hidden)return;gr=o;for(const p of P)p.v+=clamp(dx*.0016,-.03,.03);uyan()}
/* Telefon sallanınca: yana ivme ipleri ters yöne savurur, dikey ivme esnetir. Her ip biraz farklı tepki verir */
function it(x,y){if(az.matches||cv?.hidden||!gorunur)return;P.forEach((p,i)=>{p.v-=clamp(x*.0019*(.7+(i*7%5)*.15),-.06,.06);p.w+=clamp(y*.11,-2,2)});uyan()}
return{kur,ayar,salla,ger,it}})();
