// ============================================================================
// SCENARIO 3: VW Multivan T7 Araç İçi Yatma, Multiflex & Katlanır Kamp Yatağı Modülü
// ============================================================================
window.SCENARIO_CAMPER_BED = {
  id: 'camper-bed',
  badge: 'Kamp & Konfor',
  icon: '🛏️',
  title: 'Araç İçi Katlanır Alüminyum Lata Yatak (Gute-Nacht-Paket) & Mutfak',
  shortTitle: '3. İç Alüminyum Yatak & Mutfak',
  description: 'Bagajda katlı alüminyum merdiven gibi duran 4 parçalı OEM Lattenrost yatak iskeleti (veya Multiflex), 195×132 cm visco şilte ve kızaklı mutfak.',
  difficulty: 'Kolay (Modüler)',
  duration: '20 dk',
  hasGalleryDiagrams: true,
  summaryHtml: '<strong>4 Parçalı Katlanır Alüminyum Lata Yatak (T7 Gute-Nacht-Paket &amp; California):</strong> Bagajda <strong>Dikey Katlı Alüminyum Merdiven Paketi</strong> ↔ Açıldığında Yan Gövde Pimlerine &amp; Katlanır Ayaklara Oturan <strong>195 × 132 cm Latalı Yatak</strong> + Bagaj Altı <strong>68 cm Kızaklı Mutfak Çekmecesi</strong>.',
  legend: [
    { type: 'dot',  color: '#cbd5e1', label: '4-Katlı Alüminyum Lata İskelet' },
    { type: 'dot',  color: '#475569', label: '195×132 cm 3-Katlı Visco Şilte' },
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
    bedFrameMode: 'alu_slat',
    mattressOn: true,
    bedUnfold: 1,
    drawerPull: 0,
    shadesOn: false
  },
  steps: {
    1: {
      tab: '1. Koltuk Düzlemi',
      title: 'Arka Koltukları 90° Katlayarak (Veya Sökerek) Alüminyum Yatak Altı Hazırlığı',
      viewBadge: 'Bakış: 5 Arka Koltuk 90° Katlı + Bagajda Katlı Alüminyum Merdiven İskelet',
      pryBadge: 'Çift Kullanım: Koltuklar Katlıyken Üstte Yatak • Koltuklar Sökükken Dev Bagaj!',
      routeCaption: 'Adım 1 Genel Görünüm: 2. ve 3. sıra koltukların sökülmeden 90° yatırılmasıyla oluşan 69 cm düz yatak destek düzlemi',
      pryCaption: 'Adım 1 Yakın Detay: Koltuk arkası kırmızı katlama halkasının çekilmesi ve alüminyum Bodenschiene ray kilidi kontrolü',
      cam:     { az: -1.56, el: 0.56, dist: 2.85, tx: 0.52, ty: 0.66, tz: 0.0 },
      clipCam: { az: -1.45, el: 0.42, dist: 1.35, tx: 0.85, ty: 0.68, tz: -0.15 },
      beacon:  [0.85, 0.72, 0.0],
      sceneHooks: { slidingDoors: true, tailgate: false, bedFrameMode: 'alu_slat', mattressOn: false, bedUnfold: 0, drawerPull: 0, shadesOn: false },
      alertType: 'success',
      alert: 'VW Multivan T7 & California Esnekliği: Arka koltukları hiç sökmeden 90° öne yatırdığınızda alüminyum lata yatak koltukların hemen üzerinden açılır; isterseniz "🪑 Dizilim → 2 Koltuk (Kargo)" seçerek tüm arka koltukları çıkarıp yatağın altını boydan boya kargo alanı olarak da kullanabilirsiniz!',
      pryDetail: {
        clipType: '6 Zemin Rayı (`Bodenschienen`) Üzerinde Koltuk Hizalama + 5× Arka Koltuk Katlama Halkası.',
        toolAngle: 'Aletsiz! Koltuk arkasındaki kırmızı çekme halkasını çekip sırtlığı öne yatırın; kafalıkları en alt kademeye itin.',
        prySteps: [
          '1. Orta Konsolu Öne Park Etme: Kayar orta konsolu/masayı (`🧭 Konsol`) en öne, sürücü ve yolcu koltuğu arasına (`x = -0.74 m`) kaydırıp kilitleyin.',
          '2. Ray Konumlandırma: 3. sıra koltukları bagajdaki katlı alüminyum merdiven iskeletine ~52 cm alan bırakacak şekilde (`x ≈ 1.42 m`), 2. sıra koltukları ise `x ≈ 0.30 m` noktasına kilitleyin.',
          '3. 90° Katlama: Tüm arka kafalıkları içeri itin ve kırmızı halkaları çekerek 5 sırtlığı da düz masa konumuna indirin (bagajda dikey katlı gümüş alüminyum merdiven iskeletini görün).'
        ],
        dontDo: '⚠️ Denge Kuralı: Yatağı açmadan önce koltuk kızak mandallarının zemin rayına "tık" sesiyle tam kilitlendiğinden emin olun.',
        videoLabel: '▶ VW Multivan T7 Gute-Nacht-Paket Yatak Kurulumu ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Multivan+T7+Gute+Nacht+Paket+Klappbett'
      },
      actions: [
        'Orta kayar konsolu alçak konsol moduna alıp en öne (ön iki koltuk arasına) itin.',
        '2. ve 3. sıra koltuk kafalıklarını en alt konuma bastırın.',
        'Kırmızı sırtlık halkalarını çekerek tüm arka koltukları 90° düz masa konumuna yatırın (`📐 Tüm Arka Katlı`).',
        '3D sahnede 3. sıra arkasında dikey katlanmış gümüş alüminyum merdiven iskeletini (`Aluminium-Lattenrost`) inceleyin.'
      ]
    },
    2: {
      tab: '2. Alüminyum Merdiven İskelet',
      title: 'Bagajda Katlı Alüminyum Merdiven İskelet (OEM Lattenrost) & Yan Gövde Pimleri',
      viewBadge: 'Bakış: Bagajda Dikey Katlı 4 Parçalı Eloksallı Alüminyum Merdiven İskelet',
      pryBadge: '4× Yan Duvar Gövde Pimi (Karosseriebolzen) + Katlanır Teleskopik Ayaklar (Veya Multiflex)',
      routeCaption: 'Adım 2 Genel Görünüm: Bagaj açıldığında 3. sıra arkasında katlanmış alüminyum merdiven formunda duran 4 parçalı OEM Lattenrost iskelet',
      pryCaption: 'Adım 2 Yakın Detay: Yan gövde pimlerine / Bodenschiene zemin raylarına deliksiz kilitlenen eloksallı alüminyum yatak ankrajı',
      cam:     { az: -0.22, el: 0.16, dist: 2.15, tx: 1.82, ty: 0.80, tz: 0.0 },
      clipCam: { az: -0.35, el: 0.18, dist: 0.95, tx: 1.84, ty: 0.68, tz: -0.54 },
      beacon:  [1.85, 0.68, -0.62],
      sceneHooks: { tailgate: true, slidingDoors: false, seatFold: 'upright', bedFrameMode: 'alu_slat', mattressOn: false, bedUnfold: 0, drawerPull: 0, shadesOn: false },
      alertType: 'info',
      alert: 'İşte Bagaj İçinde Gördüğünüz O "Katlı Alüminyum Merdiven"! Günlük kullanımda 7 koltuğun tamamı dikken bile 3. sıra koltukların hemen arkasında dikey akordiyon şeklinde katlı durur; yan duvarlardaki çelik gövde pimlerine oturduğu için koltuklara yük bindirmez!',
      pryDetail: {
        clipType: '4 Bölmeli 20 Basamaklı Eloksallı Alüminyum Lata İskelet (`Aluminium-Lattenrost`) + Yan Duvar Gövde Pimleri (`Karosseriebolzen`) / Zemin Rayı Ankrajı.',
        toolAngle: 'Üst araç çubuğundaki "🪜 İskelet: Alüminyum Lata / 🪵 Multiflex" ve "🛏️ Yatağı Aç / Katla" butonlarıyla her iki sistemi canlı karşılaştırın!',
        prySteps: [
          '1. Dikey Merdiven İstifi (`bedUnfold = 0`): Arka panel yan duvarlardaki fabrika çelik pimlerine kilitlenirken diğer 3 alüminyum çerçeve 3. sıra koltuk sırtlığının arkasına dikey Z-akordiyon şeklinde katlanır.',
          '2. Hava Alan 20 Alüminyum Lata (`Lattenrost`): Ahşap tabladan %45 daha hafiftir ve alüminyum basamaklar arasındaki boşluklar sayesinde şilte alttan sürekli nefes alır (yoğuşma/küf yapmaz).',
          '3. Alternatif Multiflex Modu: Dilerseniz araç çubuğundaki "🪜 İskelet" butonuna tıklayarak klasik M10 ray kilitli ahşap Multiflex platform görünümüne de geçebilirsiniz.'
        ],
        dontDo: '⚠️ Zemin & Yan Trim Kuralı: Aracın taban sacını delmeyin; orijinal C/D sütunu gövde cıvata yuvalarını veya Bodenschienen zemin rayı T-cıvatalarını kullanın.',
        videoLabel: '▶ VW T7 & California Beach Alüminyum Lata Yatak Mekanizması ↗',
        videoUrl: 'https://www.youtube.com/watch?v=pjgHKntV5BQ'
      },
      actions: [
        'Bagaj kapağını açın ve 3. sıra koltuklar dik konumdayken arkada katlı duran gümüş alüminyum merdiven iskeletini inceleyin.',
        '3D araç çubuğundaki "🛏️ Yatağı Aç" butonuna basarak 4 alüminyum çerçevenin akordiyon gibi öne açılışını canlı izleyin!',
        'İsterseniz "🪜 İskelet" butonuyla Alüminyum Lata İskelet ile Klasik Multiflex Tabla arasında geçiş yaparak farkı görün.'
      ]
    },
    3: {
      tab: '3. Aç-Kapa Lata Yatak',
      title: '4 Parçalı Alüminyum Lata İskeleti Öne Açma & 195×132 cm 3 Katlı Visco Şilte',
      viewBadge: 'Bakış: Tam Açılmış 20 Basamaklı Alüminyum Lata İskelet & 3-Katlı Visco Yatak',
      pryBadge: 'Canlı Aç-Kapa: "🦴 Şilteyi Gizle" Butonuyla Alttaki Alüminyum Merdiven İskeleti Görün!',
      routeCaption: 'Adım 3 Genel Görünüm: Katlı koltuklar üzerine boydan boya açılan 4 parçalı alüminyum lata iskelet ve 195×132×8 cm çift kişilik yatak',
      pryCaption: 'Adım 3 Yakın Kesit: 5 cm HR35 destek süngeri + 3 cm Visco konfor katmanı, fermuarlı kılıf ve alttaki hava alan alüminyum lata basamaklar',
      cam:     { az: -1.48, el: 0.58, dist: 2.75, tx: 0.92, ty: 0.72, tz: 0.0 },
      clipCam: { az: -1.22, el: 0.36, dist: 1.38, tx: 0.85, ty: 0.76, tz: -0.22 },
      beacon:  [1.05, 0.78, 0.0],
      sceneHooks: { slidingDoors: true, tailgate: true, seatFold: 'all_flat', bedFrameMode: 'alu_slat', mattressOn: true, bedUnfold: 1, drawerPull: 0, shadesOn: false },
      alertType: 'success',
      alert: '10 Saniyede Akordiyon Aç-Kapa: Alüminyum merdiven iskeleti öne çektiğinizde katlanır teleskopik ön ayakları otomatik olarak zemin rayına iner! Üst araç çubuğundaki "🦴 Şilteyi Gizle" butonuna tıklayarak şilte altındaki 20 basamaklı alüminyum iskeletin açılıp kapanmasını çıplak olarak izleyebilirsiniz.',
      pryDetail: {
        clipType: '4 Parçalı Akordiyon Alüminyum Lattenrost + Katlanır Teleskopik Ön Ayaklar + 3× (65×132×8 cm) HR35/Visco Şilte.',
        toolAngle: 'Üst araç çubuğundaki "🛏️ Yatağı Aç / Katla" ve "🦴 Şilte: Serili / Çıplak Lata" butonlarıyla mekanizmayı canlı test edin!',
        prySteps: [
          '1. Alüminyum İskeleti Öne Çekme: Koltuk sırtlıkları 90° yatıkken bagajdaki katlı alüminyum merdiveni öne çekin; orta ve ön katlanır alüminyum ayaklar `90°` açıyla zemine kilitlenir.',
          '2. Koltuklara Sıfır Ezilme: Tüm ağırlık yan gövde pimlerine ve zemin rayına basan alüminyum teleskopik ayaklara taşındığı için koltuk süngerleri hiç ezilmez.',
          '3. 3 Katlı Visco Şilte Serimi: Üzerine 5 cm HR35 + 3 cm Visco katlanır şilteyi açıp 140×200 cm lastikli çarşafı geçirin.'
        ],
        dontDo: '⚠️ Kilit Kuralı: Yatağa çıkmadan önce ön katlanır teleskopik alüminyum ayakların tam dik (90°) konuma geçtiğinden emin olun.',
        videoLabel: '▶ Multivan T7 Lattenrost & Katlanır Kamp Şiltesi ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=Multivan+T7+Klappbett+Lattenrost+Matratze'
      },
      actions: [
        '3D araç çubuğunda "🦴 Şilteyi Gizle (Çıplak Lata)" butonuna tıklayıp ardından "🛏️ Yatak: Açık / Katlı" butonuyla alüminyum merdivenin açılıp kapanmasını izleyin!',
        'Koltuk dizilimini "2 Koltuk (Kargo)" yaparak koltuklar sökükken bile alüminyum lata yatağın kendi ayakları üzerinde nasıl durduğunu test edin.',
        'Şilteyi tekrar aktif edip yastık ve battaniyeli tam kamp kurulumunu doğrulayın.'
      ]
    },
    4: {
      tab: '4. Bagaj Mutfak',
      title: 'Multiflex Altı 68 cm Kızaklı Bagaj Çekmecesi, Kamp Ocağı & 12L Su Modülü',
      viewBadge: 'Bakış: Açık Bagaj Kapağı Altında Dışarı Kayan Kamp Mutfağı & Eurobox',
      pryBadge: '120 kg Kilitli Teleskopik Ray + Çift Gözlü Kartuşlu Ocak + 12L Musluklu Bidon',
      routeCaption: 'Adım 4 Genel Görünüm: Açık bagaj kapağı tente altında dışarı kayan kızaklı mutfak çekmecesi, ocak, 40×30 Eurobox ve 12L su bidonu',
      pryCaption: 'Adım 4 Yakın Detay: 120 kg teleskopik ray üzerindeki turuncu emniyet kilidi mandalı, kartuşlu ocak kilidi ve musluklu bidon çıkışı',
      cam:     { az: -0.44, el: 0.26, dist: 2.35, tx: 2.18, ty: 0.62, tz: -0.05 },
      clipCam: { az: -0.36, el: 0.24, dist: 1.18, tx: 2.42, ty: 0.52, tz: -0.05 },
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
      routeCaption: 'Adım 5 Genel Görünüm: 8 parça mıknatıslı kapitone termal karartma matları ve ön kapı havalandırma menfezi takılı gece kamp modu',
      pryCaption: 'Adım 5 Yakın Detay: Ön cam kanalına oturan sineklikli alüminyum AIRvent menfez ve çerçeveye tutunan neodimyum mıknatıslı termal mat',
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
      id: 'cmp-alu-lattenrost',
      name: 'VW Multivan T7 Katlanır Alüminyum Lata Yatak İskeleti + Şilte (Gute-Nacht-Paket / Lattenrost)',
      spec: '4 Parçalı Eloksallı Alüminyum Merdiven İskelet (20 Lata) + Katlanır Ayaklar & Soğuk Sünger Şilte',
      category: 'Kamp & Konfor',
      qty: '1 Tam Sistem',
      estPrice: 1390,
      currency: '€',
      stepRef: 2,
      desc: 'Bagajda 3. sıra koltukların arkasında katlanmış gümüş bir alüminyum merdiven gibi duran, açıldığında koltuklara yük bindirmeden ~200×125 cm hava alan latalı yatak oluşturan yeni nesil T7 / California yatak sistemi (Outdoor-Living 1.390 € / Orijinal VW Gute-Nacht-Paket ~2.868 €).',
      links: [
        { label: 'Outdoor-Living T7 Lattenrost (1.390 €)', url: 'https://outdoor-living.it/produkt/komfortbett-vw-multivan-t7-bettsystem-mit-lattenrost-matratze/' },
        { label: 'Fanello T7 New California Lattenrost', url: 'https://fanello.swiss/collections/schlafen-im-kleinbus' },
        { label: 'The Bullishow T7 Bettsystem', url: 'https://bullishow.com/bullipedia/bettsystem-fuer-vw-t7-multivan-und-multivan-california/' }
      ]
    },
    {
      id: 'cmp-multiflex',
      name: 'VanEssa "Schlafsystem Van" — VW Multivan T7 Katlanır Yatak & Arka Köprü (Şilte Dahil)',
      spec: 'VanEssa Mobilcamping (Almanya) • T7 Kısa Şasi Ray Kilitli Arka Board + Katlanır Comfort Şilte',
      category: 'Kamp & Konfor',
      qty: '1 Tam Sistem',
      estPrice: 1745,
      currency: '€',
      stepRef: 2,
      desc: 'VW Multivan T7’nin yeni MQB zemin raylarına deliksiz kilitlenen arka taşıyıcı platform ve 90° katlanan arka koltukların üzerine açılan 3 parçalı ortopedik şilte seti. (Not: Kendi CNC huş kontrplak + özel sünger DIY imalatınızda ~380 €’ya mal edip fiyatı buradan güncelleyebilirsiniz.)',
      links: [
        { label: 'VanEssa T7 Schlafsystem', url: 'https://vanessa-mobilcamping.de/produkt/schlafsystem-van-vw-multivan-t7/' },
        { label: 'VanEssa Surfer Bölünmüş Yatak', url: 'https://vanessa-mobilcamping.de/produkt/schlafsystem-surfer-geteilt-vw-multivan-t7/' },
        { label: 'QUQUQ BusBox-3 (Yatak+Mutfak)', url: 'https://ququq.info/ququq/busbox-3-en/' }
      ]
    },
    {
      id: 'cmp-drawer-slide',
      name: 'Camptools / VanEssa Riva Bagaj Kızaklı Çekmece (Heckauszug VW T7 Multivan • 65 cm)',
      spec: 'Camptools 65 cm Premium • T7 Bodenschienen Ray Kilitli • Airline Raylı & Çift Kilit Mandallı',
      category: 'Kamp & Konfor',
      qty: '1 Set',
      estPrice: 499,
      currency: '€',
      stepRef: 4,
      desc: 'T7 Multivan (6/7 koltuk) bagaj zemin raylarına deliksiz bağlanan, tam açık ve kapalı konumda kilitlenen ağır hizmet alüminyum kızaklı çekmece (Camptools 499 € / VanEssa Riva 780 €).',
      links: [
        { label: 'Camptools T7 Heckauszug (499 €)', url: 'https://www.camptools.com/products/heckauszug-vw-t7' },
        { label: 'VanEssa Riva T7 (780 €)', url: 'https://vanessa-mobilcamping.de/produkt/vanessa-heckauszug-riva-fuer-vw-multivan-t7/' },
        { label: 'Van Vagabunden T7 Auszug', url: 'https://www.van-vagabunden.de/p/heckauszug-fuer-vw-t7-multivan-und-new-california-beach' }
      ]
    },
    {
      id: 'cmp-thermo-8pc',
      name: 'Project Camper / VanEssa VW T7 Multivan Mıknatıslı Termal Cam Karartma Seti (8 Parça)',
      spec: 'VW T7 Kısa Şasi (Kurzer Überhang) Tam Kalıp • Mıknatıslı Çerçeve Tutuşlu Isı & Işık Yalıtımı',
      category: 'Kamp & Konfor',
      qty: '1 Tam Set',
      estPrice: 230,
      currency: '€',
      stepRef: 5,
      desc: 'T7 Multivan camlarına vantuzsuz/yapıştırmasız oturan tam karanlık termal set: VanEssa Black Edition 8’li set 230 €, el dikimi mıknatıslı Project Camper (Cockpit + Wohnraum) 552 €.',
      links: [
        { label: 'Project Camper T7 Mıknatıslı', url: 'https://www.project-camper.de/shop/magnet-thermomatten-vw-t7' },
        { label: 'VanEssa T7 Black Edition (230 €)', url: 'https://vanessa-mobilcamping.de/produkte/volkswagen/multivan-t7-campingmodule/' }
      ]
    },
    {
      id: 'cmp-vent-grille',
      name: 'Hülsberg AIRvent® Exclusiv Ön Kapı Camı Güvenlikli Havalandırma Menfezi (VW T7 ST)',
      spec: 'Hülsberg Parça No: 114-040 (Sağ + Sol Çift) • Siyah Alüminyum • Sineklikli & Yağmur Panjurlu',
      category: 'Kamp & Konfor',
      qty: '1 Çift',
      estPrice: 119,
      currency: '€',
      stepRef: 5,
      desc: 'VW T7 Multivan (Typ ST, 2021+) ön kapı camlarına özel üretilen, dışarıdan açılamayan hırsızlık korumalı ve sineklikli gece taze hava ızgarası.',
      links: [
        { label: 'Lila-Bus-Shop (Hülsberg T7)', url: 'https://www.lila-bus-shop.de/Lueftungsgitter/Volkswagen/T7-2245/Lueftungsgitter-Fahrerhaus-T7-EXCLUSIV.html' },
        { label: 'SpaceCamper Airvent T7', url: 'https://www.spacecamper-shop.de/de/airvent-konfigurierbar.html' },
        { label: 'Camping Wagner (Reimo T7)', url: 'https://www.campingwagner.de/de/p/reimo-airvent-lueftungsgitter-fuer-vw-t7-breite-ausfuehrung-schiebefenster-rechts_143299' }
      ]
    },
    {
      id: 'cmp-stove-bistro',
      name: 'Campingaz® Camp’Bistro 3 Stopgaz Çantalı Yassı Kamp Ocağı (2200 W)',
      spec: 'CP 250 Kartuşlu • Piezo Çakmaklı • Çift Emniyet Valfli (Stopgaz) & Taşıma Çantalı',
      category: 'Kamp & Konfor',
      qty: '1 Adet',
      estPrice: 29,
      currency: '€',
      stepRef: 4,
      desc: 'Kızaklı bagaj çekmecesindeki 40×30 Eurobox yanına tam oturan, kartuş emniyet kilidine sahip Avrupa standardı yassı kamp ocağı.',
      links: [
        { label: 'Amazon DE (Camp Bistro 3)', url: 'https://www.amazon.de/s?k=Campingaz+Camp+Bistro+3' },
        { label: 'Amazon TR (Çantalı Ocak)', url: 'https://www.amazon.com.tr/s?k=cantali+kamp+ocagi' },
        { label: 'Campingaz Teknik Kılavuz (PDF)', url: 'https://www.campingaz.com/trade/images/SpareParts/db83c6bd-0d87-4d21-9aaf-f90b315174d1/NWL0001299259.pdf' }
      ]
    },
    {
      id: 'cmp-water-eurobox',
      name: 'Hünersdorff 12L Musluklu Su Bidonu (DIN 96) + 2× BAUHAUS Eurobox (40×30×22 cm)',
      spec: 'Gıdaya Uygun HDPE Musluklu Bidon + 21L Gri Kapaklı Endüstriyel Eurobox Kasalar',
      category: 'Kamp & Konfor',
      qty: '1 Mutfak Seti',
      estPrice: 34,
      currency: '€',
      stepRef: 4,
      desc: '65 cm kızaklı çekmece üzerine milimetrik dizilen standart 40×30 cm Eurobox mutfak erzak kasaları ve musluklu temiz su bidonu.',
      links: [
        { label: 'BAUHAUS Eurobox 40×30×22', url: 'https://www.bauhaus.info/euroboxen/bauhaus-eurobox/p/10753175' },
        { label: 'OBI Eurobox 40×30×22', url: 'https://www.obi.de/p/2230951/eurobox-system-box-vollwand-40-cm-x-30-cm-x-22-cm-grau' },
        { label: 'Camping Wagner Su Bidonları', url: 'https://www.campingwagner.de/de/c/wasserkanister/' }
      ]
    },
    {
      id: 'cmp-airlock-hook',
      name: 'VanEssa Bagaj Kapağı Gece Havalandırma Kancası (Airlock — VW T7 Multivan)',
      spec: 'Paslanmaz Çelik Kilit Karşılığı • İçeriden Kilitlenebilir 10 cm Hava Aralığı',
      category: 'El Aleti & Sarf',
      qty: '1 Adet',
      estPrice: 24,
      currency: '€',
      stepRef: 5,
      desc: 'Bagaj kapağını gece ~10 cm aralık bırakıp merkezi kilitle dışarıdan açılmayacak şekilde kilitleyen T7 uyumlu çelik havalandırma aparatı.',
      links: [
        { label: 'VanEssa T7 Aksesuarlar (23,50 €)', url: 'https://vanessa-mobilcamping.de/produkte/volkswagen/multivan-t7-campingmodule/' },
        { label: 'Amazon DE (Heckklappenaufsteller)', url: 'https://www.amazon.de/s?k=Heckklappenaufsteller+Edelstahl+VW+Bus' }
      ]
    },
    {
      id: 'cmp-bedding',
      name: 'Quechua Comfort Yıkanabilir Kamp Yastığı (2×) & 140×200 cm Antrasit Lastikli Çarşaf',
      spec: 'Decathlon Quechua 45×30×13 cm Yastık + Pamuklu Jersey Lastikli Çarşaf',
      category: 'Kamp & Konfor',
      qty: '1 Takım',
      estPrice: 32,
      currency: '€',
      stepRef: 3,
      desc: '3 parçalı katlanır kamp şiltesinin ek yerlerini tek parça yatak hissine kavuşturan lastikli çarşaf ve kompakt seyahat yastıkları.',
      links: [
        { label: 'Decathlon TR (Quechua Yastık)', url: 'https://www.decathlon.com.tr/p/kamp-yastigi-mavi-comfort/_/R-p-308735' },
        { label: 'Decathlon TR Kamp Yatakları', url: 'https://www.decathlon.com.tr/tum-sporlar/kamp/kamp-yataklari-ve-matlar' }
      ]
    }
  ],
  references: [
    {
      group: 'VW Multivan T7 Gerçek Kamp Modülü Üreticileri & İncelemeler',
      items: [
        { label: 'VanEssa Mobilcamping — VW Multivan T7 Modül Kataloğu', url: 'https://vanessa-mobilcamping.de/produkte/volkswagen/multivan-t7-campingmodule/' },
        { label: 'QUQUQ BusBox-3 — VW T7 Multivan Hepsi-Bir-Arada Kamp Kutusu', url: 'https://ququq.info/ququq/busbox-3-en/' },
        { label: 'Project Camper — VW T7 Multivan Mıknatıslı Termal Perdeler', url: 'https://www.project-camper.de/shop/magnet-thermomatten-vw-t7' },
        { label: 'Camptools — VW T7 Multivan Ağır Hizmet Kızaklı Çekmece', url: 'https://www.camptools.com/products/heckauszug-vw-t7' }
      ]
    }
  ]
};
