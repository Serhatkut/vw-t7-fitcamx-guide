# VW Multivan T7 — Customization Portal (3D WebGL & DIY Modifikasyon Stüdyosu)

Paylaşılan tek bir interaktif **3D VW Multivan T7 Short (`LHD`, Panoramik Cam Tavan `ZV8`) WebGL modeli** üzerinde çalışan çoklu kendin-yap (DIY) modifikasyon rehberi ve **Araç-Gereç / Sipariş Linkleri (BOM)** yönetim portalı.

🔗 **Canlı Portal:** https://serhatkut.github.io/vw-t7-fitcamx-guide/

---

## Aktif Senaryolar

1. **Fitcamx 4K Ön & Arka Kamera (`HD2-D1130`)** — *6 Adım · 12 Gerçekçi Montaj Görseli · 7 Malzeme*
   - Orijinal yağmur/ışık sensörü kapağı değişimi, `ZV8` panoramik cam tavan oluğu klips geometrisi, sağ D-sütunu körüğü ve üst bagaj trimi gizli kablo rotası.
2. **Kabin & Panoramik Tavan RGBIC Ambiyans Işık Döşeme** — *6 Adım · 12 Gerçekçi Montaj Görseli · 5 Canlı LED Paleti · 8 Malzeme*
   - Ön göğüs fırçalı alüminyum çıta altı akrilik fiber optik hat, `SC` sigorta kutusu Micro2 Fuse-Tap (`KL15`), sürgülü kapı esnek kablo zinciri, panoramik tavan çift halkası ve ayak altı aydınlatma.
3. **Araç İçi Katlanır Alüminyum Lata Yatak (`Gute-Nacht-Paket`) & Kızaklı Mutfak** — *5 Adım · 10 Gerçekçi Montaj Görseli · Aç-Kapa 3D Alüminyum Merdiven Yatak · 9 Malzeme*
   - Bagajda dikey katlı alüminyum merdiven formunda duran 4 parçalı OEM `Aluminium-Lattenrost` (veya ray kilitli Multiflex tabla), `195 × 132 cm` 3 katlı visko yatak, çıplak iskelet aç-kapa modu, kızaklı ocak/su ünitesi ve 8 parça mıknatıslı termal güneşlik.
4. **Bagaj Kapağı Katlanır Alüminyum Taşıyıcı (`Heckträger`) & Kamp Yük Modülü** — *5 Adım · 10 Gerçekçi Montaj Görseli · 4 Canlı Kullanım Modu · 7 Malzeme*
   - Deliksiz EPDM kancalarla asılan Ø35 mm eloksallı alüminyum çerçeve; seyirde `90°` yukarı katlı merdiven modu, `1200 N` güçlendirilmiş bagaj amortisörleriyle kapakla birlikte açılma, `90°` aşağı açılan `60 kg` platform üzerinde `2× E-Bike`, `140L Alubox + Kamp Sandalyesi` ve açık kapak altı `3 Cepheli Duş & Soyunma Kabini`.

---

## Mimari & Klasör Yapısı

```text
├── index.html                  # Portal ana kabuğu (4 Senaryo, Tam Ekran 3D Sahne, 2× Zoom Lightbox, Rehber & BOM)
├── css/
│   └── portal.css              # Vanilla CSS otomotiv stüdyo tasarım sistemi (mobil + masaüstü uyumlu)
├── img/
│   └── scenarios/              # 22 montaj adımı × 2 (Genel Rota + Yakın Detay) = 44 HD gerçekçi montaj görseli
│       ├── fitcamx/            # step-{1..6}-{route,pry}.jpg (12 görsel)
│       ├── ambient-light/      # step-{1..6}-{route,pry}.jpg (12 görsel)
│       ├── camper-bed/         # step-{1..5}-{route,pry}.jpg (10 görsel)
│       └── rear-carrier/       # step-{1..5}-{route,pry}.jpg (10 görsel)
├── js/
│   ├── t7-3d-engine.js         # Paylaşılan 3D WebGL motoru + 4 senaryo hareketli donanım katmanları (window.T7Engine)
│   ├── portal-app.js           # Senaryo geçişleri, Tam Ekran 3D (F), HD galeri, BOM & sipariş link yöneticisi
│   └── scenarios/
│       ├── fitcamx.js          # Senaryo 1 verisi, kamera açıları ve doğrulanmış sipariş listesi
│       ├── ambient-light.js    # Senaryo 2 verisi, canlı RGBIC renk paletleri ve BOM listesi
│       ├── camper-bed.js       # Senaryo 3 verisi, 4-katlı alüminyum lata yatak / Multiflex & mutfak BOM listesi
│       ├── rear-carrier.js     # Senaryo 4 verisi, arka alüminyum taşıyıcı aç-kapa/yük modları & BOM listesi
│       └── registry.js         # window.PORTAL_SCENARIOS kaydı ve yeni senaryo ekleme yardımcısı
├── manifest.webmanifest        # PWA uygulama bildirimi
└── sw.js                       # Çevrimdışı (offline) garaj kullanımı için Service Worker v5 önbelleği
```

## Yeni Senaryo Ekleme

1. `js/scenarios/` altında yeni bir senaryo dosyası oluşturun (ör. `js/scenarios/solar-power.js`).
2. `id`, `code`, `badge`, `title`, `subtitle`, `default3DState`, `steps[]` ve `bom[]` alanlarını tanımlayın.
3. `window.registerPortalScenario(MY_NEW_SCENARIO)` çağrısıyla veya `js/scenarios/registry.js` dizisine ekleyerek portala kaydedin; üst senaryo seçici, ilerleme takibi ve BOM/CSV yöneticisi otomatik olarak yeni senaryoyu tanır.
