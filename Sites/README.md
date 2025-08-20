# FitLife Blog

Modern, duyarlı (responsive) bir fitness blogu iskeleti. Karanlık/aydınlık tema desteği, kart bazlı yazı listesi ve kenar çubuğu bileşenleri içerir.

## Özellikler
- Tema geçişi (Karanlık / Aydınlık) — sağ üstteki buton ile
- Semantik HTML yapısı (header, main, section, article, aside, footer)
- Duyarlı grid yerleşimi (yazılar + kenar çubuğu)
- Harici stil ve script dosyaları (clear code prensibi)
- Basit bülten (newsletter) formu

## Teknolojiler
- HTML5
- CSS3 (harici: `style.css`)
- Vanilla JavaScript (harici: `script.js`)

## Klasör Yapısı
```
Sites/
  ├─ index.html        # Ana sayfa
  ├─ style.css         # Tüm stiller (tema değişkenleri dahil)
  ├─ script.js         # Tema geçişi ve yıl güncelleme
  └─ README.md         # Bu dosya
img/
  └─ dambil.jpg        # Logo görseli (index.html → ../img/dambil.jpg)
```

## Kullanım
1. Proje kökünde `Sites/index.html` dosyasını tarayıcıda açın.
2. Sağ üstteki `🌙 / ☀️` butonu ile temalar arasında geçiş yapın.
3. Footer yıl bilgisi otomatik güncellenir.

## Özelleştirme
- Renk paleti ve tema değişkenleri: `style.css` içindeki `:root` ve `[data-theme="light"]` blokları
- Logo: `index.html` içinde `brand__logo-img` kaynak yolu; boyutlar `style.css` ile yönetilir
- Kartlar/kenar çubuğu içerikleri: `index.html` içinde ilgili `article` ve `aside` bölümleri

## Notlar
- Harici dosya yolları:
  - CSS: `<link rel="stylesheet" href="style.css">`
  - JS: `<script src="script.js"></script>`
  - Logo: `<img src="../img/dambil.jpg" ...>` (Sites klasöründen bir üstte `img/` beklenir)
- Tarayıcı önbelleği nedeniyle değişiklikler görünmüyorsa: Ctrl + F5

## Lisans
Bu şablon serbestçe özelleştirilebilir ve yeniden kullanılabilir.
