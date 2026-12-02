// ============================================================================
// SCENARIO 3: VW Multivan T7 Araç İçi Yatma, Multiflex & Katlanır Kamp Yatağı Modülü
// ============================================================================
window.SCENARIO_CAMPER_BED = {
  id: 'camper-bed',
  badge: 'Kamp & Konfor',
  icon: '🛏️',
  title: 'Araç İçi Yatma & Katlanır Kamp Yatağı Modülü (Multiflex + Mutfak)',
  shortTitle: '3. Yatma & Kamp Aksesuarı',
  description: '90° katlanan arka koltukların üzerine açılan 195×132 cm 3 katlı visco yatak, ray kilitli Multiflex bagaj platformu ve kızaklı kamp çekmecesi.',
  difficulty: 'Kolay (Modüler)',
  duration: '20 dk',
  hasGalleryDiagrams: false,
  summaryHtml: '<strong>Koltuk Sökmeden Tam Boy Çift Kişilik Yatak (T7 Short):</strong> 5 Arka Koltuk 90° Katlı Sırtlık Düzlemi (<strong>y = 69 cm</strong>) + Ray Kilitli Arka Multiflex Köprü (<strong>54×132 cm</strong>) = <strong>195 × 132 cm Düz Yatak</strong> + Bagaj Altı <strong>68 cm Kızaklı Ocak/Su Çekmecesi</strong>.',
  legend: [
    { type: 'dot',  color: '#475569', label: '195×132 cm 3-Katlı Visco Yatak' },
    { type: 'dot',  color: '#d97706', label: 'Ray Kilitli Multiflex Platform' },
    { type: 'dot',  color: '#0284c7', label: 'Kızaklı Ocak & Su Çekmecesi' },
    { type: 'dot',  color: '#1e293b', label: 'Mıknatıslı Termal Perde' }
  ],
  defaultVehicleState: {
    xray: true,
    pry: true,
    clips: true,
    airbag: false,
    nightMode: false,
    seatPreset: '7_std',
    seatFold: 'all_flat',
    bedUnfold: 1,
    drawerPull: 0,
    shadesOn: false
  },
  steps: {
    1: {
      tab: '1. Koltuk Düzlemi',
      title: 'Arka Koltukları Çıkarmadan 90° Katlayarak 69 cm Destek Düzlemi Oluşturma',
      viewBadge: 'Bakış: 5 Arka Koltuk 90° Katlı (Düz Sırtlık Tepsisi Destek Düzlemi)',
      pryBadge: 'Sıfır Koltuk Sökme: 2. ve 3. Sıra Sırtlık Masaları Yatağı Taşır!',
      cam:     { az: -1.56, el: 0.56, dist: 2.85, tx: 0.52, ty: 0.66, tz: 0.0 },
      clipCam: { az: -1.45, el: 0.42, dist: 1.35, tx: 0.85, ty: 0.68, tz: -0.15 },
      beacon:  [0.85, 0.72, 0.0],
      sceneHooks: { slidingDoors: true, tailgate: false, bedUnfold: 0, drawerPull: 0, shadesOn: false },
      alertType: 'success',
      alert: 'VW Multivan T7’nin En Büyük Avantajı: Ağır koltukları garaja indirmenize gerek kalmadan, 2. ve 3. sıradaki koltukların sert sırtlık masalarını 90° öne yatırdığınızda yerden ~36 cm bagaj yüksekliği bırakan kusursuz bir yatak taşıyıcı düzlem oluşur!',
      pryDetail: {
        clipType: '6 Zemin Rayı (`Bodenschienen`) Üzerinde Koltuk Hizalama + 5× Arka Koltuk Katlama Halkası.',
        toolAngle: 'Aletsiz! Koltuk arkasındaki kırmızı çekme halkasını çekip sırtlığı öne yatırın; kafalıkları en alt kademeye itin.',
        prySteps: [
          '1. Orta Konsolu Öne Park Etme: Kayar orta konsolu/masayı (`🧭 Konsol`) en öne, sürücü ve yolcu koltuğu arasına (`x = -0.74 m`) kaydırıp kilitleyin.',
          '2. Ray Konumlandırma: 3. sıra koltukları arka Multiflex ayağına ~54 cm bagaj boşluğu kalacak şekilde (`x ≈ 1.42 m`), 2. sıra koltukları ise `x ≈ 0.30 m` noktasına kilitleyin.',
          '3. 90° Katlama: Tüm arka kafalıkları içeri itin ve kırmızı halkaları çekerek 5 sırtlığı da düz masa konumuna indirin (bu adımda yatak bagajda 3 katlı paket halindedir).'
        ],
        dontDo: '⚠️ Denge Kuralı: Yatağı açmadan önce koltuk kızak mandallarının zemin rayına "tık" sesiyle tam kilitlendiğinden emin olun.',
        videoLabel: '▶ VW Multivan T7 Yatak & Koltuk Düzeni Örneği ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Multivan+T7+Good+Night+Package+bed+setup'
      },
      actions: [
        'Orta kayar konsolu alçak konsol moduna alıp en öne (ön iki koltuk arasına) itin.',
        '2. ve 3. sıra koltuk kafalıklarını en alt konuma bastırın.',
        'Kırmızı sırtlık halkalarını çekerek tüm arka koltukları 90° düz masa konumuna yatırın (`📐 Tüm Arka Katlı`).',
        '3D sahnede bagajdaki 3 katlı toplanmış şilte paketini ve katlanmış koltuk düzlemini inceleyin.'
      ]
    },
    2: {
      tab: '2. Multiflex Köprü',
      title: 'Zemin Raylarına M10 T-Civatayla Kilitlenen Arka Multiflex Destek Platformu',
      viewBadge: 'Bakış: Arka Bagajdan Ray Kilitli Multiflex Taşıyıcı Ayaklar & Tabla',
      pryBadge: '4× M10 Paslanmaz T-Kanal Kelebek Somun (Deliksiz Zemin Rayı Montajı)',
      cam:     { az: -2.75, el: 0.32, dist: 1.88, tx: 1.85, ty: 0.62, tz: 0.0 },
      clipCam: { az: -2.55, el: 0.24, dist: 0.92, tx: 1.88, ty: 0.44, tz: -0.52 },
      beacon:  [1.88, 0.36, -0.62],
      sceneHooks: { tailgate: true, slidingDoors: false, bedUnfold: 0, drawerPull: 0, shadesOn: false },
      alertType: 'info',
      alert: 'Birebir Seviye Eşitleme: T7 Short bagajında 3. sıra koltuk arkası ile bagaj kapağı arasındaki 54 cm’lik boşluğu dolduran Multiflex platformu, katlanmış koltuk sırtlıklarıyla tam aynı kotta (y = 69 cm) durur.',
      pryDetail: {
        clipType: 'VW T7 Alüminyum Zemin Rayı (`Bodenschienen`) Kanalına Geçen 4× M10 T-Civata + Yıldız Başlı El Çarkı Somunu.',
        toolAngle: 'Anahtarsız montaj! T-civatayı rayın geniş giriş ağzından sürüp 90° çevirerek el çarkıyla sıkın.',
        prySteps: [
          '1. 4× M10 T-Civata Yerleştirme: Dış sol ve sağ zemin raylarının (`z = ±0.64 m`) arka uçlarına ikişer adet M10 paslanmaz T-kanal civatası sürün.',
          '2. Toz Boyalı Çelik Yan Ayaklar: 35.5 cm yüksekliğindeki yan taşıyıcı ayakları ray üzerine oturtup yıldız başlı el somunlarıyla 30 saniyede sıkın.',
          '3. 15 mm Huş Kontrplak / HPL Üst Tabla: Kaydırmaz antrasit kaplamalı üst tablayı (`132 × 54 cm`) üst pimlere kilitleyin.'
        ],
        dontDo: '⚠️ Zemin Kuralı: Aracın taban halısını veya sacını kesinlikle delmeyin; T7’nin orijinal alüminyum rayları 4 noktada >400 kg yük taşır.',
        videoLabel: '▶ Multivan T7 Multiflex Board & T-Civata Kurulumu ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Multivan+T7+Multiflexboard+Einbau'
      },
      actions: [
        'Bagaj kapağını açın (`Bagajı Aç`) ve dış zemin raylarının arka kanallarına 4 adet M10 T-civatayı sürün.',
        'Multiflex sağ ve sol çelik ayaklarını T-civatalar üzerine oturtup el çarkı somunlarıyla sabitleyin.',
        'Üst platform tablasını yerleştirip katlanmış 3. sıra koltuk sırtlığıyla su terazisinde eşdeğer kotta olduğunu doğrulayın.'
      ]
    },
    3: {
      tab: '3. Katlanır Yatak',
      title: '195 × 132 cm 3 Parçalı Katlanır Visco-Sünger Kamp Yatağının Açılması',
      viewBadge: 'Bakış: Tam Açık 195×132 cm Çift Kişilik Kamp Yatağı & Yastıklar',
      pryBadge: '8 cm Çift Katmanlı (5 cm HR35 Sünger + 3 cm Visco) Fermuarlı Kılıflı Şilte',
      cam:     { az: -1.48, el: 0.58, dist: 2.75, tx: 0.92, ty: 0.72, tz: 0.0 },
      clipCam: { az: -1.22, el: 0.36, dist: 1.38, tx: 0.85, ty: 0.76, tz: -0.22 },
      beacon:  [1.05, 0.78, 0.0],
      sceneHooks: { slidingDoors: true, tailgate: true, bedUnfold: 1, drawerPull: 0, shadesOn: false },
      alertType: 'success',
      alert: '10 Saniyede Yatak Kurulumu: Bagajda akordiyon (Z-katlama) şeklinde duran 3 parçalı şilteyi öne doğru çektiğinizde 3. ve 2. sıra koltuk sırtlıklarının boşluklarını tamamen köprüleyerek 2 yetişkin için 195 × 132 cm ortopedik yatak oluşturur!',
      pryDetail: {
        clipType: '3 Bölmeli Akordiyon Fermuarlı Şilte (3× 65×132×8 cm) + Alt Kaydırmaz Silikon Noktalı Kumaş.',
        toolAngle: 'Üst araç çubuğundaki "🛏️ Yatağı Aç / Katla" butonuyla katlanma mekanizmasını canlı test edin.',
        prySteps: [
          '1. Sünger Yoğunluğu Seçimi: Koltuk birleşim yerlerini hissettirmemesi için alt katmanda 5 cm 35 DNS sert HR sünger, üst katmanda 3 cm 50 DNS Visco tercih edin.',
          '2. Öne Doğru Akordiyon Açma: Yan sürgülü kapıdan uzanıp katlı şiltenin ön kanadını 2. sıra koltukların üzerine doğru açın.',
          '3. Havalandırma ve Çarşaf: Çift kişilik 140×200 cm lastikli çarşaf tam oturur; ön iki koltuk hala dik kaldığı için çanta/kıyafetler ön koltuklara konabilir.'
        ],
        dontDo: '⚠️ Nem Kuralı: Sabah yatağı katlamadan önce kılıfın 5 dakika havalanmasına izin verin; yıkanabilir nefes alan keten/pamuk kılıf kullanın.',
        videoLabel: '▶ 3 Katlı Kamp Şiltesi & Multivan Yatak Deneyimi ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=Multivan+T7+Klappmatratze+Campingbett'
      },
      actions: [
        '3D araç çubuğundaki "🛏️ Yatak Açık" butonuna tıklayarak 3 parçalı şiltenin bagajdan öne açılmasını inceleyin.',
        'Şiltenin 2. ve 3. sıra koltuk sırtlıkları üzerine boşluksuz oturduğunu kontrol edin.',
        'Lastikli çarşafı ve 2 adet kompakt kamp yastığını bagaj veya ön taraf başucu olacak şekilde yerleştirin.'
      ]
    },
    4: {
      tab: '4. Bagaj Mutfak',
      title: 'Multiflex Altı 68 cm Kızaklı Bagaj Çekmecesi, Kamp Ocağı & 12L Su Modülü',
      viewBadge: 'Bakış: Açık Bagaj Kapağı Altında Dışarı Kayan Kamp Mutfağı & Eurobox',
      pryBadge: '120 kg Kilitli Teleskopik Ray + Çift Gözlü Kartuşlu Ocak + 12L Musluklu Bidon',
      cam:     { az: -2.42, el: 0.34, dist: 2.25, tx: 2.18, ty: 0.62, tz: -0.10 },
      clipCam: { az: -2.35, el: 0.30, dist: 1.18, tx: 2.42, ty: 0.52, tz: -0.05 },
      beacon:  [2.48, 0.52, 0.0],
      sceneHooks: { tailgate: true, slidingDoors: false, bedUnfold: 1, drawerPull: 1, shadesOn: false },
      alertType: 'info',
      alert: 'Yağmur Altında Dahi Kuru Mutfak: T7’nin yukarı açılan geniş bagaj kapağı doğal bir tente görevi görür! Yatak içeride tamamen açık kalsa bile bagaj altından 68 cm dışarı kayan çekmecede kahvenizi ve yemeğinizi ayakta hazırlayabilirsiniz.',
      pryDetail: {
        clipType: 'Multiflex Yan Ayaklarına Vidalı 700 mm Kilitli Ağır Hizmet Teleskopik Kızaklar + 600×400 Eurobox Modülü.',
        toolAngle: 'Üst araç çubuğundaki "🍳 Mutfak Çekmecesi" butonuyla çekmecenin dışarı kayışını inceleyin.',
        prySteps: [
          '1. Kilitli Teleskopik Raylar: Yokuşta kendi kendine kaymaması için mandallı (lock-in / lock-out) 700 mm ağır hizmet çekmece rayı kullanın.',
          '2. Sol Bölme — Rüzgarlıklı Kamp Ocağı: Kartuşlu (MSF-1a / EN417) çift veya tek gözlü yassı kamp ocağını kaydırmaz yuvaya yerleştirin.',
          '3. Sağ Bölme — 12L Musluklu Su Bidonu & Eurobox: Yemek takımları için 40×30 cm Eurobox kutu ve uçta dışarı taşan musluklu su bidonu kullanın.'
        ],
        dontDo: '⚠️ Gaz Güvenliği: Bütan/propan kamp ocağını ASLA kapalı kabin içinde yakmayın; yalnızca açık bagaj kapağı altında dışarı çekilmiş çekmecede kullanın!',
        videoLabel: '▶ Multivan T7 Heckauszug (Arka Kızaklı Mutfak) ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Multivan+T7+Heckauszug+Campingk%C3%BCche'
      },
      actions: [
        '3D araç çubuğundaki "🍳 Çekmece Açık" kutucuğunu işaretleyerek mutfak modülünü bagaj dışına kaydırın.',
        'Kilitli teleskopik rayların açık konumda mandalla sabitlendiğini doğrulayın.',
        '12L su bidonunu ön uca, rüzgar siperlikli kamp ocağını ve Eurobox erzak kutusunu çekmece tepsisine yerleştirin.'
      ]
    },
    5: {
      tab: '5. Termal Karartma',
      title: '8 Parça Mıknatıslı / Vakumlu 7 Katmanlı Termal Cam Karartma & Havalandırma',
      viewBadge: 'Bakış: 8 Parça Termal Karartma Perdeleri Takılı Gece Kamp Modu',
      pryBadge: 'Tam Mahremiyet + Isı Yalıtımı (Yazın Güneş Kesici, Kışın Isı Koruyucu)',
      cam:     { az: -0.95, el: 0.34, dist: 5.2, tx: 0.15, ty: 0.92, tz: -0.05 },
      clipCam: { az: -1.55, el: 0.18, dist: 1.65, tx: 0.55, ty: 1.38, tz: -0.82 },
      beacon:  [0.55, 1.42, -0.88],
      sceneHooks: { tailgate: false, slidingDoors: false, frontDoors: false, xray: false, bedUnfold: 1, drawerPull: 0, shadesOn: true },
      alertType: 'success',
      alert: 'Tam Karanlık & Sıfır Yoğuşma: 7 katmanlı alüminyum folyolu termal matlar kabini dışarıdan %100 görünmez yapar ve sabah güneşinde aracın ısınmasını önler. Gece temiz hava için ön camlara metal havalandırma ızgarası (Lüftungsgitter) takmayı unutmayın!',
      pryDetail: {
        clipType: 'Kenarları Neodimyum Mıknatıslı / Siyah Vantuzlu T7 Short Özel Kesim 8 Parça Termal Mat + Ön Cam Havalandırma Menfezi.',
        toolAngle: 'Üst araç çubuğundaki "🌑 Termal Perdeler" butonuyla dış ve iç görünümü test edin.',
        prySteps: [
          '1. Yaz / Kış Çift Yönlü Kullanım: Parlak gümüş yüzeyi yazın dışa (güneşi yansıtır), kışın içe (vücut ısısını içeride tutar) gelecek şekilde yerleştirin.',
          '2. Panoramik Cam Tavan İzolasyonu: ZV8 cam tavanlı modelde gece gökyüzünü izlemek istemediğiniz soğuk gecelerde tavan camına da katlanır termal ped tutturabilirsiniz.',
          '3. Taze Hava Menfezi: Sağ ve sol ön kapı camına sıkıştırılan yağmurluklu alüminyum menfez dışarıdan açılmaz ve gece boyu buğulanmayı önler.'
        ],
        dontDo: '⚠️ Saklama İpucu: Siyah vantuzlar kullanıyorsanız gündüz sökerken cam kenarından tırnağını kaldırarak çekin (doğrudan halkadan asılmayın).',
        videoLabel: '▶ Multivan T7 Thermomatten & Havalandırma Menfezi ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Multivan+T7+Thermomatten+L%C3%BCftungsgitter'
      },
      actions: [
        'Ön cam, yan kelebek camlar, ön/sürgülü/arka yan camlar ve bagaj camına 8 parça termal matları yerleştirin.',
        'Gece temiz hava sirkülasyonu için ön kapı camlarına metal kamp havalandırma menfezini oturtun.',
        'İsterseniz Senaryo 2’deki Ambiyans Işığını kısık kehribar (%15) modda açarak kamp odası konforunun tadını çıkarın!'
      ]
    }
  },
  bom: [
    {
      id: 'cmp-multiflex',
      name: 'VW Multivan T7 Uyumlu Ray Kilitli Arka Multiflex Board Platform',
      spec: 'T7 Short (2021+) • 132 × 54 × 69 cm • M10 T-Civatalı Çelik Ayaklar',
      category: 'Kamp & Konfor',
      qty: '1 Takım',
      estPrice: 365,
      currency: '€',
      stepRef: 2,
      desc: 'Zemin raylarına deliksiz bağlanan, katlanmış koltuk sırtlıklarıyla aynı kotta (69 cm) arka yatak köprüsü ve çift katlı bagaj rafı.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=VW+Multivan+T7+Multiflexboard' },
        { label: 'eBay DE Ara', url: 'https://www.ebay.de/sch/i.html?_nkw=VW+Multivan+T7+Multiflexboard' }
      ]
    },
    {
      id: 'cmp-mattress-3fold',
      name: 'VW Multivan T7 3 Parçalı Katlanır Visco Kamp Yatağı (195 × 132 × 8 cm)',
      spec: '5 cm HR35 Sünger + 3 cm Visco • Fermuarlı Yıkanabilir Antrasit Kılıf',
      category: 'Kamp & Konfor',
      qty: '1 Adet',
      estPrice: 215,
      currency: '€',
      stepRef: 3,
      desc: 'Bagajda 65×132×24 cm olarak 3 katlı duran, açıldığında 2. ve 3. sıra koltukların üstünü tamamen düzleyen ortopedik kamp şiltesi.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Klappmatratze+VW+Multivan+T7+Campingbett' },
        { label: 'Trendyol (Özel Ölçü)', url: 'https://www.trendyol.com/sr?q=katlanir+kamp+yatagi+sunger' }
      ]
    },
    {
      id: 'cmp-drawer-slide',
      name: 'Bagaj Kızaklı Çekmece Sistemi (Heckauszug 700 mm • 120 kg Kilitli)',
      spec: 'T7 Ray Montajlı Alüminyum Tepsi + Mandallı Teleskopik Ray Çifti',
      category: 'Kamp & Konfor',
      qty: '1 Set',
      estPrice: 280,
      currency: '€',
      stepRef: 4,
      desc: 'Multiflex ayaklarının arasından 68 cm dışarı kayan, kilitli mandallı bagaj çekmecesi ve mutfak taşıyıcı platform.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Heckauszug+VW+Multivan+T7' },
        { label: 'Ağır Hizmet Ray Ara', url: 'https://www.amazon.de/s?k=Schwerlastauszug+700mm+mit+Verriegelung' }
      ]
    },
    {
      id: 'cmp-thermo-8pc',
      name: 'VW Multivan T7 Short 8 Parça 7-Katmanlı Termal Cam Karartma Seti',
      spec: 'Ön + Yanlar + Bagaj Tam Set • Taşıma Çantalı Isı & Işık Yalıtımı',
      category: 'Kamp & Konfor',
      qty: '1 Set (8 Parça)',
      estPrice: 119,
      currency: '€',
      stepRef: 5,
      desc: 'Aracı tam karanlık uyku kabinine çeviren, yazın sıcağı kışın soğuğu kesen T7 Short birebir kalıp termal mat seti.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Thermomatten+VW+Multivan+T7+Set' },
        { label: 'AliExpress Ara', url: 'https://www.aliexpress.com/w/wholesale-VW-Multivan-T7-thermal-window-blinds.html' }
      ]
    },
    {
      id: 'cmp-vent-grille',
      name: 'Ön Kapı Camı Güvenlikli Metal Kamp Havalandırma Menfezi (Sağ + Sol)',
      spec: 'Siyah Eloksal Alüminyum • Sineklikli & Yağmur Panjurlu (T7 Uyumlu)',
      category: 'Kamp & Konfor',
      qty: '1 Çift',
      estPrice: 74,
      currency: '€',
      stepRef: 5,
      desc: 'Gece uyurken dışarıdan açılamayan, yağmur ve sivrisinek geçirmeyen taze hava sirkülasyon ızgarası.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Frischluftgitter+L%C3%BCftungsgitter+VW+Multivan+T7' }
      ]
    },
    {
      id: 'cmp-stove-water',
      name: 'Rüzgar Siperlikli Yassı Kamp Ocağı + 12L Musluklu Su Bidonu + Eurobox',
      spec: 'Çantalı Gaz Kartuşlu Ocak + BPA-Free Musluklu Bidon + 40×30 Eurobox',
      category: 'Kamp & Konfor',
      qty: '1 Mutfak Seti',
      estPrice: 68,
      currency: '€',
      stepRef: 4,
      desc: 'Kızaklı bagaj çekmecesine tam sığan kompakt dış mekan pişirme ve yıkama istasyonu.',
      links: [
        { label: 'Kamp Ocağı Ara', url: 'https://www.amazon.de/s?k=Gaskocher+Camping+flach+Koffer' },
        { label: '12L Musluklu Bidon', url: 'https://www.amazon.de/s?k=Wasserkanister+12L+mit+Hahn+Camping' }
      ]
    },
    {
      id: 'cmp-tbolts-m10',
      name: 'VW T7 Zemin Rayı Paslanmaz M10 T-Kanal Civata & Yıldız Somun Seti (4’lü)',
      spec: 'A2 Paslanmaz Çelik • VW T7 Bodenschienen Kanal Uyumlu',
      category: 'El Aleti & Sarf',
      qty: '1 Paket (4 Adet)',
      estPrice: 19,
      currency: '€',
      stepRef: 2,
      desc: 'Multiflex ayaklarını, çekmeceyi veya bisiklet/yük halkalarını T7’nin 6 rayına aletsiz sabitleyen özel T-kafa civata takımı.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Nutensteine+M10+VW+Multivan+T7+Bodenschiene' }
      ]
    },
    {
      id: 'cmp-bedding',
      name: 'Çift Kişilik Kompakt Visco Kamp Yastığı (2×) & Antrasit Lastikli Çarşaf',
      spec: '140×200 cm Penye Lastikli Çarşaf + Kılıflı Seyahat Yastıkları',
      category: 'Kamp & Konfor',
      qty: '1 Takım',
      estPrice: 38,
      currency: '€',
      stepRef: 3,
      desc: '195×132 cm katlanır kamp şiltesini tek parça ev yatağı konforuna dönüştüren uyku tekstili.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Campingkissen+Memory+Foam+2er+Set' }
      ]
    }
  ],
  references: [
    {
      group: 'VW Multivan T7 Kamp & Yatak Dönüşüm Kaynakları',
      items: [
        { label: 'Resmi VW Multivan T7 3D İç Mekan Konfigüratörü', url: 'https://www.volkswagen-comerciales.es/es/configurador.html' },
        { label: 'VW Multivan T7 Kamp Yatağı & Arka Çekmece İncelemeleri', url: 'https://www.youtube.com/results?search_query=VW+Multivan+T7+Camper+Ausbau+Bett' }
      ]
    }
  ]
};
