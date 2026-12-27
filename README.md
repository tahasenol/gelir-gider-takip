# Gider defteri

Telefonda çalışan sade bir gider defteri. Kayıtlar yalnızca cihazın kendi tarayıcısında durur; hiçbir sunucuya gönderilmez ve bu depoda yer almaz. Yatırımların tutulduğu Kasa ayrı bir parolayla cihazda şifrelenir. Ekstre görüntüleri de cihazın içinde okunur.

**[Uygulamayı aç](https://tahasenol.github.io/gelir-gider-takip/)**

<p align="center"><img src="tanitim/gorsel/1.jpg" width="24%" alt="Ay sayfası: gün gün harcama"> <img src="tanitim/gorsel/2.jpg" width="24%" alt="Takvim ve bir günün harcamaları"> <img src="tanitim/gorsel/3.jpg" width="24%" alt="Ekstre ekran görüntüsünden okunan harcamalar"> <img src="tanitim/gorsel/4.jpg" width="24%" alt="Kategorilere göre dağılım"> <img src="tanitim/gorsel/5.jpg" width="24%" alt="Alabilir miyim? ekranı"> <img src="tanitim/gorsel/6.jpg" width="24%" alt="Abonelikler ve zamları"> <img src="tanitim/gorsel/7.jpg" width="24%" alt="Kasa: şifreli yatırımlar"> <img src="tanitim/gorsel/8.jpg" width="24%" alt="Dört renk teması"></p>

## Neler yapar

| Sayfa | İçinde ne var |
| --- | --- |
| **Ay** | Gün gün harcama, logolu takvim, 0-100 denge puanı, tutarları gizleme, maaşa kadar günlük harcanabilir tutar, döviz, altın ve borsa şeridi |
| **Analiz** | Kategorilerin payı ve önceki döneme göre farkı, en çok harcanan yerler, son 12 ayın seyri, enflasyondan arındırılmış yıl özeti |
| **Sabit** | Kira, fatura, abonelik ve taksitler; sıradaki ödeme, kalan taksit borcu, taksidi erken kapatma |
| **Araçlar** | Kasa, nakit akışı, “Alabilir miyim?”, abonelik zamları, yıllık giderler, kart ekstreleri, kategori sınırları |

- **Ekstre okuma:** banka uygulamasının ekran görüntüsü telefonda okunur, harcamalar kategorilere ayrılır.
- **Banka mesajı:** Ziraat'in kart harcaması mesajı yapıştırılınca ya da iPhone Kestirmeler ile biriktirilince deftere geçer; ekstre gelince kesinleşir, ikilenmez.
- **İade:** elle ya da ekstreden girilen iade, o ayın harcamasından düşülür.
- **Güvenlik:** şifreli yedek, giriş kilidi, isteğe bağlı Face ID, Excel'e aktarma.
- **Görünüm:** Mürekkep, Dolar, Altın ve Lira temaları; açık, koyu ya da saate göre.

İlk açılışta kısa bir tur bölümleri gezdirir. Sonradan Araçlar → Tanıtım turu ile yeniden açılır.

## Kurma

Bağlantıya telefondan ilk kez dokunana uygulama, telefonuna ve tarayıcısına uyan adımları çizimle gösterir (`kurulum.js`). Aynı pencere Araçlar → Ana ekrana ekle ile yeniden açılır.

- **iPhone:** sayfayı Safari'de açın, Paylaş → Ana Ekrana Ekle.
- **Android:** sayfayı Chrome'da açın, menü → Ana ekrana ekle.

## Geliştirme

Kurulu uygulama dosyaları önbellekten açar. Yayın sırasında `surum.mjs`, `sw.js` içindeki sürüme (`N`) dosyaların özetini ekler; kod değişince yenilik telefonlara kendiliğinden ulaşır.

Kurlar her gün `kur.py` ile yenilenir (kaynaklar: npm `@fawazahmed0/currency-api`, hisseler için Yahoo Finance, TÜFE için TCMB).

**Sınamalar:** `test/sinama.mjs` uygulamayı gerçek tarayıcıda, uydurma kayıtlarla dener. Her kod değişikliğinde GitHub'da kendiliğinden çalışır; biri kalırsa sayfa yayımlanmaz.

**Güvenlik kuralı:** yayın sırasında `csp.mjs`, sayfanın güvenlik kuralına (CSP) satır içi betiklerin özetini yazar; başka satır içi kod çalışmaz.

**Tanıtım görselleri:** `node tanitim/gorsel.mjs`, uygulamanın gerçek ekranlarını uydurma kayıtlarla çekip `tanitim/gorsel/` klasörüne ve bağlantı önizlemesi olan `simge/paylas.jpg` dosyasına yazar. Turun adımları `tur.js` içindedir.

## Lisans ve kaynaklar

Simple Icons (CC0), Arcticons (CC BY-SA 4.0, uyarlandı), Tesseract.js (Apache-2.0), Inter Tight, IBM Plex Mono ve Newsreader (OFL-1.1). Marka adları ve logoları sahiplerine aittir. Tesseract lisansı `lisanslar/` klasöründedir.

Gider defteri'nin kendisi açık kaynak değildir, tüm hakları saklıdır ([LICENSE](LICENSE)). Arcticons'tan uyarlanan simgeler CC BY-SA 4.0 ile kalır.

---

**In English:** Gider defteri is a free, installable expense tracker in Turkish. It reads bank statement screenshots on the device, and records never leave it. The investment section and backups are encrypted.
