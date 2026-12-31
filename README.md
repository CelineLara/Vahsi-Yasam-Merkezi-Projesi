# 🌿 CimCime Hayvan Yaşam Merkezi (CHYM)

**Web Tasarımının Temelleri (MBIL 107)** dersi kapsamında geliştirilen bireysel web sitesi projesidir.  
CimCime Hayvan Yaşam Merkezi (CHYM); doğada zarar görmüş veya yardıma muhtaç yaban hayvanlarının tedavi, rehabilitasyon ve koruma süreçlerini tanıtan, destek paketleri ve gönüllü/ihbar iletişimi sunan çok sayfalı bir web sitesidir.

---

## 📌 Proje Bilgileri

- **Öğrenci:Selin Lara Ayaz 
- **Öğrenci No:26151513001 
- **Program: Bilgisayar Programcılığı Programı
- **Ders:** MBIL 107 – Web Tasarımının Temelleri (2026-2027 Güz Dönemi)
- **Canlı Yayın (GitHub Pages):** [[GitHub Pages Linkin]](https://celinelara.github.io/Vahsi-Yasam-Merkezi-Projesi/index.html)

---

## 📄 Sayfalar ve Özellikler

1. **Ana Sayfa (`index.html`)**
   - Otomatik geçişli fotoğraf slaytı (JavaScript `setInterval`).
   - Merkezin amacı ve desteklerle yapılan çalışmaların özeti.
   - Ziyaret saatleri tablosu (Pazartesi günleri kapalı vurgusu).
   - 4 sütunlu site haritası içeren alt bilgi (`footer`).
2. **Hayvanlarımız (`hayvanlar.html`)**
   - Kuşlar, Memeliler ve Sürüngenler olmak üzere 3 kategori altında 14 tür.
   - Üzerine gelindiğinde 3D dönen (flip-card) bilgi kartları (yaşam alanı, beslenme, IUCN korunma durumu).
3. **Destek Paketleri (`destek.html` & `tesekkur.html`)**
   - 4'lü grid düzeninde, fiyata göre açıktan koyuya renk geçişli 12 farklı destek paketi.
   - Dinamik paket seçimi, toplam tutar hesaplama ve seçimi sıfırlama (`destek.js`).
   - Yeni sekmede açılan teşekkür sayfası (`tesekkur.html`).
4. **İletişim (`iletisim.html`)**
   - İki sütunlu yapı: sol tarafta merkez iletişim bilgileri, sağ tarafta HTML5 doğrulamalı iletişim formu (`iletisim.js`).

---

## 🛠️ Kullanılan Teknolojiler

- **HTML5:** Semantik etiketler (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<table>`, `<form>`), erişilebilirlik (`alt`, `<label>`) ve temel SEO (`<title>`, `<meta name="description">`).
- **CSS3:** `:root` renk değişkenleri, Flexbox, CSS Grid, 3D kart animasyonları ve `@media` sorguları ile mobil/tablet uyumlu (responsive) tasarım.
- **JavaScript:** Otomatik fotoğraf slaytı, destek tutarı hesaplama ve form gönderim kontrolü.

---

## 📁 Klasör Yapısı

```text
Vahsi_Yasam_Merkezi/
├── index.html
├── hayvanlar.html
├── destek.html
├── iletisim.html
├── tesekkur.html
├── style.css
├── destek.js
├── iletisim.js
├── README.md
└── img/
    ├── slayt1.jpg, slayt2.jpg, slayt3.jpg
    └── [14 hayvan fotoğrafı]
