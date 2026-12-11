# YZ-7: Neon Kaçış

Neon bir şehirde geçen, 5 bölümlük cyberpunk platform oyunu. Tarayıcıda çalışır, telefonda ana ekrana eklenip tam ekran ve internetsiz oynanabilir.

## GitHub Pages'te yayınlama

1. GitHub'da yeni bir **public** depo oluştur (ör. `yz7`).
2. Bu klasördeki her şeyi deponun **ana dizinine** yükle (Add file → Upload files). `index.html` en üstte olmalı, `icons` klasörü de yanında.
3. Deponun **Settings → Pages** bölümüne gir. *Source* olarak **Deploy from a branch**, dal olarak **main** ve klasör olarak **/ (root)** seç, **Save**'e bas.
4. Bir iki dakika sonra oyun `https://KULLANICI-ADIN.github.io/yz7/` adresinde açılır.

## iPhone'da ana ekrana ekleme

1. Oyunun adresini iPhone'da **Safari** ile aç.
2. Menüdeki **Ana ekrana ekle** butonuna dokun; adımları gösterir: Paylaş → *Ana Ekrana Ekle* → *Ekle*.
3. Ana ekrandaki **YZ-7** simgesinden aç. Oyun tam ekran açılır; ilk açılıştan sonra internetsiz de çalışır.

Not: Ana ekrandaki uygulama, Safari'den ayrı kayıt tutar. Safari'de açtığın bölümler orada kilitli görünebilir.

## Güncelleme yaparsan

`index.html`'i değiştirip yeniden yüklediğinde, `sw.js` içindeki `SURUM` değerini de bir artır (`yz7-v1` → `yz7-v2`). Böylece telefonlar yeni sürümü alır. Ana ekrandaki uygulamayı bir kez kapatıp açman yeterli.

## Kontroller

- Telefonda: ekrandaki ◀ ▶, ▲ (zıpla) ve VUR tuşları. Telefonu yatay tut.
- Klavyede: ← → / A D hareket, Boşluk / ↑ / W zıpla, X / J vur, P duraklat.
