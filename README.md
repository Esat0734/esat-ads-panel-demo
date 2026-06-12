# Esat Ads Panel Demo

Esat Ads Panel Demo, reklam yönetimi ve performans takibi için hazırlanmış tamamen statik bir HTML/CSS/JavaScript demo panelidir.

Uygulama Google Ads, Meta Ads, TikTok Ads ve LinkedIn Ads performanslarını demo verilerle gösterir. Auto-Campaign Setup ve Creative Generator ekranları gerçek API kullanmadan mock sonuç üretir.

## Özellikler

- Koyu tema modern SaaS dashboard tasarımı
- Responsive sidebar menü
- Dashboard metrik kartları
- Live Performance Dashboard
- Auto-Campaign Setup demo formu
- Creative Generator demo formu
- Clients, Campaigns, Reports ve Settings ekranları
- Tek HTML dosyasında sekme/page mantığı
- Tamamen mock data

## Dosya Yapısı

```text
esat-ads-panel-demo/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Kurulum

Ek kurulum gerektirmez. Bu proje backend, API, veritabanı, Supabase, OAuth veya environment variable kullanmaz.

Klasörü bilgisayarınıza alın ve `index.html` dosyasını tarayıcıda açın.

## Lokal Çalıştırma

Doğrudan açmak için:

```bash
open index.html
```

Alternatif olarak basit bir lokal statik sunucu ile çalıştırabilirsiniz:

```bash
python3 -m http.server 4173
```

Sonra tarayıcıda açın:

```text
http://localhost:4173
```

## Netlify ile Yayınlama

1. Netlify hesabınıza giriş yapın.
2. `esat-ads-panel-demo` klasörünü Netlify'a sürükleyip bırakın.
3. Build command alanını boş bırakın.
4. Publish directory olarak proje kök klasörünü kullanın.
5. Netlify size paylaşılabilir bir canlı site linki verir.

GitHub üzerinden yayınlamak isterseniz:

1. Bu klasörü bir GitHub repository içine yükleyin.
2. Netlify'da `Add new site > Import an existing project` seçin.
3. GitHub repository'nizi seçin.
4. Build command boş kalsın.
5. Publish directory boş veya `.` olabilir.
6. Deploy işlemini başlatın.

## GitHub Pages ile Yayınlama

1. GitHub'da yeni bir repository oluşturun.
2. `index.html`, `style.css`, `script.js` ve `README.md` dosyalarını repository kök dizinine yükleyin.
3. Repository içinde `Settings > Pages` bölümüne gidin.
4. Source olarak `Deploy from a branch` seçin.
5. Branch olarak `main`, folder olarak `/root` seçin.
6. Kaydedin.
7. GitHub Pages birkaç dakika içinde size canlı site linki verir.

Örnek link yapısı:

```text
https://kullanici-adiniz.github.io/repository-adi/
```

## Vercel ile Yayınlama

1. Vercel hesabınıza giriş yapın.
2. Projeyi GitHub repository olarak import edin.
3. Framework preset seçmeniz gerekirse `Other` seçin.
4. Build command boş kalsın.
5. Output directory boş veya `.` olabilir.
6. Deploy edin.

## Notlar

- Bu sürüm tamamen statiktir.
- Gerçek reklam API bağlantısı yoktur.
- Supabase veya database bağlantısı yoktur.
- Özel `.env` veya environment variable gerekmez.
- Arkadaşlarınızla paylaşmak için Netlify, GitHub Pages veya Vercel deploy linkini göndermeniz yeterlidir.
