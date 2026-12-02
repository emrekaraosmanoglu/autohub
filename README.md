# AutoHub – Araç Tanıtım ve Karşılaştırma Platformu

- Canlı site: (yayın adresini buraya yaz)
- GitHub deposu: (depo bağlantısını buraya yaz)

Hazırlayan: Mustafa Emre Karaosmanoğlu

## Amaç
Araçları listeleyip detaylarını gösteren, marka/model/yakıt filtresi, iki araç karşılaştırma ve favorilere ekleme sunan çok sayfalı statik site. Yalnızca HTML, CSS ve JavaScript kullanıldı.

## Sayfalar
- `index.html`: marka listesi (her markadan tek logo), marka arama ve yakıt filtresi
- `modeller.html?brand=`: seçilen markanın modelleri, model/yakıt filtresi, arama ve fiyat/güce göre sıralama
- `arac.html?id=`: model sayfası, yakıt ve motor seçimi, favori ve karşılaştırma
- `karsilastir.html`: iki araç yan yana, avantajlı değerler ✓ ile işaretli
- `favoriler.html`: favori araçlar
- `iletisim.html`: doğrulamalı iletişim formu

## Gereksinimler hangi dosyada
| Gereksinim | Dosya |
|---|---|
| 6 sayfa, ortak menü, anlamsal etiketler, meta viewport, alt metin | tüm `.html` dosyaları, görsel alt metni `js/app.js` içindeki `thumb()` |
| Doğrulama nitelikli form (required, type="email", minlength) | `iletisim.html` |
| Harici tek CSS, Flexbox, Grid, :root değişkenleri | `css/style.css` (`.site-header`/`nav` Flexbox, `.grid` ve `.filters` Grid) |
| İki kırılma noktası (1023px, 639px), mobil menü | `css/style.css` (en sonda `@media`), `initShell()` |
| transition, :hover, :focus-visible | `css/style.css` |
| addEventListener (click, input, change, submit) | `js/app.js` |
| createElement ile dinamik öğeler, filtre/arama | `card()`, `initList()` |
| classList ile menü ve koyu mod | `initShell()` |
| fetch + async/await, yükleniyor ve hata durumu | `load()` |
| localStorage (favoriler, karşılaştırma, tema, form taslağı) | `toggle()`, `initShell()`, `initContact()` |
| JS form doğrulaması, preventDefault, alan yanı hata | `initContact()` |
| textContent kullanımı, API anahtarı yok | `js/app.js` (innerHTML hiç kullanılmadı) |

## Veri
`data.json` içindeki örnek araç verisi (anahtarsız, yerel). Yerelde VS Code Live Server ile aç.

## Yapay zekâ beyanı
Proje iskeleti ve kodun ilk taslağı Claude (Anthropic) ile birlikte hazırlandı; kodu inceleyip kendim test ettim. (Burada kendi değişikliklerini de yaz.)

## Ekran görüntüleri
(Telefon ve masaüstü ekran görüntülerini buraya ekle.)

## Görseller ve teknik veriler
- Kartlarda ve model sayfasında marka logosu gösterilir: önce `img/logos/<marka>.png`, yoksa `img/logos/<marka>.svg`. Şu an klasörde basit marka rozetleri vardır; resmî logoları aynı adla koyunca onlar kullanılır. Logoların kaynağını buraya yaz: (kaynak).
- Golf 7 ve Passat B8 motor gücü ve hacim değerleri Volkswagen'in basın ve ürün sayfalarından doğrulandı. Fiyatlar örnektir.
- Yakıt tüketimi `consumption` alanında şehir içi, şehir dışı ve karma olarak tutulur; bilinmeyenler "—" görünür.
- Yakıt tüketimi değerleri auto-data.net gibi katalog sitelerinden alındı (NEDC, manuel vites). Başında ~ olan değerler yaklaşıktır, kesin kaynak bulunamadı.
- Projede örnek olarak seçilmiş popüler modeller vardır; yeni araç eklemek için `data.json` dosyasına bir satır eklemek ve marka logosunu `img/logos/<marka>.png` olarak koymak yeterlidir.
- Karşılaştırma şeridi: seçilen iki araç sayfanın altında görünür (`renderTray()` in `js/app.js`, stil `.tray` in `css/style.css`); seçim `localStorage`'da saklanır.
