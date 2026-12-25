/* Kasa: yatırımlar cihazda şifreli durur (AES-GCM). Veriyi rastgele bir anahtar şifreler; o anahtar da parolayla (PBKDF2)
   ve istenirse Face ID geçiş anahtarının PRF çıktısıyla ayrı ayrı sarılır. Açık hali yalnızca bellektedir, hiçbir şey ağa gitmez.
   Biçim: {v:1,p:{n,s,i,c},y?:{id,s,i,c},i,c} */
const Kasa=(()=>{
const S=crypto.subtle,{tur,b64,un,rnd,TUR}=Yedek.ic,KN='defter1-kasa';
let ham=null,raw=null,veri=null,sira=Promise.resolve();try{ham=JSON.parse(localStorage.getItem(KN))}catch{}
const anahtar=r=>S.importKey('raw',r,'AES-GCM',false,['encrypt','decrypt']),kapa=async(k,b)=>{const i=rnd(12);return{i:b64(i),c:b64(await S.encrypt({name:'AES-GCM',iv:i},k,b))}},ac0=async(k,o)=>new Uint8Array(await S.decrypt({name:'AES-GCM',iv:un(o.i)},k,un(o.c)));
const diske=h=>{localStorage.setItem(KN,JSON.stringify(h));ham=h};
const sar=async p=>{const s=rnd(16);return{n:TUR,s:b64(s),...await kapa(await tur(p,s,TUR,true),raw)}};
/* Yazmalar sıraya girer; şifreleme sürerken gelen değişiklik kaybolmaz */
const yaz=()=>{if(!veri)return sira;const r=raw,j=new TextEncoder().encode(JSON.stringify(veri));return sira=sira.catch(()=>{}).then(async()=>{const o=await kapa(await anahtar(r),j);if(ham)diske({...ham,...o})})};
const coz=async r=>{const j=JSON.parse(new TextDecoder().decode(await ac0(await anahtar(r),ham)));if(!Array.isArray(j?.l)||!Array.isArray(j?.g))throw Error('Kasa okunamadı.');raw=r;veri=j;return j};
const kur=async(p,v)=>{raw=rnd(32);const h={v:1,p:await sar(p),...await kapa(await anahtar(raw),new TextEncoder().encode(JSON.stringify(v)))};diske(h);veri=v};
const ac=async p=>{let r;try{r=await ac0(await tur(p,un(ham.p.s),ham.p.n,true),ham.p)}catch{throw Error('Parola yanlış.')}return coz(r)};
const dene=async p=>{try{await ac0(await tur(p,un(ham.p.s),ham.p.n,true),ham.p);return true}catch{return false}};
const prf=async(id,s)=>{const c=await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id,transports:['internal']}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:s}}}}}),o=c.getClientExtensionResults().prf?.results?.first;if(!o)throw Error('prf');return anahtar(new Uint8Array(o))};
const yuzKur=async()=>{const s=rnd(32),c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Gider defteri'},user:{id:rnd(16),name:'Gider defteri kasası',displayName:'Gider defteri kasası'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000,extensions:{prf:{eval:{first:s}}}}}),x=c.getClientExtensionResults().prf,id=new Uint8Array(c.rawId);
  if(!x?.enabled&&!x?.results)throw Error('prf');const k=x.results?.first?await anahtar(new Uint8Array(x.results.first)):await prf(id,s);if(!raw)throw Error('kilitli');await sira;diske({...ham,y:{id:b64(id),s:b64(s),...await kapa(k,raw)}})};
const yuzAc=async()=>coz(await ac0(await prf(un(ham.y.id),un(ham.y.s)),ham.y));
const met=x=>typeof x==='string'&&x.length>0&&/^[A-Za-z0-9+/=]+$/.test(x),sarili=o=>o&&met(o.i)&&met(o.c)&&met(o.s);
const gecerli=h=>h?.v===1&&met(h.i)&&met(h.c)&&sarili(h.p)&&h.p.n>=1e5&&h.p.n<=5e6&&(h.y==null||sarili(h.y)&&met(h.y.id));
return{kur,ac,dene,yaz,yuzKur,yuzAc,gecerli,var:()=>!!ham,acik:()=>!!veri,veri:()=>veri,yuzVar:()=>!!ham?.y,yuzSil:async()=>{await sira;const{y,...h}=ham;diske(h)},sifre:async p=>{const w=await sar(p);await sira;diske({...ham,p:w})},
  kilitle:()=>{raw=veri=null},ham:()=>ham,
  /* Kasa başka sekmede değişince diskteki hali yeniden okunur, bu sekmedeki açık hal bırakılır */
  tazele:()=>{raw=veri=null;try{ham=JSON.parse(localStorage.getItem(KN))}catch{ham=null}},koy:h=>{raw=veri=null;diske(h)},sil:()=>{raw=veri=ham=null;localStorage.removeItem(KN)}}})();
