# Ev Kedisi

iPhone kilit ekranında ve ana ekranında günün saatine göre yaşayan bir kedi. Sabah 6'da kalkar, arabasıyla işe gider, laptopta çalışır, trafikte bekler, akşam koşar, 23'te yatar. Beş dakikada bir de konuşur: soru sorar, laf atar, küçük hikâyeler anlatır.

*A cat for the iPhone Lock Screen and Home Screen. Its pose follows the hour, and it says something new every five minutes (in Turkish).*

![Kedinin on dört pozu, renkleri ve kilit ekranı çizimleri](onizleme.svg)

## Günü nasıl geçiyor?

| Saat | Ne yapıyor? | Hafta sonu |
| --- | --- | --- |
| 06.00 | Uyanıp geriniyor |  |
| 07.00 | Kahvaltı bekliyor |  |
| 08.00 | İşe gidiyor | Gezmeye çıkıyor |
| 09.00 | Laptopta çalışıyor | Film izliyor |
| 10.00 | Camda nöbette |  |
| 11.00 | Su molasında |  |
| 12.00 | Öğle maması istiyor |  |
| 13.00 | Karnı tok, mutlu |  |
| 14.00 | Somun ekmek gibi oturuyor |  |
| 15.00 | Laptopta çalışıyor | Oyun oynuyor |
| 16.00 | Kutuda |  |
| 17.00 | Trafikte bekliyor | Dönüş trafiğinde |
| 18.00 | Koşuyor |  |
| 19.00 | Akşam maması istiyor |  |
| 20.00 | Karnı tok, mırlıyor |  |
| 21.00 | Seni izliyor |  |
| 23.00 | Uyuyor, arada tek gözünü açıyor |  |

350'den fazla lafı var. Bazen bir soru sorup beş dakika sonra kendi cevaplar, bazen yarım saat süren bir olay anlatır. Pazartesi, cuma, hafta sonu ve yılbaşının ayrı lafları var.

## Telefonuna kur

Gerekenler: iOS 26.4 veya üstü, güncel Claude uygulaması ve widget yapabilen bir Claude planı.

1. `widget.js` ve `widget.json` dosyalarını indir.
2. Claude'da yeni bir sohbet aç, iki dosyayı ekle ve şunu yaz: "Bu dosyalardan iPhone widget'ımı yap, tasarımı değiştirme."
3. Kilit ekranına basılı tut, **Özelleştir**'e dokun, Claude'dan **Widgets** ekle ve Ev Kedisi'ni seç.

## Kedini seç

Widget'a basılı tutup **Araç Takımını Düzenle**'ye dokun:

- **Seçenek (rengi):** Turuncu (uzun tüylü, kehribar gözlü) ya da Siyah (ince tüylü, sarı-yeşil gözlü, tasmalı).
- **Metin (adı):** orta ve daha büyük boylarda görünür.
- **Etkin (30 dakikada bir yeni poz):** kapalıyken kedi yukarıdaki plana uyar, yalnızca lafı değişir (gece bir de tek gözünü açar). Açıkken buçuklarda araya başka bir poz da girer.

Kilit ekranında iOS bütün widget'ları saatin rengine boyar. Orada turuncu kedi açık, siyah kedi koyu tonda durur.

## Kendine göre değiştir

- **Kendi lafların:** `widget.js` içindeki `OWN` listesine ekle, gündüzleri saatte bir çıkarlar. Kilit ekranına en çok 30 harf kadar sığar.
- **Saatler ve hazır laflar:** `DAY`, `CHAT`, `DUOS` ve `STORIES` listeleri.
- **Pozlar:** `posesFor`. Her çizim 100x80'lik bir kutuda.
- **Renkler:** açık ve koyu mod `SUN`, gece `MOON`, kedinin renkleri `COATS`.

Kilit ekranı tek renk olduğu için orada daha sade, ayrı bir çizim kullanılıyor. Widget internete bağlanmaz, konum ya da kişisel veri okumaz.

## Yapanlar

Fikir: [cavusbatuhan](https://github.com/cavusbatuhan). Çizim ve kod: Claude ile birlikte.
