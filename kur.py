# Dolar/TL, gram altın/TL (ons fiyatından) ve BTC/USD değerlerini piyasa.js dosyasına yazar.
# Kaynak: npm @fawazahmed0/currency-api. Kullanım: python3 -I kur.py paket1.tgz paket2.tgz piyasa.js
import json, sys, tarfile

def oku(p):
    t = tarfile.open(p); n = t.getnames()
    g = lambda c: json.load(t.extractfile(next(x for x in n if x.endswith(f'/currencies/{c}.json') or x.endswith(f'/currencies/{c}.min.json'))))
    u, x, b = g('usd'), g('xau'), g('btc')
    v = [round(u['usd']['try'], 4), round(x['xau']['try'] / 31.1034768, 2), round(b['btc']['usd'], 0)]
    assert u['date'] == x['date'] == b['date'] and all(k > 0 for k in v)
    return u['date'], v

(once, o), (gun, v) = sorted(oku(p) for p in sys.argv[1:3])
assert gun > once and all(abs(a / b - 1) < .35 for a, b in zip(v, o)), 'şüpheli değişim'
with open(sys.argv[3], 'w') as f:
    f.write('/* Kaynak: npm @fawazahmed0/currency-api, günlük */\nconst PIYASA=' + json.dumps({'gun': gun, 'v': v, 'once': once, 'o': o}) + ';\n')
print(gun, v)
