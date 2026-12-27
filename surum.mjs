// Yayın adımı: sw.js içindeki önbellek adına yayımlanan dosyaların özetini ekler. Dosya değişmişse ad da değişir, kurulu uygulamalar yeniliği alır.
// Kullanım: node surum.mjs <klasör>. csp.mjs'den sonra çalışır. Kurlar (piyasa.js) özete girmez: onlar zaten önce ağdan okunur, her gün yeni sürüm sayılmasın.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
const kok = process.argv[2], yol = path.join(kok, 'sw.js'), s = readFileSync(yol, 'utf8');
const l = s.match(/ILK=\[([^\]]+)\]/)?.[1].match(/'[^']+'/g)?.map(x => x.slice(1, -1)), ad = /const N='(defter-\d+)'/;
if (!l?.includes('./') || !ad.test(s)) throw Error('sw.js içinde sürüm adı ya da dosya listesi bulunamadı');
const h = createHash('sha256').update(s);
for (const f of l) if (f !== 'piyasa.js') h.update('\0' + f + '\0').update(readFileSync(path.join(kok, f === './' ? 'index.html' : f)));
const N = h.digest('hex').slice(0, 10); writeFileSync(yol, s.replace(ad, `const N='$1-${N}'`)); console.log('sürüm', N);
