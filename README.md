# AutoHub – Araç Tanıtım ve Karşılaştırma Platformu

- Canlı site: https://emrekaraosmanoglu.github.io/autohub/
- GitHub deposu: https://github.com/emrekaraosmanoglu/autohub

Hazırlayan: Mustafa Emre Karaosmanoğlu

## Amaç
Araçların teknik özelliklerini görmek ve iki aracı yan yana karşılaştırmak için hazırlanmış çok sayfalı, duyarlı bir statik web sitesidir. Yalnızca HTML, CSS ve JavaScript kullanıldı; çerçeve ve kütüphane yoktur.

Akış: ana sayfada her markadan tek logo gösterilir. Markaya tıklayınca modeller, modele tıklayınca yakıt ve motor seçenekleri açılır. Seçilen iki araç sayfanın altındaki karşılaştırma şeridinde toplanır ve karşılaştırma sayfasında yan yana gösterilir. Araçlar favorilere eklenebilir.

## Sayfalar
- `index.html`: marka listesi (her markadan tek logo), marka arama ve yakıt filtresi
- `modeller.html?brand=`: seçilen markanın modelleri, model/yakıt filtresi, arama ve fiyat/güce göre sıralama
- `arac.html?id=`: model sayfası, yakıt ve motor seçimi, favori ve karşılaştırma düğmeleri
- `karsilastir.html`: iki araç yan yana, avantajlı değerler ✓ ile işaretli
- `favoriler.html`: favori araçlar
- `iletisim.html`: doğrulamalı iletişim formu

## Gereksinimler hangi dosyada
| Gereksinim | Dosya ve satır |
|---|---|
| 6 sayfa ve ortak menü | `index.html`, `modeller.html`, `arac.html`, `karsilastir.html`, `favoriler.html`, `iletisim.html`; menü her sayfada aynı, `index.html` 15. satır |
| Anlamlı etiketler | `index.html`: header 12, nav 15, main 20, section 21, footer 25. satır; `iletisim.html`: article 21. satır; `<article>` kartları: `js/app.js`, 117. satır |
| Meta viewport | tüm `.html` dosyalarında, `index.html` 5. satır |
| Doğrulama nitelikli form | `iletisim.html`: `required` ve `minlength` 23. satır, `type="email"` 24. satır |
| Görsellerde alt metin | `js/app.js`, 105. satır (`thumb()`) |
| Tek harici stil dosyası | `css/style.css`; bağlantı `index.html`, 9. satır |
| Flexbox ve CSS Grid | Flexbox: `css/style.css`, 7. satır; Grid: 28. satır |
| İki kırılma noktalı medya sorgusu | `css/style.css`, 57. satır (tablet) ve 58. satır (telefon) |
| Mobilde açılıp kapanan menü | CSS: `css/style.css`, 60 ve 62. satır; JS: `js/app.js`, 366. satır |
| CSS değişkenleri (:root) | `css/style.css`, 1. satır |
| transition, :hover, :focus | `css/style.css`: transition 11. satır, :hover 14. satır, :focus 26. satır (input, select, textarea), :focus-visible 18. satır |
| Harici .js dosyası, satır içi olay yok | `js/app.js`; bağlantı `index.html`, 26. satır; HTML'de `onclick` vb. kullanılmadı |
| addEventListener ile en az 3 olay | click 57. satır, input 196. satır, change 197. satır, submit 346. satır (`js/app.js`) |
| createElement ile dinamik öğeler | `js/app.js`, 3. satır (`h()` yardımcısı); kullanım: `groupCard()`, `brandCard()`, `card()` |
| Arama ve filtreleme | `js/app.js`: marka listesi 189. satır, model listesi 216. satır |
| classList ile görünüm değiştirme | `js/app.js`: menü 366. satır, form hatası 352. satır, karşılaştırma şeridi 80. satır |
| fetch ve async/await | `js/app.js`, 25. satır (`load()`); veri: `data.json` |
| Yükleniyor ve hata durumu | `js/app.js`: yükleniyor 23. satır, hata 33. satır |
| localStorage | `js/app.js`: yardımcı 9. satır; favoriler ve karşılaştırma 62. satır; tema 374. satır; form taslağı 338. satır |
| Form doğrulama | `js/app.js`, `initContact()` 331. satır; preventDefault 347. satır; alan yanı hata mesajı 351. satır; başarı mesajı 356. satır |
| textContent kullanımı, innerHTML yok | `js/app.js`, 5. satır (`h()`); dosyada `innerHTML` geçmez |
| API anahtarı | Kullanılmadı; veri yerel `data.json` dosyasından okunur |
| Klasör yapısı | `css/`, `js/`, `img/logos/`; kök dizinde HTML dosyaları ve `data.json` |

## Kullanılan API ve veri kaynağı
Harici bir API kullanılmadı, bu yüzden API anahtarı da yoktur. Araç verisi projedeki `data.json` dosyasından `fetch` ile okunur (`js/app.js`, `load()` fonksiyonu). Veri yüklenirken ekranda "yükleniyor", yüklenemezse hata mesajı gösterilir.

## Yerelde çalıştırma
Siteyi yerelde çalıştırmak için klasörü VS Code'da açıp **Live Server** eklentisiyle `index.html` dosyasını başlatın. `fetch` ile `data.json` okunduğu için dosyayı çift tıklayarak açmak veriyi yüklemeyebilir. Canlı sürüm GitHub Pages üzerinde sorunsuz çalışır.

## Veri
- Araç verileri örnek amaçlıdır ve `data.json` dosyasındadır. Projede popüler modeller seçilmiştir; yeni araç eklemek için `data.json` dosyasına bir satır eklemek ve marka logosunu `img/logos/<marka>.png` olarak koymak yeterlidir.
- Motor gücü, motor hacmi, tüketim ve fiyat değerleri gerçeğe yakın örnek verilerdir, kesin değildir. Katalog sitelerinden (ör. auto-data.net) ve yapay zekâ yardımıyla derlenmiştir; Golf 7 ve Passat B8 değerleri Volkswagen kaynaklarıyla da karşılaştırılmıştır.
- Yakıt tüketimi değerleri (şehir içi, şehir dışı, karma) katalog sitelerinden alındı (NEDC, manuel vites). Başında `~` olan değerler yaklaşıktır.

## Logolar
Marka logolarını kendim buldum ve siteye ekledim. Logolar [PNGWing](https://www.pngwing.com) ve [Wikipedia](https://www.wikipedia.org) üzerinden alınmıştır. Logolar ilgili markaların tescilli işaretleridir ve yalnızca bu öğrenci projesinde tanıtım amacıyla kullanılmıştır. Logoların arka planını temizleme ve aynı boyuta getirme işinde yapay zekâdan yardım aldım.

## Yapay zekâ beyanı
Proje fikri bana aittir. Araç tanıtım ve karşılaştırma sitesi konusunu, sitenin genel yapısını (marka, model ve motor akışı; iki aracı karşılaştırma; favoriler) ve görünümle ilgili kararları ben verdim.

Geliştirme sürecinde yapay zekâ aracı Claude'dan (Anthropic) yardım aldım. Yapay zekâ işleri hızlandırmak için kullanıldı: HTML, CSS ve JavaScript kodunun taslaklarının yazılması ve düzeltilmesi, motor verilerinin araştırılıp derlenmesi ve logoların düzenlenmesi. Kodun önemli bir bölümünü Claude ile birlikte yazdık. İstediğim değişiklikleri ve karşılaştığım hataları ona ileterek düzelttirdim. Siteyi tarayıcıda ve telefon görünümünde test ettim, GitHub'a yükleyip yayına aldım.

Sitedeki araç verileri gerçeğe yakın örnek verilerdir ve kesin değildir (bkz. Veri bölümü).

## Ekran görüntüleri
Tüm görüntüler canlı siteden alınmıştır: https://emrekaraosmanoglu.github.io/autohub/

### Masaüstü

**Ana sayfa (marka listesi, koyu mod)**

<img src="screenshots/ana-sayfa-masaustu.png" alt="Ana sayfa (marka listesi, koyu mod), masaüstü" width="700">

**Ana sayfa (açık mod)**

<img src="screenshots/ana-sayfa-masaustu-acik.png" alt="Ana sayfa (açık mod), masaüstü" width="700">

**Marka sayfası (modeller)**

<img src="screenshots/marka-modeller-masaustu.png" alt="Marka sayfası (modeller), masaüstü" width="700">

**Model sayfası (motor seçimi)**

<img src="screenshots/model-detay-masaustu.png" alt="Model sayfası (motor seçimi), masaüstü" width="700">

**Karşılaştırma**

<img src="screenshots/karsilastirma-masaustu.png" alt="Karşılaştırma, masaüstü" width="700">

**Favoriler**

<img src="screenshots/favoriler-masaustu.png" alt="Favoriler, masaüstü" width="700">

**İletişim formu**

<img src="screenshots/iletisim-masaustu.png" alt="İletişim formu, masaüstü" width="700">

### Telefon

**Ana sayfa (marka listesi, koyu mod)**

<img src="screenshots/ana-sayfa-telefon.png" alt="Ana sayfa (marka listesi, koyu mod), telefon" width="240">

**Ana sayfa (açık mod)**

<img src="screenshots/ana-sayfa-telefon-acik.png" alt="Ana sayfa (açık mod), telefon" width="240">

**Marka sayfası (modeller)**

<img src="screenshots/marka-modeller-telefon.png" alt="Marka sayfası (modeller), telefon" width="240">

**Model sayfası (motor seçimi)**

<img src="screenshots/model-detay-telefon.png" alt="Model sayfası (motor seçimi), telefon" width="240">

**Karşılaştırma**

<img src="screenshots/karsilastirma-telefon.png" alt="Karşılaştırma, telefon" width="240">

**Favoriler**

<img src="screenshots/favoriler-telefon.png" alt="Favoriler, telefon" width="240">

**İletişim formu**

<img src="screenshots/iletisim-telefon.png" alt="İletişim formu, telefon" width="240">

## Kaynaklar
- Araç teknik verileri: [auto-data.net](https://www.auto-data.net) ve benzeri katalog siteleri (yapay zekâ yardımıyla derlenmiştir, örnek veridir).
- Marka logoları: [PNGWing](https://www.pngwing.com) ve [Wikipedia](https://www.wikipedia.org).
- Yazı tipi: [Barlow Semi Condensed](https://fonts.google.com/specimen/Barlow+Semi+Condensed), Google Fonts.
- Hazır şablon ya da eğitim videosu kullanılmadı. Kodun taslakları Claude (Anthropic) ile birlikte yazıldı, ayrıntısı "Yapay zekâ beyanı" bölümündedir.
