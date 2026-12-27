/* Şifreli yedek ve giriş kilidi. Hiçbir şey ağa gitmez; yedek dosyasını kullanıcı kendi seçtiği yere kaydeder. */
const Yedek=(()=>{
const S=crypto.subtle,TUR=600000,b64=b=>{let s='';for(const x of new Uint8Array(b))s+=String.fromCharCode(x);return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),rnd=n=>crypto.getRandomValues(new Uint8Array(n)),te=new TextEncoder;
const tur=async(p,s,n,alg,len)=>{const k=await S.importKey('raw',te.encode(p.normalize('NFKC')),'PBKDF2',false,['deriveBits','deriveKey']),o={name:'PBKDF2',hash:'SHA-256',salt:s,iterations:n};return alg?S.deriveKey(o,k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']):new Uint8Array(await S.deriveBits(o,k,len))};
/* Dosya: {tur:'gider-defteri',v,n:yineleme,s:tuz,i:iv,c:şifreli içerik} */
const anahtar=async p=>{const s=rnd(16);return{s,k:await tur(p,s,TUR,true)}};
/* Açılamayacak dosya verilmez: içerik geri yükleme denetiminden geçer, şifreli hali de bir kez çözülüp karşılaştırılır */
const sifrele=async(a,d)=>{const t=JSON.stringify(d),q=JSON.parse(t),kotu=q.L?.find(e=>!kayitOk(e));if(kotu)throw Object.assign(Error(`“${String(kotu.n).slice(0,40)}” kaydı yedeğe uygun değil. Kaydı açıp tutarını, tarihini ve taksit sayısını düzeltin, sonra yeniden deneyin.`),{kul:1});denet(q);
  const i=rnd(12),c=await S.encrypt({name:'AES-GCM',iv:i},a.k,te.encode(t));if(new TextDecoder().decode(await S.decrypt({name:'AES-GCM',iv:i},a.k,c))!==t)throw Error('yedek');return JSON.stringify({tur:'gider-defteri',v:1,n:TUR,s:b64(a.s),i:b64(i),c:b64(c)})};
const oku=t=>{let j;try{j=JSON.parse(t)}catch{}if(j?.tur!=='gider-defteri'||j.v!==1||!(j.n>=1e5&&j.n<=5e6)||!j.s||!j.i||!j.c)throw Error('Bu dosya bir gider defteri yedeği değil.');return j};
const coz=async(j,p)=>{const k=await tur(p,un(j.s),j.n,true);let b;try{b=await S.decrypt({name:'AES-GCM',iv:un(j.i)},k,un(j.c))}catch{throw Error('Şifre yanlış ya da dosya bozulmuş.')}return denet(JSON.parse(new TextDecoder().decode(b)))};
/* Yedekten gelen her kayıt biçim denetiminden geçer */
const T=/^(19|20)\d\d-\d\d-\d\d$/,say=x=>typeof x==='number'&&isFinite(x),yazi=x=>typeof x==='string'&&x.length<400;
/* Sınırlar, uygulamanın bugüne dek üretebildiği her kaydı kapsar: eski bir okuma hatası bütün yedeği açılamaz kılmasın */
const ad=x=>typeof x==='string'&&x.length<4000,kayitOk=e=>!!(e&&yazi(e.id)&&/^[\w-]+$/.test(e.id)&&ad(e.n)&&Number.isInteger(e.c)&&e.c>=0&&e.c<9&&say(e.a)&&T.test(e.d)&&(e.r===0||e.r==='m'||Number.isInteger(e.r)&&e.r>1&&e.r<=999)&&(e.e==null||Number.isInteger(e.e))&&(e.g==null||Number.isInteger(e.g)&&e.g>0&&e.g<32)&&(e.dv==null||Array.isArray(e.dv)&&/^(usd|eur|gbp)$/.test(e.dv[0])&&say(e.dv[1]))&&(e.h==null||typeof e.h==='object'&&Object.entries(e.h).every(([k,v])=>/^\d+$/.test(k)&&say(v))));
function denet(d){const L=d?.L,A=d?.A,ok=Array.isArray(L)&&L.every(kayitOk)&&(d.K==null||Kasa.gecerli(d.K))&&(A==null||Array.isArray(A.m)&&A.m.every(x=>say(x.k)&&say(x.a))&&(A.ek==null||Array.isArray(A.ek)&&A.ek.every(x=>yazi(x.id)&&ad(x.n)&&say(x.a)&&T.test(x.d)))&&(!A.g||A.g>=1&&A.g<=28)&&(!A.ks||A.ks>=1&&A.ks<=31)&&(!A.sg||A.sg>=1&&A.sg<=20)&&(A.eks==null||Array.isArray(A.eks)&&A.eks.every(x=>T.test(x.k)&&say(x.a)))&&(A.va==null||Array.isArray(A.va)&&A.va.every(x=>T.test(x.d)&&say(x.n)&&(x.y==null||say(x.y))))&&(A.eks==null||A.eks.every(x=>x.p==null||T.test(x.p)))&&(A.sn==null||typeof A.sn==='object'&&Object.entries(A.sn).every(([k,v])=>/^[0-8]$/.test(k)&&say(v)&&v>0))&&(A.yg==null||Array.isArray(A.yg)&&A.yg.every(x=>yazi(x.id)&&/^[\w-]+$/.test(x.id)&&yazi(x.n)&&say(x.a)&&Number.isInteger(x.m)&&x.m>=0&&x.m<12&&Number.isInteger(x.g)&&x.g>0&&x.g<32))&&(A.bt==null||typeof A.bt==='object'&&Object.entries(A.bt).every(([k,v])=>yazi(k)&&T.test(v)))&&(A.tp==null||say(A.tp)&&A.tp>=0)&&(A.oto==null||A.oto===0||A.oto===1)&&(A.kt==null||typeof A.kt==='object'&&Object.entries(A.kt).every(([k,v])=>yazi(k)&&(v===0||v===1))))&&(d.no==null||Array.isArray(d.no)&&d.no.every(yazi));if(!ok)throw Error('Yedeğin içeriği okunamadı.');return d}
/* Bu cihazdaki yedek anahtarı: dışa aktarılamaz biçimde tutulur, sonraki yedekler tek dokunuşla alınır */
const db=(m,f)=>new Promise((r,x)=>{const o=indexedDB.open('defter1-anahtar',1);o.onupgradeneeded=()=>o.result.createObjectStore('a');o.onerror=()=>x(o.error);o.onsuccess=()=>{const t=o.result.transaction('a',m),q=f(t.objectStore('a'));t.oncomplete=()=>{r(q.result);o.result.close()};t.onerror=()=>x(t.error)}});
const kayitli=()=>db('readonly',s=>s.get('k')).catch(()=>null),sakla=a=>db('readwrite',s=>s.put(a,'k')).catch(()=>{}),unut=()=>db('readwrite',s=>s.delete('k')).catch(()=>{});
/* iPhone'da paylaşım penceresi (Dosyalara Kaydet), bilgisayarda indirme. true: kullanıcı işlemi tamamladı */
async function ver(ad,t,tip='application/json'){const f=new File([t],ad,{type:tip});if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[f]});return true}catch(e){if(e.name==='AbortError')return false;if(e.name!=='NotAllowedError')throw e;return null}}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=ad;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);return true}

/* Kilit: {s:tuz,h:özet,w:Face ID kimliği,f:yanlış sayısı,t:bekleme sonu,g:sorulmadan geçen dakika,o:son kullanım} */
const KN='defter1-kilit';let kl=null;try{kl=JSON.parse(localStorage.getItem(KN))}catch{}
const kyaz=()=>{try{kl?localStorage.setItem(KN,JSON.stringify(kl)):localStorage.removeItem(KN)}catch{}};
const ozet=async(p,s)=>b64(await tur(p,s,300000,false,256));
const kur=async p=>{const s=rnd(16);kl={s:b64(s),h:await ozet(p,s),f:0,t:0};kyaz()},dogru=async p=>kl&&await ozet(p,un(kl.s))===kl.h,kaldir=()=>{kl=null;kyaz()};
const yuzVar=async()=>{try{return!!await window.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable()}catch{return false}};
const yuzKur=async()=>{const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Gider defteri'},user:{id:rnd(16),name:'Gider defteri',displayName:'Gider defteri'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});kl.w=b64(c.rawId);kyaz()};
const yuz=async signal=>{const c=await navigator.credentials.get({signal,publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id:un(kl.w),transports:['internal']}],userVerification:'required',timeout:60000}});return!!(new Uint8Array(c.response.authenticatorData)[32]&4)};

/* Tuş takımı. mod: 'ac' kilidi açar, 'kur' yeni şifre belirler */
const YUZ='M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2M9 9v1.500M15 9v1.500M12 9v3.500h-1M9 15.500c1.800 1.300 4.200 1.300 6 0',SIL='M9 6h11v12H9l-6-6zM12.500 9.500l5 5M17.500 9.500l-5 5';
let d=null,acik=true,gizliT=0;const SILY=/^\s*s[iıİI]l\s*$/i;
function pencere(mod,bitti){let p='',ilk=null,is=false,yi=null;d?.remove();d=document.createElement('dialog');d.id='kl';const kapali=mod==='ac';
  d.innerHTML=`<div class="kk"><img src="simge/180.png" width="64" height="64" alt=""><h2 id="klT" role="status"></h2><div class="nk" aria-hidden="true">${'<i></i>'.repeat(6)}</div><div class="tk">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}${kapali&&kl.w?`<button data-y aria-label="Face ID ile aç"><svg class="i" viewBox="0 0 24 24"><path d="${YUZ}"/></svg></button>`:'<span></span>'}<button data-n="0">0</button><button data-s aria-label="Son rakamı sil"><svg class="i" viewBox="0 0 24 24"><path d="${SIL}"/></svg></button></div><button class="kv0" data-u>${kapali?'Şifremi unuttum':'Vazgeç'}</button></div>`;
  const t=s=>d.querySelector('h2').textContent=s,ciz=()=>d.querySelectorAll('.nk i').forEach((x,i)=>x.className=i<p.length?'on':''),bekle=()=>Math.ceil(((kl?.t||0)-Date.now())/1000);
  const bas=()=>t(kapali?bekle()>0?`${bekle()} saniye sonra deneyin`:'Şifrenizi girin':'6 rakamlı bir şifre belirleyin');
  const kapat=()=>{d.close();const x=d;d=null;x.remove()},ac=()=>{if(acik)return;yi?.abort();acik=true;kl.f=0;kl.t=0;kyaz();document.documentElement.classList.remove('kilit');kapat();bitti?.();document.dispatchEvent(new Event('kilitacildi'))};
  const sars=()=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)d.querySelector('.nk').animate({transform:[0,-10,9,-6,4,0].map(x=>`translateX(${x}px)`)},{duration:380});p='';ciz()};
  const tus=async n=>{if(is||p.length>5)return;if(kapali&&bekle()>0){bas();return}yi?.abort();p+=n;ciz();if(p.length<6)return;is=true;
    try{if(kapali){if(await dogru(p))return ac();kl.f=(kl.f||0)+1;if(kl.f>=5)kl.t=Date.now()+Math.min(900,30*2**(kl.f-5))*1000;kyaz();sars();t(bekle()>0?`${bekle()} saniye sonra deneyin`:'Yanlış şifre')}
      else if(ilk==null){ilk=p;setTimeout(()=>{p='';ciz()},140);t('Aynı şifreyi yeniden girin')}
      else if(ilk!==p){ilk=null;sars();t('İkisi aynı değil, baştan belirleyin')}
      else{await kur(p);kapat();bitti?.()}}finally{is=false}};
  /* Face ID kendiliğinden sorulur; tarayıcı dokunuş isterse ekranın herhangi bir yerine dokunmak yeter */
  const yz=async oto=>{if(yi||is)return;const c=yi=new AbortController,t0=performance.now();try{if(await yuz(c.signal))ac();else t('Şifrenizi girin')}catch(e){if(d===x&&!c.signal.aborted){if(oto&&performance.now()-t0<400){if(oto<2)setTimeout(()=>d===x&&!p&&yz(2),500);else t('Face ID için ekrana dokunun')}else t('Şifrenizi girin')}}finally{if(yi===c)yi=null}};
  const oto=()=>setTimeout(()=>{if(d===x&&!acik&&!document.hidden&&!p)yz(1)},300);
  /* Defteri silmek için sözcük yazılır: art arda iki dokunuş ya da çocuk eli kayıtları yok edemez. is=true tuşları ve Face ID'yi durdurur */
  const silSor=()=>{yi?.abort();is=true;d.querySelector('.kk').innerHTML=`<img src="simge/180.png" width="64" height="64" alt=""><h2>Defteri bu cihazdan sil</h2><p class="sub" style="text-align:center;margin:0">Şifre geri getirilemez. Bütün kayıtlar ve Kasa bu cihazdan silinir; geri dönmek için yedek dosyanız ve yedek şifreniz gerekir.</p><input class="f" id="klS" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="Silmek için SİL yazın" aria-label="Silmek için SİL yazın"><button class="del" data-kes disabled style="width:100%">Defteri sil</button><button class="kv0" data-geri>Vazgeç</button>`;
    d.querySelector('#klS').oninput=e=>{d.querySelector('[data-kes]').disabled=!SILY.test(e.target.value)}};
  d.onclick=e=>{const b=e.target.closest('button');if(!b){if(kapali&&kl.w)yz();return}if(b.dataset.n!=null)tus(b.dataset.n);else if('s'in b.dataset){if(!is){p=p.slice(0,-1);ciz()}}else if('y'in b.dataset)yz();
    else if('geri'in b.dataset)pencere(mod,bitti);else if(!kapali)kapat();else if('u'in b.dataset)silSor();
    else if('kes'in b.dataset&&SILY.test(d.querySelector('#klS').value)){for(const k of Object.keys(localStorage))if(k.startsWith('defter1'))localStorage.removeItem(k);unut().then(()=>location.reload())}};
  d.onkeydown=e=>{if(/^\d$/.test(e.key))tus(e.key);else if(e.key==='Backspace'&&!is){p=p.slice(0,-1);ciz()}};
  d.addEventListener('cancel',e=>{e.preventDefault();if(!kapali)kapat()});const x=d;d.addEventListener('close',()=>{if(x===d&&kapali&&!acik)x.showModal()});
  document.body.append(d);bas();d.showModal();if(kapali&&kl.w){oto();let g=0;const gor=()=>{if(d!==x)return document.removeEventListener('visibilitychange',gor);if(document.hidden)g=Date.now();else if(!g||Date.now()-g>800)oto()};document.addEventListener('visibilitychange',gor)}}
const kilitle=()=>{acik=false;document.documentElement.classList.add('kilit');pencere('ac')};
/* Arka plana geçince ekran örtülür; seçilen süreden uzun kalınca şifre istenir. Süre bir dakikadan uzunsa uygulama yeniden başlasa da geçerlidir */
document.addEventListener('visibilitychange',()=>{if(!kl||!acik)return;if(document.hidden){gizliT=Date.now();kl.o=gizliT;kyaz();document.documentElement.classList.add('ort')}else{document.documentElement.classList.remove('ort');if(Date.now()-gizliT>(kl.g||1)*6e4)kilitle()}});
const taze=()=>{const f=Date.now()-(kl?.o||0);return kl?.g>1&&f>=0&&f<kl.g*6e4};if(kl&&!taze())document.documentElement.classList.add('kilit');
return{ic:{tur,b64,un,rnd,TUR},anahtar,sifrele,oku,coz,kayitli,sakla,unut,ver,denet,kayitOk,kaldir,yuzVar,yuzKur,yuzSil:()=>{delete kl.w;kyaz()},kilitVar:()=>!!kl,yuzAcik:()=>!!kl?.w,sure:n=>{if(n&&kl){kl.g=n;kl.o=Date.now();kyaz()}return kl?.g||1},baslat:()=>{if(!kl)return;taze()?document.documentElement.classList.remove('kilit'):kilitle()},kurPencere:f=>pencere('kur',f)}})();
