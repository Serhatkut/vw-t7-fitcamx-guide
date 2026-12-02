# VW Multivan T7 — Customization Portal (3D WebGL & DIY Modifikasyon Stüdyosu)

Paylaşılan tek bir interaktif **3D VW Multivan T7 Short (`LHD`, Panoramik Cam Tavan `ZV8`) WebGL modeli** üzerinde çalışan çoklu kendin-yap (DIY) modifikasyon rehberi ve **Araç-Gereç / Sipariş Linkleri (BOM)** yönetim portalı.

🔗 **Canlı Portal:** https://serhatkut.github.io/vw-t7-fitcamx-guide/

---

## Aktif Senaryolar

1. **Fitcamx 4K Ön & Arka Kamera (`HD2-D1130`)** — *6 Adım · 12 Gerçekçi Montaj Görseli · 7 Malzeme*
   - Orijinal yağmur/ışık sensörü kapağı değişimi, `ZV8` panoramik cam tavan oluğu klips geometrisi, sağ D-sütunu körüğü ve üst bagaj trimi gizli kablo rotası.
2. **Kabin & Panoramik Tavan RGBIC Ambiyans Işık Döşeme** — *6 Adım · 12 Gerçekçi Montaj Görseli · 5 Canlı LED Paleti · 8 Malzeme*
   - Ön göğüs fırçalı alüminyum çıta altı akrilik fiber optik hat, `SC` sigorta kutusu Micro2 Fuse-Tap (`KL15`), sürgülü kapı esnek kablo zinciri, panoramik tavan çift halkası ve ayak altı aydınlatma.
3. **Araç İçi Katlanır Kamp Yatağı & Kızaklı Arka Mutfak** — *5 Adım · 10 Gerçekçi Montaj Görseli · Hareketli 3D Yatak/Çekmece · 8 Malzeme*
   - 90° katlanan arka koltuk sırtlıkları + T-cıvata kilitli Multiflex arka tabla üzerinde açılan `195 × 132 cm` 3 katlı visko yatak, bagajdan çıkan kilitli kızaklı ocak/su ünitesi ve 8 parça mıknatıslı termal karartma güneşlik seti.

---

## Mimari & Klasör Yapısı

```text
├── index.html                  # Portal ana kabuğu (Senaryo seçici, 3D sahne, 2× Zoom Lightbox, Rehber & BOM)
├── css/
│   └── portal.css              # Vanilla CSS otomotiv stüdyo tasarım sistemi (mobil + masaüstü uyumlu)
├── img/
│   └── scenarios/              # 17 montaj adımı × 2 (Genel Rota + Yakın Detay) = 34 HD gerçekçi montaj görseli
│       ├── fitcamx/            # step-{1..6}-{route,pry}.jpg (12 görsel)
│       ├── ambient-light/      # step-{1..6}-{route,pry}.jpg (12 görsel)
│       └── camper-bed/         # step-{1..5}-{route,pry}.jpg (10 görsel)
├── js/
│   ├── t7-3d-engine.js         # Paylaşılan 3D WebGL motoru + senaryo donanım katmanları (window.T7Engine)
│   ├── portal-app.js           # Senaryo geçişleri, HD görsel galerisi, BOM & sipariş link yöneticisi (localStorage)
│   └── scenarios/
│       ├── fitcamx.js          # Senaryo 1 verisi, kamera açıları ve doğrulanmış sipariş listesi
│       ├── ambient-light.js    # Senaryo 2 verisi, canlı RGBIC renk paletleri ve BOM listesi
│       ├── camper-bed.js       # Senaryo 3 verisi, 3D yatak/çekmece kancaları ve BOM listesi
│       └── registry.js         # window.PORTAL_SCENARIOS kaydı ve yeni senaryo ekleme yardımcısı
├── manifest.webmanifest        # PWA uygulama bildirimi
└── sw.js                       # Çevrimdışı (offline) garaj kullanımı için Service Worker v3 önbelleği
```

## Yeni Senaryo Ekleme

1. `js/scenarios/` altında yeni bir senaryo dosyası oluşturun (ör. `js/scenarios/solar-power.js`).
2. `id`, `code`, `badge`, `title`, `subtitle`, `default3DState`, `steps[]` ve `bom[]` alanlarını tanımlayın.
3. `window.registerPortalScenario(MY_NEW_SCENARIO)` çağrısıyla veya `js/scenarios/registry.js` dizisine ekleyerek portala kaydedin; üst senaryo seçici, ilerleme takibi ve BOM/CSV yöneticisi otomatik olarak yeni senaryoyu tanır.
