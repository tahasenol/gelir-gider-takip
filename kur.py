# Döviz, maden, kripto ve hisse değerlerini piyasa.js dosyasına yazar.
# Kaynaklar: npm @fawazahmed0/currency-api (döviz, maden, kripto), Yahoo Finance (hisse, endeks), TCMB sayfasındaki TÜİK tablosu (TÜFE).
# Kullanım: python3 -I kur.py paket1.tgz paket2.tgz piyasa.js
import html, json, re, sys, tarfile, time, urllib.parse, urllib.request
from datetime import datetime, timezone

ONS = 31.1034768
ABD = {k: k for k in 'ANT AAPL MSFT NVDA GOOGL AMZN META TSLA'.split()} | {'SPX': '^GSPC', 'IXIC': '^IXIC'}
BIST = {k: k + '.IS' for k in 'XU100 THYAO ASELS BIMAS TUPRS KCHOL GARAN AKBNK ISCTR EREGL SISE FROTO TCELL'.split()}

def oku(p):
    t = tarfile.open(p); n = t.getnames()
    j = json.load(t.extractfile(next(x for x in n if x.endswith('/currencies/usd.json') or x.endswith('/currencies/usd.min.json'))))
    u = j['usd']; k = u['try']
    d = {'usd': k, 'eur': k / u['eur'], 'gbp': k / u['gbp'], 'chf': k / u['chf'], 'eurusd': 1 / u['eur'],
         'gau': k / u['xau'] / ONS, 'xau': 1 / u['xau'], 'gag': k / u['xag'] / ONS, 'xag': 1 / u['xag'],
         **{c: 1 / u[c] for c in ('btc', 'eth', 'sol', 'bnb', 'xrp')}}
    assert all(x > 0 for x in d.values())
    return j['date'], {a: float(f'{x:.7g}') for a, x in d.items()}

def hisse(s):
    for h in ('query1', 'query2'):
        try:
            q = urllib.request.Request(f'https://{h}.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(s)}?range=5d&interval=1d', headers={'User-Agent': 'Mozilla/5.0'})
            r = json.load(urllib.request.urlopen(q, timeout=10))['chart']['result'][0]
            m = r['meta']; c = [x for x in r['indicators']['quote'][0]['close'] if x]
            v, o = m['regularMarketPrice'], c[-2]
            assert v > 0 and abs(v / o - 1) < .5
            return [float(f'{v:.7g}'), float(f'{o:.7g}'), datetime.fromtimestamp(m['regularMarketTime'], timezone.utc).strftime('%Y-%m-%d')]
        except Exception as e:
            hata = e
    print('alınamadı', s, repr(hata)[:120])

def tufe():
    # TCMB'nin yayımladığı TÜİK tablosu: ay, yıllık %, aylık %
    a = 'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Enflasyon+Verileri/Tuketici+Fiyatlari'
    s = urllib.request.urlopen(urllib.request.Request(a, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20).read().decode('utf8', 'replace')
    s = html.unescape(re.sub(r'<[^>]+>', ' ', s)); n = lambda x: float(x.replace(',', '.'))
    m = {f'{y}-{a}': n(k) for a, y, _, k in re.findall(r'\b(\d\d)-(20\d\d)\s+(-?\d+[.,]\d+)\s+(-?\d+[.,]\d+)', s)}
    assert len(m) > 24 and all(-5 < x < 25 for x in m.values()), f'tablo okunamadı ({len(m)} satır)'
    return {k: v for k, v in m.items() if k >= '2015-01'}

(once, o), (gun, v) = sorted((oku(p) for p in sys.argv[1:3]), key=lambda x: x[0])
assert gun > once and all(abs(v[k] / o[k] - 1) < .35 for k in ('usd', 'eur', 'gau', 'btc')), 'şüpheli değişim'
try:
    s = open(sys.argv[3], encoding='utf8').read(); j0 = json.loads(s[s.index('{'):s.rindex('}') + 1]); eski = j0.get('d', {})
except Exception:
    eski, j0 = {}, {}
try:
    tf = dict(sorted({**j0.get('tufe', {}), **tufe()}.items()))
except Exception as e:
    print('TÜFE alınamadı', repr(e)[:200]); tf = j0.get('tufe', {})
d = {k: [v[k], o[k]] for k in v}
for a, s in (ABD | BIST).items():
    x = hisse(s) or eski.get(a)   # alınamayan hissede son bilinen değer, kendi tarihiyle kalır
    if x: d[a] = x
    time.sleep(.3)
# her ayın son bilinen döviz kuru: uygulama aylarca açılmazsa dövizli aboneliğin geçmiş ayları kendi kuruyla yazılır
ay = {**j0.get('ay', {}), gun[:7]: [v[k] for k in ('usd', 'eur', 'gbp')]}
L = ('usd', 'gau', 'btc')         # v ve o: önbellekteki eski sayfa sürümü için
with open(sys.argv[3], 'w', encoding='utf8') as f:
    f.write('/* Kaynak: npm @fawazahmed0/currency-api ve Yahoo Finance */\nconst PIYASA=' + json.dumps({'gun': gun, 'v': [v[k] for k in L], 'once': once, 'o': [o[k] for k in L], 'd': d, 'tufe': tf, 'ay': ay}) + ';\n')
print(gun, d, list(tf.items())[-3:])
