// Mağaza tarzı tanıtım görselleri. Çalıştırma: node tanitim/gorsel.mjs   (çıktı: tanitim/gorsel/ ve simge/paylas.jpg)
// Ekranlar gerçek uygulamadan çekilir, kayıtların hepsi uydurmadır. Kare ölçüsü App Store 6,9 inç: 1320×2868.
import {chromium,sunucu,KOK} from './ortak.mjs';import {mkdir} from 'node:fs/promises';import path from 'node:path';
const CIK=path.join(KOK,'tanitim/gorsel'),GUN='2026-12-24T14:20:00+03:00',EN=1320,BOY=2868;await mkdir(CIK,{recursive:true});
const s=await sunucu(),b=await chromium.launch();

/* ---------- ekranlar ---------- */
const bekle=p=>p.waitForTimeout(1500);
async function ekran(renk,koyu,is){const c=await b.newContext({viewport:{width:402,height:812},deviceScaleFactor:3,isMobile:true,hasTouch:true,locale:'tr-TR',timezoneId:'Europe/Istanbul',serviceWorkers:'block',colorScheme:koyu?'dark':'light'}),p=await c.newPage();
  p.on('pageerror',e=>{throw e});await p.clock.setFixedTime(new Date(GUN));await p.addInitScript(r=>{localStorage.setItem('defter1-tur','1');localStorage.setItem('defter1-renk',r);localStorage.setItem('defter1-soruldu','2026-12-24')},renk);
  await p.goto(s.url);await p.waitForFunction(()=>window.__t);
  await p.evaluate(()=>{const A=__t.A,L=__t.L.map(e=>({...e,id:'k'+e.id}));localStorage.setItem('defter1',JSON.stringify(L));localStorage.setItem('defter1-ayar',JSON.stringify({...A,m:[...A.m,{k:24323,a:98000}],li:'2026-12-21',eb:undefined}))});
  await p.reload();await p.waitForFunction(()=>window.__t);await p.addStyleTag({content:'#yen span{visibility:hidden}'});await is?.(p);await bekle(p);const r=(await p.screenshot()).toString('base64');await c.close();return r}
const X=(o,f)=>async p=>{await p.evaluate(o=>__t.xGo(o),o);await f?.(p)},sf=k=>p=>p.evaluate(k=>__t.sayfa(k),k);
const kaydir=(p,q,y)=>p.evaluate(([q,y])=>scrollTo({top:document.querySelector(q).getBoundingClientRect().top+scrollY-y,behavior:'instant'}),[q,y]);
const EKSTRE=[['Migros',1536.4,'2026-12-24'],['Shell',2410,'2026-12-22'],['Yemeksepeti',579.9,'2026-12-22'],['Teknosa',2250,'2026-12-19',{i:1,n:6,a:13500}],['BİM',412.75,'2026-12-18'],['Eczane',486.5,'2026-12-11'],['Starbucks',245,'2026-12-10']];
const isler={
 ay:['',0],
 takvim:['yesil',0,async p=>{await kaydir(p,'.calt',14);await p.evaluate(()=>[...document.querySelectorAll('#cal button')].find(x=>x.textContent.trim().startsWith('22'))?.click());await p.waitForTimeout(500);await kaydir(p,'.calt',14)}],
 ekstre:['',1,p=>p.evaluate(l=>{const x=l.map(([n,a,d,t])=>({n,a,d,raw:n,warn:'',...(t&&{t})}));__t.L.splice(0,__t.L.length,...__t.L.filter(e=>e.d<'2026-12-01'));document.getElementById('dlgI').showModal();__t.review(x,Math.round(x.reduce((t,e)=>t+e.a,0)*100)/100,0);document.activeElement.blur()},EKSTRE)],
 analiz:['',0,sf('analiz')],
 al:['altin',0,X('al',async p=>{await p.fill('#lA','36.000');await p.click('#lT [data-n="6"]');await p.evaluate(()=>document.activeElement.blur())})],
 abone:['lira',0,X('abone')],
 kasa:['yesil',1,X('kasa',async p=>{await p.fill('#c1','ornek-parola');await p.fill('#c2','ornek-parola');await p.click('#cG');await p.waitForSelector('#cK',{timeout:20000});
   await p.evaluate(async()=>{const g=(n,o=0)=>{const t=new Date(2026,11,24-n);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`},K=Kasa.veri();K.l=[{id:'a',k:'gau',n:'Gram altın',h:[{d:'2025-11-10',q:24,a:98000}]},{id:'b',k:null,t:'Fon',n:'Para piyasası fonu',h:[{d:'2026-02-03',q:0,a:70000}],v:92400,vd:'2026-12-22'},{id:'c',k:'usd',n:'Dolar',h:[{d:'2026-03-12',q:900,a:39800}]},{id:'d',k:'btc',n:'Bitcoin',h:[{d:'2026-06-01',q:.008,a:17200}]}];
     K.g=Array.from({length:60},(_,i)=>({d:g((59-i)*6),v:Math.round(168000+i*2150+9000*Math.sin(i/4)+5200*Math.sin(i/1.7))}));__t.xGo('kasa');await new Promise(r=>setTimeout(r,60))})})],
 t1:['',1],t2:['yesil',0],t3:['altin',0],t4:['lira',0]};
const G={};{const l=Object.entries(isler);await Promise.all([0,1,2].map(async()=>{for(let x;x=l.shift();)G[x[0]]=await ekran(...x[1])}))}

/* ---------- kareler: zemin uygulamanın temasıdır ---------- */
const K=[
 {g:'ay',z:'#f3f3f5',m:'#0b0b0f',s:'#62626b',ad:'Ayınız,<br>tek bakışta',y:'<img src="simge/192.png"><b>Gider defteri</b>',marka:1},
 {g:'takvim',z:'#c3d8bb',m:'#10301e',s:'#3f5c4a',ad:'Hangi gün,<br>nereye?',y:'Güne dokunun, harcamaları açılsın.'},
 {g:'ekstre',z:'#0b0b0f',m:'#f5f5f7',s:'#a2a2ad',ad:'Ekran görüntüsü<br>yeter',y:'Ekstreniz telefonda okunur ve kategorilere ayrılır.'},
 {g:'analiz',z:'#f3f3f5',m:'#0b0b0f',s:'#62626b',ad:'Para nereye<br>gitti?',y:'Her kategori, önceki döneme göre farkıyla.'},
 {g:'al',z:'#ecdcb0',m:'#3a2a08',s:'#6d5925',ad:'Almadan önce<br>sorun',y:'Tutarı ve taksidi yazın, nakit akışınızı görün.'},
 {g:'abone',z:'#eac8d9',m:'#43142f',s:'#74455e',ad:'Zamlar gözden<br>kaçmaz',y:'Abonelikler yılda kaça geliyor, ne kadar zamlandı.'},
 {g:'kasa',z:'#0a1d13',m:'#e5f2de',s:'#9cbca2',ad:'Yalnızca<br>sizde',y:'Kayıtlar telefonunuzda kalır, Kasa ayrı parolayla açılır.'},
 {g:['t1','t2','t3','t4'],z:'#f3f3f5',m:'#0b0b0f',s:'#62626b',ad:'Renginizi<br>seçin',y:'Dört tema: açık, koyu ya da saate göre.'}];
const RENK=['#1f5ae8','#ec1271','#eaa800','#12c08a','#f0731a','#6d28e0','#0b93b8'],N=K.length;
/* Arp bütün kareler boyunca kesintisiz sürer; ipler ay günleri gibi eşit aralıklıdır, boncuklar kenarda kesilmez */
const DILIM=5,ip=i=>({x:(i+.5)*EN/DILIM,h:Math.round(150+62*Math.sin(i*.55+.6)+46*Math.sin(i*1.9)),c:RENK[(i*3+(i>>2))%7],r:[25,32,28,36][i*7%4]});
const arp=k=>{const o=K[k];return`<svg class="arp" viewBox="0 0 ${EN} 420">${Array.from({length:DILIM},(_,j)=>{const q=ip(k*DILIM+j),x=q.x-k*EN;return`<path d="M${x} 0V${q.h}" stroke="${o.m}" stroke-width="3.500" opacity=".5"/><circle cx="${x}" cy="${q.h}" r="${q.r}" fill="${q.c}"/>`}).join('')}<path d="M0 6H${EN}" stroke="${o.m}" stroke-width="12"/></svg>`};
const durum='<div class="dur"><b>9:41</b><i></i><svg viewBox="0 0 78 14" fill="currentColor"><rect x="0" y="9" width="3.200" height="4.500" rx="1"/><rect x="5" y="6.500" width="3.200" height="7" rx="1"/><rect x="10" y="3.500" width="3.200" height="10" rx="1"/><rect x="15" y=".5" width="3.200" height="13" rx="1"/><path d="M33 2.800c2.500 0 4.800 1 6.500 2.600l1.300-1.400A11.300 11.300 0 0 0 33 .9c-3 0-5.700 1.200-7.800 3.100l1.300 1.400A9.400 9.400 0 0 1 33 2.800m0 4.200c1.400 0 2.700.5 3.700 1.400L38 7a7.300 7.300 0 0 0-10 0l1.300 1.400A5.500 5.500 0 0 1 33 7m0 4c-.8 0-1.500.3-2 .8l2 2.100 2-2.100c-.5-.5-1.200-.8-2-.8"/><rect x="47.500" y="1" width="25" height="12" rx="3.800" fill="none" stroke="currentColor" opacity=".4"/><rect x="49.300" y="2.800" width="21.400" height="8.400" rx="2.200"/><path d="M74 5v4c.8-.3 1.400-1.100 1.400-2S74.800 5.300 74 5" opacity=".5"/></svg></div>';
const telefon=g=>`<div class="tel"><div class="ek">${[g].flat().map((x,i,a)=>`<div class="kat" data-g ${a.length>1?`style="clip-path:polygon(${[i&&i*25+4,i<3?i*25+29:100,i<3?i*25+21:100,i&&i*25-4].map((v,j)=>`${v}% ${j<2?0:100}%`).join()})"`:''}>${durum}<img src="data:image/png;base64,${G[x]}"></div>`).join('')}</div></div>`;
const ortak=`<base href="${s.url}"><link rel="stylesheet" href="yazi/yazi.css"><style>*{box-sizing:border-box;margin:0}body{background:#888;font-family:"Inter Tight",sans-serif;-webkit-font-smoothing:antialiased}
.kare{position:relative;width:${EN}px;height:${BOY}px;overflow:hidden;color:var(--m);background:var(--z);text-align:center}.arp{position:absolute;left:0;top:0;width:100%;height:420px}
.bas{position:absolute;left:60px;right:60px;top:352px}h1{font:italic 600 164px/.98 Newsreader;letter-spacing:-.035em}.bas p{font-size:52px;line-height:1.3;letter-spacing:-.015em;color:var(--s);margin:34px auto 0;max-width:1080px;text-wrap:balance}
.bas .mr{display:flex;align-items:center;justify-content:center;gap:26px;color:var(--m);font-size:58px;margin-top:40px}.mr b{font-weight:650}.mr img{width:104px;border-radius:24px}
.tel{position:absolute;left:50%;top:950px;width:1000px;translate:-50% 0;padding:20px;border-radius:158px;background:#08080a;box-shadow:0 0 0 3px #3b3b41,0 0 0 9px #17171a,0 0 0 11px #55555c,0 70px 130px #00000045,0 24px 50px #0000002e}
.ek{position:relative;overflow:hidden;border-radius:138px;height:${960*874/402}px}.kat{position:absolute;inset:0;background:var(--u)}.kat img{display:block;width:100%}
.dur{height:${960*62/402}px;display:flex;align-items:center;justify-content:space-between;padding:10px 74px 0 104px;color:var(--d)}.dur b{font-size:41px;font-weight:650;letter-spacing:-.01em}.dur i{position:absolute;left:50%;top:27px;width:300px;height:88px;margin-left:-150px;border-radius:50px;background:#000}.dur svg{width:196px}</style>`;
/* Durum çubuğunun rengi ekranın üst kenarında en sık geçen renktir; pencere açıkken onunla birlikte kararır */
const boya=p=>p.evaluate(async()=>{await document.fonts.ready;for(const k of document.querySelectorAll('[data-g]')){const i=k.querySelector('img');await i.decode();const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1206;c.height=30;x.drawImage(i,0,0);const t=x.getImageData(0,0,1206,30).data,n={};for(let q=0;q<t.length;q+=4){const a=[t[q],t[q+1],t[q+2]]+'';n[a]=(n[a]||0)+1}const d=Object.entries(n).sort((a,b)=>b[1]-a[1])[0][0].split(',').map(Number);k.style.setProperty('--u',`rgb(${d})`);k.style.setProperty('--d',d[0]*.3+d[1]*.6+d[2]*.1>105?'#0b0b0f':'#f5f5f7')}});
const sf0=async(w,h,html)=>{const c=await b.newContext({viewport:{width:w,height:h}}),p=await c.newPage();await p.goto(s.url+'yazi/yazi.css');await p.setContent(html);await boya(p);return p};
const kare=(o,k)=>`<section class="kare" style="--z:${o.z};--m:${o.m};--s:${o.s}">${arp(k)}<div class="bas"><h1>${o.ad}</h1><p${o.marka?' class="mr"':''}>${o.y}</p></div>${telefon(o.g)}</section>`;
{const p=await sf0(EN,BOY,ortak+K.map(kare).join(''));const l=await p.$$('.kare');for(let i=0;i<l.length;i++)await l[i].screenshot({path:`${CIK}/${i+1}.jpg`,type:'jpeg',quality:93})}
/* Sekiz kare yan yana */
{const o=.36,w=Math.round(EN*N*o),h=Math.round(BOY*o),p=await sf0(w,h,ortak+`<div style="display:flex;width:${EN*N}px;zoom:${o}">${K.map(kare).join('')}</div>`);await p.screenshot({path:`${CIK}/hepsi.jpg`,type:'jpeg',quality:90})}
/* Bağlantı önizlemesi: WhatsApp ve benzerleri 1200×630 gösterir */
{const p=await sf0(1200,630,ortak+`<style>.p{position:relative;width:1200px;height:630px;overflow:hidden;background:#f3f3f5;color:#0b0b0f}.p .arp{width:1200px;height:auto}.p .y{position:absolute;left:72px;top:236px;width:600px}.p img.s{width:92px;border-radius:21px;display:block}.p h1{font-size:92px;margin-top:22px}.p p{font-size:33px;line-height:1.35;color:#62626b;margin-top:16px;letter-spacing:-.01em}.p .tel{left:930px;top:64px;zoom:.43;left:2170px}</style><div class="p"><svg class="arp" viewBox="0 0 1200 230">${Array.from({length:7},(_,i)=>{const q=ip(i+2),x=46+i*92.300,h=q.h*.62;return`<path d="M${x} 0V${h}" stroke="#0b0b0f" stroke-width="2" opacity=".5"/><circle cx="${x}" cy="${h}" r="${q.r*.5}" fill="${q.c}"/>`}).join('')}<path d="M0 4H1200" stroke="#0b0b0f" stroke-width="8"/></svg><div class="y"><img class="s" src="simge/512.png"><h1>Gider defteri</h1><p>Ayınız tek bakışta. Kayıtlarınız yalnızca telefonunuzda kalır.</p></div>${telefon('ay')}</div>`);await p.screenshot({path:path.join(KOK,'simge/paylas.jpg'),type:'jpeg',quality:88})}
await b.close();s.kapat();
