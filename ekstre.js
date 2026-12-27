/* Ekstre okuyucu. Görüntü tarayıcının içinde okunur, hiçbir sunucuya gönderilmez.
   Ziraat Bankkart düzenine göre denendi: "gg.aa.yyyy  açıklama  tutar" satırları. */
const Ekstre=(()=>{
const norm=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g,c=>'cgiosuai'['çğıöşüâî'.indexOf(c)]).replace(/\s+/g,' ').trim();
const CITY=new Set('adana adiyaman afyon afyonkarahisar agri aksaray amasya ankara antalya ardahan artvin aydin balikesir bartin batman bayburt bilecik bingol bitlis bolu burdur bursa canakkale cankiri corum denizli diyarbakir duzce edirne elazig erzincan erzurum eskisehir gaziantep giresun gumushane hakkari hatay igdir isparta istanbul izmir kahramanmaras karabuk karaman kars kastamonu kayseri kilis kirikkale kirklareli kirsehir kocaeli konya kutahya malatya manisa mardin mersin mugla mus nevsehir nigde ordu osmaniye rize sakarya samsun sanliurfa siirt sinop sirnak sivas tekirdag tokat trabzon tunceli usak van yalova yozgat zonguldak trtr tr'.split(' '));
// BÜYÜK HARF → Okunur Ad. Noktasız I, komşu ünlüye göre i ya da ı olur (ISTIKLAL → İstiklal, BALIKCI → Balıkcı)
const title=w=>{if(/\d/.test(w)||w.length<2)return w;let o='';for(let i=0;i<w.length;i++){let c=w[i];if(c==='I'){let v='';for(let j=i-1;j>=0&&!v;j--)if(/[AEIİOÖUÜıi]/.test(o[j])||/[aeoöuü]/.test(o[j]))v=o[j];for(let j=i+1;j<w.length&&!v;j++)if(/[AEİOÖUÜ]/.test(w[j]))v=w[j].toLocaleLowerCase('tr');c=/[aıou]/.test(v)?'ı':'i'}else c=c.toLocaleLowerCase('tr');o+=c}return o[0].toLocaleUpperCase('tr')+o.slice(1)};
function clean(s){s=s.replace(/\(.*$/,'').replace(/\b\d{1,2}\.?\s?Tak\b.*/i,'').replace(/^\W*\d\d\/\d\d\s+/,'').replace(/^[^\p{L}\d]+/u,'').replace(/^([SE]|[İI]YZ[İI]CO|[QO]NBPAY|PAYCELL|HEPS[İI]PAY|PAYTR|PARAM|S[İI]PAY)\s?\//i,'').replace(/(\b\d[\d.,]*\s?)?\b(USD|EUR|GBP|CHF)\b.*/,'').replace(/(\b\d[\d.,]*\s?[$€£]|[$€£]\s?\d).*/,'').replace(/(\S)\s+%\s?\d.*/,'$1').replace(/[*_|,;:!]+/g,' ').replace(/-?\b\d{4}\b-?/g,' ');
  let w=s.split(/[\s]+/).map(x=>x.replace(/^[.\-]+|[.\-]+$/g,'')).filter(Boolean);
  while(w.length>1&&CITY.has(norm(w.at(-1))))w.pop();
  const k=w.filter(x=>/^A101$/i.test(x)||!/^[A-ZK]{0,2}\.?R?\d{3,}$/.test(x)&&x.length>0);if(k.length)w=k;
  return w.map(title).join(' ').replace(/Sıgorta/g,'Sigorta').replace(/Turızm/g,'Turizm').replace(/Sanayı/g,'Sanayi').replace(/physıcıan/i,'physician').replace(/ıa\b/g,'ia').slice(0,40)||'Adsız işlem'}
const money=s=>{s=s.replace(/\s/g,'');const m=s.match(/^(.*)[.,](\d\d)$/);return m?+(m[1].replace(/\D/g,'')+'.'+m[2]):NaN};
// Binlik noktası olmayan 1234,56 da bütün okunur; yalnız son üç basamağını almak tutarı sessizce küçültürdü
const AMT=/\d+(?:\.\s?\d{3})*\s?,\s?\d\d/, DATE=/(\d\d)[.,](\d\d)[.,]\s?(20\d\d)/;

/* Kart borcunun ödenmesi harcama değildir. ODE kesin olanlar atlanır; ODE2 benzeyenler seçilmeden gösterilir */
const ODE=/odeme.{0,14}tesekk|hesaptan odeme|(borc|bakiye|donem|onceki).{0,14}(devir|devreden)|(devir|devreden).{0,4}(borc|bakiye)|^devir$/,ODE2=/otomatik odeme|kredi karti odeme|kart odemesi|borc odeme|(sube|internet|mobil|atm).{0,12} odeme|^odeme(niz)?$/;
/* Satırdaki lira tutarı: döviz ve yüzde olarak yazılan sayılar geçilir. Ardından daha büyük bir tutar geliyorsa hangisinin doğru olduğu bilinemez, kullanıcıya sorulur */
const tutar=s=>{const l=[...s.matchAll(new RegExp(AMT,'g'))].filter(m=>!/(^|[^\d\s])\s*([$€£%]|\b(USD|EUR|GBP|CHF))\s?$/i.test(s.slice(0,m.index))&&!/^\s?([$€£%]|(USD|EUR|GBP|CHF)\b)/i.test(s.slice(m.index+m[0].length)));return{m:l[0],cok:l.slice(1).some(x=>money(x[0])>money(l[0][0]))}};
/* rows: [{date:'yyyy-mm-dd'|null, text}] → harcama satırları */
function parse(rows){const out=[];let last=null;const ilk=rows.find(r=>r.date)?.date;for(const{date,text,kn,sup}of rows){
  const tk=text.match(/([\d.,]+)\s*TL\s*.{0,2}[sş]lemin\s*(\d+)\s*\/\s*(\d+)/i),rest=tk?text.slice(text.indexOf(tk[0])+tk[0].length):text,{m,cok}=tutar(rest);
  const d=date||last||ilk;if(date)last=date;if(!m||!d)continue;
  const a=money(m[0]),head=tk?text.slice(0,text.indexOf(tk[0])):rest.slice(0,m.index),n=norm(head);
  // eksi işareti, bitişik artı ya da açıklamadaki "iade" para girişini; noktasız dört basamak ve ayrı duran baş rakam eksik okunmuş tutarı düşündürür
  const once=rest.slice(0,m.index),iade=/(^|\s)[-−–—]\s?$/.test(once)||/(^| )iade/.test(n),supheli=cok||/^\d{4,}/.test(m[0])||/(^|\s)\d{1,3}\s$/.test(once)&&/^\d{3}\s?,/.test(m[0]);
  if(ODE.test(n)||!(a>0))continue;
  const after=rest.slice(m.index+m[0].length,m.index+m[0].length+1);
  const x={n:clean(head),raw:head.trim(),a,d,warn:ODE2.test(n)?'Kart ödemesi olabilir':!date?'Tarihi okunamadı':/[^\s]/.test(after)||iade?'İade olabilir':supheli?'Tutarı kontrol edin':''};
  if(tk&&(+tk[3]>60||+tk[2]>+tk[3]||+tk[2]<1))x.warn=x.warn||'Taksit sayısı okunamadı';else if(tk&&+tk[3]>1)x.t={i:+tk[2],n:+tk[3],a:money(tk[1])||a*tk[3]};
  if(kn)x.kn=1;if(sup)x.warn=x.warn||'Tutarı kontrol edin';out.push(x)}
  /* Taksit satırında ilk alım tarihi yazıyorsa (görüntüdeki öteki satırlardan çok eskiyse) tarih, bu taksidin ayına taşınır */
  const duz=out.filter(x=>!x.t).map(x=>x.d).sort(),gn=s=>new Date(s)/864e5;if(duz.length>2)for(const x of out)if(x.t?.i>1&&gn(duz[0])-gn(x.d)>20){const k=+x.d.slice(0,4)*12+ +x.d.slice(5,7)-2+x.t.i,y=k/12|0,m=k%12;x.d=`${y}-${String(m+1).padStart(2,'0')}-${String(Math.min(+x.d.slice(8),new Date(y,m+1,0).getDate())).padStart(2,'0')}`}
  return out}

/* Banka mesajları (Ziraat). Yalnız iki kalıp okunur: kartla yapılan işlem ve hesaptan gönderilen para. Şifre mesajı, gelen para ve tanıtım hiçbir kalıba uymaz.
   Kart ve hesap numarası alınmaz. Kart mesajında tarih yazmaz; kestirme her mesajın başına "27 Ara 2026 14:05 |" koyar, yoksa bugün sayılır */
const AYK='oca sub mar nis may haz tem agu eyl eki kas ara'.split(' '),DMG=/(?:(20\d\d)-(\d\d)-(\d\d)|(\d{1,2})[. ](\d{1,2}|\p{L}{3,8})[. ](20\d\d))\D{0,6}?(\d{1,2})[:.](\d\d)(?:[:.]\d\d)?\s*\|\s*/u,
  damga=m=>{const y=m[1]||m[6],a=m[2]||(/^\d/.test(m[5])?m[5]:AYK.indexOf(norm(m[5]).slice(0,3))+1),g=m[3]||m[4];return a>=1&&a<=12&&g>=1&&g<=31?{d:[y,...[a,g].map(x=>String(x).padStart(2,'0'))].join('-'),z:m[7].padStart(2,'0')+':'+m[8]}:null},
  // yer alanının sonunda, boşluklarla ayrılmış ve kısaltılmış şehir durur: "MAVI KAFE     ISTANB"
  yer=s=>{s=s.trim().replace(/^(.{3,}\S)\s{2,}\S[^]*$/,'$1');const w=s.split(/\s+/),k=norm(w.at(-1));if(w.length>1&&k.length>4&&[...CITY].some(c=>c.startsWith(k)))w.pop();return clean(w.join(' '))};
function mesaj(t,bugun){const out=[],yerleri=[],gor=new Set;let red=0;t=t.replace(/\u00a0/g,' ');
  const once=i=>{const m=t.slice(Math.max(0,i-60),i).match(new RegExp(DMG.source+'$','u'));return m&&damga(m)},
    koy=(x,i,s)=>{yerleri.push(i);if(s){x.d=s.d;x.z=s.d+' '+s.z;const k=x.z+'|'+x.a+'|'+x.n;if(gor.has(k))return;gor.add(k)}else{x.d=bugun;x.tar=1}out.push(x)};
  for(const m of t.matchAll(/(?:SON 4 HANES[Iİ] \S+ OLAN )?KARTINIZLA\s+([\d.,]+)\s*([A-Z]{2,3})\s+TUTARINDA\s+([^]{2,70}?)\s+ADLI\s+F[Iİ]RMADA\s?\/\s?KURUMDA\s+([^.|]{3,60})/gi)){const son=norm(m[4]),a=money(m[1]);
    if(/yapil(ama|mam|mad)|gerceklesme|gerceklestirileme|redded|onaylanma|yetersiz/.test(son)){red++;yerleri.push(m.index);continue}if(!(a>0))continue;
    const b=m[2].toUpperCase();koy({n:yer(m[3]),raw:m[3].trim(),a,warn:/\b(iade|iptal)/.test(son)?'İade olabilir':'',...(b!=='TL'&&b!=='TRY'&&{dv:b.toLowerCase()})},m.index,once(m.index))}
  for(const m of t.matchAll(/(\d\d)\.(\d\d)\.(20\d\d)\s+saat\s+(\d\d:\d\d).{0,3}de\s+\S+\s+(?:ek\s+)?nolu\s+hesab[iı]n[iı]zdan\s+(?:FAST|EFT|HAVALE)\s+ile\s+([^]{2,120}?)\s+TR\d\d\S*\s+hesab[iı]na\s+([\d.,]+)\s*TL\s+aktar/gi)){const a=money(m[6]),n=m[5].replace(/\s+(sanayi|ticaret|limited|anonim|[sş]irketi|san|tic|ltd|[sş]ti|a\.?[sş])\b\.?/gi,'');
    if(a>0)koy({n:clean(n),raw:n,a,hv:1,warn:'Hesaptan gönderildi'},m.index,{d:`${m[3]}-${m[2]}-${m[1]}`,z:m[4]})}
  const D=[...t.matchAll(new RegExp(DMG.source,'gu'))],missed=D.filter((m,i)=>{const p=m.index,q=D[i+1]?.index??t.length;return!yerleri.some(y=>y>=p&&y<q)&&!/[sş]ifre/i.test(t.slice(p,q))}).length;
  return{items:out,red,missed}}

const js=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('Okuma bileşeni yüklenemedi. Bağlantınızı kontrol edip yeniden deneyin.'));document.head.append(s)});
let W,tick=()=>{};
async function worker(){if(W)return W;const txt=async u=>{const q=await fetch(u).catch(()=>null);if(!q?.ok)throw new Error('Okuma bileşeni yüklenemedi. Bağlantınızı kontrol edip yeniden deneyin.');return q.text()};
  const[core,wk]=await Promise.all([txt('ocr-core.js'),txt('ocr-worker.js'),window.Tesseract||js('ocr-api.js'),window.TUR_MODEL||js('tur-model.js')]);
  // Dil modeli işçinin içine konur ve işçinin ağ erişimi kapatılır: görüntü buradan dışarı çıkamaz.
  const src=new Blob(['const M="',window.TUR_MODEL,'";self.fetch=async u=>{const d=String(u).startsWith("data:");return new Response(Uint8Array.from(atob(d?u.slice(u.indexOf(",")+1):M),c=>c.charCodeAt(0)),{headers:{"content-type":d?"application/wasm":"application/octet-stream"}})};self.XMLHttpRequest=self.WebSocket=undefined;\n',core,'\n;self.TesseractCore=self.TesseractCore||TesseractCore;\n',wk],{type:'text/javascript'});
  W=await new Promise((ok,no)=>{const fail=()=>no(new Error('Metin okuma başlatılamadı. Sayfayı yenileyip yeniden deneyin.')),t=setTimeout(fail,60000);
    Tesseract.createWorker('tur',1,{workerPath:URL.createObjectURL(src),workerBlobURL:false,langPath:'https://model.invalid',gzip:false,corePath:'core.js',cacheMethod:'none',errorHandler:fail,logger:m=>m.status==='recognizing text'&&tick(m.progress)}).then(w=>{clearTimeout(t);ok(w)},fail)});
  await W.setParameters({tessedit_pageseg_mode:'6'});return W}

function crop(img,x,y,w,h,z){const c=document.createElement('canvas');c.width=Math.round(w*z);c.height=Math.round(h*z);const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(img,x,y,w,h,0,0,c.width,c.height);const p=g.getImageData(0,0,c.width,c.height),d=p.data;
  for(let i=0;i<d.length;i+=4){const l=.3*d[i]+.59*d[i+1]+.11*d[i+2];d[i]=d[i+1]=d[i+2]=l>190?255:l}g.putImageData(p,0,0);return c}

async function read(file,on){const w=await worker();let img;try{img=await createImageBitmap(file)}catch{throw new Error('Bu dosya görüntü olarak açılamadı. Ekran görüntüsü (PNG veya JPEG) seçin.')}
  const IW=img.width,IH=img.height,z=Math.max(1,Math.min(3,2412/IW));let base=0,span=.2;tick=p=>on(base+p*span);
  const med=a=>a.slice().sort((p,q)=>p-q)[a.length>>1],oku=async(x,y,b,g,k)=>(await w.recognize(crop(img,x,y,g,b-y,k))).data.lines.map(l=>({text:l.text.trim(),words:l.words,y:y+(l.bbox.y0+l.bbox.y1)/2/k,u:y+l.bbox.y0/k,d:y+l.bbox.y1/k}));
  // 1) yalnız tarih sütunu: satırların yeri ve yazı boyu bulunur. Okuyucu rakamları 25-35 piksel boyundayken en doğru okur, büyüdükçe 5'i 2 sanır, baştaki 7'yi atlar; ikinci okuma bu boyda yapılır
  const tarih=async k=>(await oku(0,0,IH,Math.round(IW*.3),k)).flatMap(l=>{const t=l.words.find(q=>DATE.test(q.text));if(!t||t.bbox.x0/k>IW*.16)return[];const m=t.text.match(DATE);if(+m[2]<1||+m[2]>12||+m[1]<1||+m[1]>31)return[];return[{date:`${m[3]}-${m[2]}-${m[1]}`,y:(t.bbox.y0+t.bbox.y1)/2/k,h:(t.bbox.y1-t.bbox.y0)/k,r:t.bbox.x1/k}]});
  let rows=await tarih(z),zt=z;if(rows.length>1){zt=Math.min(z,27/med(rows.map(r=>r.h)));if(zt<z*.9){const iki=await tarih(zt);for(const r of rows)if(!iki.some(q=>Math.abs(q.y-r.y)<r.h))iki.push(r);rows=iki.sort((p,q)=>p.y-q.y)}}
  if(rows.length<2)throw new Error('Bu görüntüde ekstre satırı bulunamadı. İşlem listesinin tarih sütunuyla birlikte göründüğünden emin olun.');
  const h=med(rows.map(r=>r.h)),right=med(rows.map(r=>r.r)),top=Math.max(0,rows[0].y-h*1.1),bot=Math.min(IH,rows.at(-1).y+h*1.1);
  // 2) açıklama ve tutarlar, tarih sütunu kesilmiş olarak. Tutarlar biraz büyük ölçekte bir daha okunur: uyuşmayan ya da yalnız birinde çıkan satır kullanıcıya gösterilir
  base=.2;span=.3;const x0=Math.round(right+h*.7),oy=k=>oku(x0,top,bot,IW-x0,k),lines=await oy(zt);base=.5;const lines2=await oy(zt*1.35),son=t=>{const m=[...t.matchAll(new RegExp(AMT,'g'))].at(-1);return m?money(m[0]):null};
  const got=lines.filter(l=>AMT.test(l.text)).map(l=>{const r=rows.reduce((b,q)=>Math.abs(q.y-l.y)<Math.abs(b.y-l.y)?q:b),ok=Math.abs(r.y-l.y)<h*.75,q=lines2.find(q=>Math.abs(q.y-l.y)<h*.75&&son(q.text)!=null);if(ok)r.used=true;return{date:ok?r.date:null,text:l.text,y:l.y,sup:q&&son(q.text)!==son(l.text)}});
  for(const l of lines2){const r=rows.find(r=>!r.used&&Math.abs(r.y-l.y)<h*.75);if(r&&AMT.test(l.text)){r.used=true;got.push({date:r.date,text:l.text,y:l.y,sup:true})}}got.sort((a,b)=>a.y-b.y);
  // tarihi okunamayan ilk ve son satırlar yukarıdaki kesitin dışında kalır; komşu bantlarda aranır. Satır aralığı bozulunca ya da başlığa, toplama gelince durulur
  const adim=med(rows.slice(1).map((r,i)=>r.y-rows[i].y))||h*3,bant=async(a,b,y0,yon)=>{if(b-a<h*1.2)return[];const o=[],l=(await oku(x0,a,b,IW-x0,zt)).sort((p,q)=>(p.y-q.y)*yon);
    for(const s of l){if(Math.abs(s.y-y0)>adim*1.6||/borc|limit|asgari|toplam|bakiye|donem|ekstre|kesim|son odeme/.test(norm(s.text)))break;const m=s.text.match(AMT);if(!m||s.u<2||s.d>IH-2||!/\p{L}{3}/u.test(s.text.slice(0,m.index)))continue;o.push({date:null,text:s.text,kn:1});y0=s.y}return o};
  got.unshift(...(await bant(Math.max(0,top-adim*3),top,rows[0].y,-1)).reverse());got.push(...await bant(bot,Math.min(IH,bot+adim*3),rows.at(-1).y,1));
  // 3) üst başlıktaki Dönem Borcu: okunan satırların sağlaması için
  base=.8;let debt=null;if(top>h*10){const C=(await w.recognize(crop(img,IW*.42,0,IW*.45,top,zt))).data;for(const l of C.lines){const n=norm(l.text),t=/borcu\s+t/.test(n)&&l.text.match(/(\d[\d.]*\s?,\s?\d\d)/);if(t){debt=money(t[1]);break}}}
  const paid=lines.filter(l=>ODE.test(norm(l.text))).map(l=>l.y);
  on(1);img.close();return{items:parse(got),debt,missed:rows.filter(r=>!r.used&&!paid.some(y=>Math.abs(y-r.y)<h*.75)).length}}
return{read,parse,mesaj,clean,norm}})();
