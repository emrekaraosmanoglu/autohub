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
| Anlamlı etiketler | `index.html`: header 12, nav 15, main 20, section 21, footer 25. satır; `<article>` kartları: `js/app.js`, 117. satır |
| Meta viewport | tüm `.html` dosyalarında, `index.html` 5. satır |
| Doğrulama nitelikli form | `iletisim.html`: `required` ve `minlength` 23. satır, `type="email"` 24. satır |
| Görsellerde alt metin | `js/app.js`, 105. satır (`thumb()`) |
| Tek harici stil dosyası | `css/style.css`; bağlantı `index.html`, 9. satır |
| Flexbox ve CSS Grid | Flexbox: `css/style.css`, 7. satır; Grid: 28. satır |
| İki kırılma noktalı medya sorgusu | `css/style.css`, 57. satır (tablet) ve 58. satır (telefon) |
| Mobilde açılıp kapanan menü | CSS: `css/style.css`, 60 ve 62. satır; JS: `js/app.js`, 366. satır |
| CSS değişkenleri (:root) | `css/style.css`, 1. satır |
| transition, :hover, :focus | `css/style.css`: transition 11. satır, :hover 14. satır, :focus-visible 18. satır |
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

## Veri
- Araç verileri örnek amaçlıdır ve `data.json` dosyasındadır. Projede popüler modeller seçilmiştir; yeni araç eklemek için `data.json` dosyasına bir satır eklemek ve marka logosunu `img/logos/<marka>.png` olarak koymak yeterlidir.
- Golf 7 ve Passat B8 motor gücü ve hacimleri Volkswagen kaynaklarıyla doğrulandı. Diğer markaların motor verileri katalog sitelerinden ve genel bilgiden alındı, kesin değildir. Fiyatlar örnektir.
- Yakıt tüketimi değerleri (şehir içi, şehir dışı, karma) katalog sitelerinden alındı (NEDC, manuel vites). Başında `~` olan değerler yaklaşıktır.

## Logolar
Marka logoları internetten alınmıştır; tescilli marka işaretleridir ve yalnızca bu öğrenci projesinde tanıtım amacıyla kullanılmıştır. Kaynak: (logoları nereden indirdiğini buraya yaz).

## Yapay zekâ beyanı
Projenin iskeleti, kod taslağı, araç verilerinin derlenmesi ve bu README Claude (Anthropic) ile birlikte hazırlandı. (Buraya kendi yaptığın değişiklikleri, test ettiğin cihazları ve kodu nasıl incelediğini yaz.)

## Ekran görüntüleri
(Telefon ve masaüstü görünümünü gösteren ekran görüntülerini `screenshots/` klasörüne koyup buraya ekle.)
