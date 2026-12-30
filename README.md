# Ev Kedisi

iPhone kilit ekranında ve ana ekranında günün saatine göre yaşayan bir kedi. Gece uyur, sabah gerinir, camdan kuşlara bakar, mama bekler, kutuya girer. Yarım saatte bir de laf eder.

*A cat for the iPhone Lock Screen and Home Screen. Its pose follows the hour, and it says something new every half hour (in Turkish).*

![Kedinin dokuz pozu, renkleri ve kilit ekranı çizimleri](onizleme.svg)

## Günü nasıl geçiyor?

| Saat | Ne yapıyor? |
| --- | --- |
| 00.00 | Uyuyor, arada tek gözünü açıyor |
| 05.00 | Kahvaltı bekliyor |
| 07.00 | Geriniyor |
| 09.00 | Camda nöbette |
| 12.00 | Öğle maması istiyor |
| 13.00 | Karnı tok, mutlu |
| 14.00 | Somun ekmek gibi oturuyor |
| 17.00 | Kutuda |
| 19.00 | Akşam maması istiyor |
| 20.00 | Karnı tok, mırlıyor |
| 21.00 | Seni izliyor |
| 23.00 | Uyuyor |

Pazartesi, cuma, hafta sonu ve yılbaşının ayrı lafları var.

## Telefonuna kur

Gerekenler: iOS 26.4 veya üstü, güncel Claude uygulaması ve widget yapabilen bir Claude planı.

1. `widget.js` ve `widget.json` dosyalarını indir.
2. Claude'da yeni bir sohbet aç, iki dosyayı ekle ve şunu yaz: "Bu dosyalardan iPhone widget'ımı yap, tasarımı değiştirme."
3. Kilit ekranına basılı tut, **Özelleştir**'e dokun, Claude'dan **Widgets** ekle ve Ev Kedisi'ni seç.

## Kedini seç

Widget'a basılı tutup **Araç Takımını Düzenle**'ye dokun:

- **Seçenek (rengi):** Turuncu (uzun tüylü, kehribar gözlü) ya da Siyah (kısa tüylü, sarı gözlü).
- **Metin (adı):** orta ve daha büyük boylarda görünür.
- **Etkin (30 dakikada bir yeni poz):** kapalıyken kedi yukarıdaki plana uyar, yalnızca lafı yarım saatte bir değişir. Açıkken buçuklarda araya başka bir poz da girer.

Kilit ekranında iOS bütün widget'ları saatin rengine boyar. Orada kedinin rengi değil, gövdesinin açıklığı değişir.

## Kendine göre değiştir

- **Laflar ve saatler:** `widget.js` içindeki `DAY` listesi.
- **Pozlar:** `posesFor`. Her çizim 100x80'lik bir kutuda.
- **Renkler:** açık ve koyu mod `SUN`, gece `MOON`, kedinin renkleri `COATS`.

Kilit ekranı tek renk olduğu için orada daha sade, ayrı bir çizim kullanılıyor. Widget internete bağlanmaz, konum ya da kişisel veri okumaz.

## Yapanlar

Fikir: [cavusbatuhan](https://github.com/cavusbatuhan). Çizim ve kod: Claude ile birlikte.
