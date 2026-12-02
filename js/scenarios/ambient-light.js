// ============================================================================
// SCENARIO 2: VW Multivan T7 RGBIC Kabin & Panoramik Cam Tavan Ambiyans Işık Döşeme
// ============================================================================
window.SCENARIO_AMBIENT_LIGHT = {
  id: 'ambient-light',
  badge: 'Ambiyans & Elektrik',
  icon: '💡',
  title: 'Kabin & Cam Tavan RGBIC Ambiyans Işık Döşeme Projesi',
  shortTitle: '2. Işık Döşeme Projesi',
  description: '64-renk akrilik fiber-optik ön göğüs, ön/sürgülü kapı çıtaları, panoramik cam tavan çevre halkası ve koltuk altı ayak aydınlatması.',
  difficulty: 'Orta',
  duration: '90 dk',
  hasGalleryDiagrams: false,
  summaryHtml: '<strong>6 Bölgeli 12V CAN/Bluetooth Ambiyans Sistemi:</strong> Sol Alt Sigorta Kutusu (<strong>SC18 15A Kontak Fuse-Tap</strong>) → Ön Göğüs 1.1 m Akrilik Şerit → Ön Kapı Körükleri (2× 0.75 m) → Sürgülü Kapı Yaylı Pogo-Pin Eşik &amp; Çıta (2× 0.95 m) → Cam Tavan Çift Halka Fiber (<strong>5.2 m</strong>) + 4× Ayak LED.',
  legend: [
    { type: 'line', color: '#0ea5e9', label: 'Akrilik Fiber / COB LED' },
    { type: 'dot',  color: '#f97316', label: 'SC Sigorta & Ana Beyin' },
    { type: 'dot',  color: '#10b981', label: 'Kablosuz Kapı Pogo-Pin' },
    { type: 'dot',  color: '#6366f1', label: '4× Ayak Aydınlatması' }
  ],
  ledPalettes: [
    { id: 'iq_blue',   label: '❄️ IQ.Blue',   hex: '#1ab8ff', rgb: [0.10, 0.72, 1.00, 1.0] },
    { id: 'amber',     label: '🟠 Kehribar',  hex: '#ff8514', rgb: [1.00, 0.52, 0.08, 1.0] },
    { id: 'emerald',   label: '🟢 Zümrüt',    hex: '#1feb85', rgb: [0.12, 0.92, 0.52, 1.0] },
    { id: 'pure_ice',  label: '⚪ Beyaz',     hex: '#ebf5ff', rgb: [0.92, 0.96, 1.00, 1.0] },
    { id: 'crimson',   label: '🔴 Gece Kızıl',hex: '#fa293d', rgb: [0.98, 0.16, 0.24, 1.0] }
  ],
  defaultVehicleState: {
    xray: true,
    pry: true,
    clips: true,
    airbag: false,
    nightMode: true,
    seatPreset: '6_vip',
    seatFold: 'upright'
  },
  steps: {
    1: {
      tab: '1. Mimari & Güç',
      title: 'Sürücü Sol Alt SC Sigorta Kutusu (15A ACC Fuse-Tap) & Ana Kontrolcü Yerleşimi',
      viewBadge: 'Bakış: Sürücü Kokpiti & 6 Bölgeli Ambiyans LED Haritası',
      pryBadge: 'Turuncu Kutu: Sol Alt SC Sigorta Kutusu (Kontakla Açılan 15A Hat)',
      cam:     { az: -1.62, el: 0.44, dist: 3.65, tx: 0.05, ty: 0.88, tz: 0.0 },
      clipCam: { az: -0.25, el: -0.05, dist: 0.78, tx: -1.14, ty: 0.76, tz: 0.76 },
      beacon:  [-1.14, 0.75, 0.78],
      alertType: 'info',
      alert: 'Akü Koruma Kuralı: Ambiyans ana kontrol beynini sürekli 12V (Terminal 30) yerine mutlaka kontak/kapı açılışıyla uyanan Terminal 15 hattına (SC sigorta kutusu Micro2 Fuse-Tap + 5A sigorta) bağlayın; araç kilitlendiğinde akü tüketimi 0 mA olur.',
      pryDetail: {
        clipType: 'Sol Torpido Yan D-Kapağı (3× Geçmeli ABS Tırnak) + Direksiyon Altı SC Sigorta Yuvası + M6 Şase Civatası.',
        toolAngle: 'Sürücü kapısını açıp torpido sol yan D-kapağını mavi yassı levyeyle 15° açıyla kendinize çekerek çıkarın.',
        prySteps: [
          '1. Torpido Sol Yan Kapağı: Sürücü kapısını tam açın (`Ön Kapılar` kutucuğunu işaretleyin). Torpido sol yan kapağını yassı levyeyle tırnaklarından ayırın.',
          '2. Multimetre ile Kontak (ACC) Testi: SC sigorta panelinde kontak kapalıyken 0V, kontak açıkken 12V veren yuvayı doğrulayın ve Micro2 Fuse-Tap aparatını 5A sigortayla takın.',
          '3. Şase (GND) ve Ana Beyin Sabitleme: Siyah şase pabuç ucunu içerideki M6 metal gövde somununa bağlayın; ana Bluetooth kontrol kutusunu Tesa bez bant ve cırt bantla sarsıntısız sabitleyin.'
        ],
        dontDo: '⚠️ Elektrik Kuralı: Kablo sıyırarak (ek yaparak) fabrika tesisatını kesmeyin! Yalnızca sigorta çoklayıcı (Fuse-Tap) ve halka pabuçlu şase bağlantısı kullanın.',
        videoLabel: '▶ VW T7 / MQB Sigorta Kutusu & Ambiyans Mantığı ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Multivan+T7+ambient+lighting+retrofit'
      },
      actions: [
        '3D sahne üstündeki renk yuvarlaklarından istediğiniz ambiyans rengini seçerek 6 bölgenin tamamını önizleyin.',
        'Sürücü kapısını açıp torpido sol yan D-kapağını çıkarın ve SC sigorta kutusuna erişin.',
        'Micro2 Fuse-Tap üzerine 5A koruma sigortasını takıp kontaklı (Terminal 15) hatta yerleştirin.',
        'Ana Bluetooth kontrolcüyü torpido sol iç boşluğuna sabitleyip tüm şeritleri montaj öncesi yerde test edin.'
      ]
    },
    2: {
      tab: '2. Ön Göğüs',
      title: 'Dijital Kokpit Altı 1.1 mm İnce Akrilik Fiber Şerit Montajı (110 cm)',
      viewBadge: 'Bakış: Kabin İçinden Ön Göğüs & Dijital Kokpit Çıtasına Bakış',
      pryBadge: '1.1 mm İnce Kanatlı Akrilik Optik Şerit (Yapıştırıcısız Trim Arası Geçme)',
      cam:     { az: 0.04, el: 0.14, dist: 1.38, tx: -1.12, ty: 0.92, tz: 0.0 },
      clipCam: { az: 0.22, el: 0.08, dist: 0.68, tx: -1.15, ty: 0.94, tz: -0.25 },
      beacon:  [-1.16, 0.955, 0.0],
      alertType: 'success',
      alert: 'Sıfır Yapıştırıcı & Homojen Işık: Noktalı eski LED’ler yerine 1.1 mm etekli (fin) akrilik optik şerit kullanın. Trim derzine plastik spatulayla itilerek sıkışır, iz bırakmadan istenirse geri çıkarılabilir.',
      pryDetail: {
        clipType: 'VW T7 Ön Göğüs Dekor Çıtası (Dark Wood / Sandwick) Alt Derzi — Söküm Gerekmez, 1.2 mm Doğal Derz Boşluğu.',
        toolAngle: 'İnce plastik itme spatulasıyla 30° açıyla trim derzini hafifçe esnetip akrilik şeridin 5 mm’lik şeffaf eteğini içeri sürün.',
        prySteps: [
          '1. Çift Uçlu LED Sürücü (Dual-Emitter): 110 cm’lik orta göğüs hattında uçtan uca eşit parlaklık için şeridin her iki ucuna da RGBIC LED modülü takın.',
          '2. Sol Havalandırma → Multimedya Altı → Sağ Yolcu Çıtası: Sol D-kapaktan kabloyu içeri alıp spatulayla dekor çıtasının alt derzine milim milim oturtun.',
          '3. Köşe Dönüşleri: Akrilik optik şeridi asla 90° keskin katlamayın (ışık kırılır); en az 2.5 cm yarıçaplı yumuşak kavisle torpido içine döndürün.'
        ],
        dontDo: '⚠️ Montaj Kuralı: Göğüs çıtasına Japon yapıştırıcısı (siyanoakrilat) sürmeyin — plastik üzerinde beyaz buhar lekesi bırakır!',
        videoLabel: '▶ Akrilik Optik Göğüs Şeridi Uygulaması ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=acrylic+ambient+light+strip+dashboard+install'
      },
      actions: [
        '110 cm akrilik şeridi ön göğüs dekor çıtası boyunca ölçüp fazlalığı kesim işaretinden dik açıyla kesin.',
        'İnce plastik spatulayla dekor çıtası alt derzine şeridin şeffaf eteğini boydan boya oturtun.',
        'Sol ve sağ uçlardaki LED kapsüllerini torpido yan kapaklarından içeri çekip Tesa bantla sarın.',
        'Ana kontrolcüye bağlayıp gündüz parlaklığında homojen ışık dağılımını doğrulayın.'
      ]
    },
    3: {
      tab: '3. Ön Kapılar',
      title: 'Sol & Sağ Ön Kapı İç Trim Şeritleri + Alt Kablosuz Sub-Kontrolcüler',
      viewBadge: 'Bakış: Açık Ön Kapı İç Trim Çıtaları & Kapı Körüğü Geçişi',
      pryBadge: '4× Alt Kapı Klipsi + A-Sütunu Kauçuk Körük Veya Kapı İçi ACC Hattı',
      cam:     { az: -0.78, el: 0.22, dist: 1.95, tx: -0.62, ty: 0.85, tz: -0.55 },
      clipCam: { az: -1.15, el: 0.08, dist: 0.85, tx: -0.60, ty: 0.90, tz: -0.82 },
      beacon:  [-0.58, 0.93, -0.88],
      sceneHooks: { frontDoors: true },
      alertType: 'info',
      alert: 'Kablosuz Sub-Kontrolcü Kolaylığı: Yeni nesil 1-in-6 Bluetooth/RF kitlerde ön kapıların içine kablo çekmek için A-sütunu Molex soketini delmenize gerek kalmaz! Kapı içindeki cam modülü 12V hattından beslenen mini RF alt kontrolcü ana beyinle kablosuz senkron çalışır.',
      pryDetail: {
        clipType: 'Ön Kapı İç Kartı Dekor Çıtası Derzi + Kapı Altı T30 Torx Vida & Geçmeli Kapı Klipsleri.',
        toolAngle: 'Üst dekor çıtasında sökümsüz spatula; alt kapı kontrolcüsü için kolçak altı T30 vida + plastik çatal levye.',
        prySteps: [
          '1. 75 cm Kapı Dekor Şeridi: Sağ ve sol ön kapı dekor çıtasının (`y = 0.93 m`) alt derzine 75 cm akrilik şeridi spatulayla oturtun.',
          '2. Kapı İçi RF Sub-Kontrolcü: Şerit ucunu kapı triminin ön boşluğundan içeri alıp mini alt kontrolcüye bağlayın.',
          '3. Kapı Altı Karşılama / Cep Aydınlatması: İkinci çıkışı kapı alt şişe gözüne takarak kapı açıldığında yeri/cebi aydınlatmasını sağlayın.'
        ],
        dontDo: '⚠️ Su Yalıtım Kuralı: Kapı iç sacındaki su sızdırmazlık membranını yırtmayın; kablo geçişini mevcut klips/sünger kanalından yapın.',
        videoLabel: '▶ Kapı İçi Kablosuz Sub-Kontrolcü Montajı ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=wireless+sub+controller+door+ambient+light'
      },
      actions: [
        '3D sahnede "Ön Kapılar" kutucuğunun açık olduğundan emin olup kapı iç trimlerindeki ışıklı çıtaları inceleyin.',
        'Sol ve sağ ön kapı dekor çıtalarına 75 cm akrilik optik şeritleri spatulayla yerleştirin.',
        'Kapı içi mini RF alt kontrolcüleri cam modülü 12V beslemesine soket-sokete (Y-adaptör ile) bağlayın.',
        'Kapıları açıp kapatarak hiçbir kablonun menteşe veya cam kızaklarına değmediğini doğrulayın.'
      ]
    },
    4: {
      tab: '4. Sürgülü Kapılar',
      title: 'Çift Sürgülü Kapı Yaylı Pogo-Pin Kontak & Eşik Basamak Aydınlatması',
      viewBadge: 'Bakış: 2 Kademeli Sürgülü Kapı Eşik & B-Sütunu Pogo-Pin Geçişi',
      pryBadge: 'Sürgülü Kapıda Kablo Zinciri Yerine B-Sütunu 2-Pin Yaylı Kontak + Eşik LED',
      cam:     { az: -1.35, el: 0.28, dist: 2.05, tx: 0.45, ty: 0.72, tz: -0.60 },
      clipCam: { az: -1.48, el: 0.16, dist: 0.86, tx: 0.48, ty: 0.36, tz: -0.86 },
      beacon:  [0.52, 0.33, -0.88],
      sceneHooks: { slidingDoors: true },
      alertType: 'warning',
      alert: 'Sürgülü Kapı Hareketi: Sürgülü kapılar dışa 5.8 cm açılıp 76 cm geriye kaydığı için sabit kablo çekilemez! Eşik basamak aydınlatmasını sabit gövde eşiğine, kapı içi şeridi ise B-sütunu 2-pin yaylı temas pimi (pogo-pin) üzerinden besleyin.',
      pryDetail: {
        clipType: 'Alt Sürgülü Kapı Basamak Kaplaması (4× Dikey Klips) + B-Sütunu 2-Pin Yaylı Pogo-Pin Temas Plakası.',
        toolAngle: 'Basamak krom çıtasının yanından plastik geniş levyeyle dikey yukarı kaldırarak kablo kanalına erişin.',
        prySteps: [
          '1. Eşik Basamak COB Şeritleri: Sağ ve sol sürgülü kapı alt basamak tavanına (`x = 0.08..0.96 m`) IP67 silikonlu COB LED şerit yapıştırın.',
          '2. B-Sütunu Pogo-Pin: Kapı kapandığında temas eden 2-pin yaylı pirinç kontak çiftini B-sütunu iç yüzüne hizalayın (kapı kapalıyken kapı çıtası yanar, kapı açıldığında alt basamak parlar!).'
        ],
        dontDo: '⚠️ Ray Güvenliği: Alt sürgülü kapı makara yuvasına kesinlikle kablo sarkıtmayın; kabloyu üst plastik basamak kapağının iç tırnaklarına sabitleyin.',
        videoLabel: '▶ Sürgülü Kapı Pogo-Pin Kontak Uygulaması ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=sliding+door+contact+switch+12v+van'
      },
      actions: [
        '3D sahnede "Sürgülü Kapılar" kutucuğunu açıp basamak eşiği ve kapı iç trim ışıklarının konumunu inceleyin.',
        'Alt basamak plastik kapaklarının iç tavanına 85 cm IP67 silikonlu COB LED şeritleri 3M VHB ile yapıştırın.',
        'Kabloları ön eşik kanalından geçirerek ana kontrolcünün 3. kanalına bağlayın.'
      ]
    },
    5: {
      tab: '5. Cam Tavan Halo',
      title: '2 Bölmeli Panoramik Cam Tavan (ZV8) Çevre Fiber-Optik Işık Halkası',
      viewBadge: 'Bakış: Kabin İçinden Panoramik Cam Tavan Çift Halka Ambiyansına Bakış',
      pryBadge: 'Sökümsüz İç Dudak Kanalı: Ön & Arka Cam Tavan Çevresi (5.2 m Akrilik/COB)',
      cam:     { az: -1.55, el: -0.34, dist: 1.75, tx: 0.35, ty: 1.68, tz: 0.0 },
      clipCam: { az: -1.10, el: -0.22, dist: 0.82, tx: 0.04, ty: 1.78, tz: -0.42 },
      beacon:  [0.04, 1.82, -0.52],
      alertType: 'success',
      alert: 'VIP Lounge Etkisi: T7’nin 2 parçalı panoramik cam tavanının iç döşeme çerçevesinde cam kasasıyla kumaş döşeme arasında 4 mm’lik gizli iç dudak bulunur. Bu kanala döşenen difüzörlü şerit gece cam tavanda büyüleyici bir yansıma oluşturur.',
      pryDetail: {
        clipType: 'Panoramik Cam Tavan İç Döşeme Çerçevesi Esnek Dudağı (Perde Airbag’e Hiç Yaklaşmaz — Tavan Ortasındadır!).',
        toolAngle: 'Parmak ucu veya yuvarlak kenarlı naylon spatulayla şeridi cam kasası iç dudağına nazikçe oturtun.',
        prySteps: [
          '1. Besleme Hattı: Sol A-sütunu üstünden (veya tavan okuma konsolundan) 4 damarlı ince RGBIC kablosunu ön cam tavan ön-sol köşesine getirin.',
          '2. Ön ve Arka Cam Tavan Çevresi: 5 mm ultra-ince yan-ışımalı silikon COB/akrilik şeridi önce ön cam tavanın, ardından orta köprüden geçerek arka cam tavanın iç çerçevesine dolandırın.',
          '3. Köşe Kavisleri: Tavanın 4 yuvarlak köşesinde silikon şeridin esnek yapısıyla kavisleri pürüzsüz dönün.'
        ],
        dontDo: '⚠️ Temizlik Kuralı: Cam tavan açık gri döşemesine dokunmadan önce beyaz nitril/pamuk eldiven takın — tavan kumaşı leke tutmaz kalır.',
        videoLabel: '▶ Panoramik Cam Tavan Ambiyans LED Örneği ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=panoramic+sunroof+ambient+light+strip'
      },
      actions: [
        'Beyaz montaj eldiveni takıp 5.2 m silikon difüzörlü şeridi ön ve arka cam tavan iç çerçevesinde prova edin.',
        'Besleme kablosunu sürücü A-sütunu içinden (airbag arkasından) ön cam tavan köşesine ulaştırın.',
        'Şeridi ön cam tavan çevresine ve orta köprü üzerinden arka cam tavan çevresine kesintisiz yerleştirin.',
        'Gece modunda cam üzerindeki yansımayı kontrol edip parlamayı uygulama üzerinden %35–50 seviyesine ayarlayın.'
      ]
    },
    6: {
      tab: '6. Ayak & Senkron',
      title: '1. ve 2. Sıra Koltuk Altı Ayak Aydınlatmaları & Uygulama Kalibrasyonu',
      viewBadge: 'Bakış: 6 Raylı Zemin & 4× Koltuk Altı Ayak Aydınlatma Modülleri',
      pryBadge: '4× Su Geçirmez Ayak LED Modülü + Kayar Koltuk Payı Kontrolü',
      cam:     { az: -1.42, el: 0.52, dist: 2.55, tx: 0.15, ty: 0.58, tz: 0.0 },
      clipCam: { az: -1.25, el: 0.34, dist: 1.05, tx: -0.45, ty: 0.42, tz: -0.48 },
      beacon:  [-0.55, 0.36, -0.48],
      sceneHooks: { slidingDoors: true, frontDoors: true },
      alertType: 'success',
      alert: 'Ray Hareket Payı: Ön koltukların altına yapıştırılan 2. sıra ayak aydınlatmalarında koltuk ileri-geri ray hareketi için ~20 cm spiral esnek kablo payı bırakın; 2. sıra modüler koltukların kendisine kablo bağlamayın (koltuklar sökülebilir kalmalıdır!).',
      pryDetail: {
        clipType: 'Torpido Altı Fabrika Ayak Aydınlatma Yuvaları (Ön 2×) + Ön Koltuk Alt Kızak Demiri (Arka 2×).',
        toolAngle: 'Cırt bant (Velcro) + plastik kablo bağı (zip-tie) ile delme/kesme olmadan sabitleme.',
        prySteps: [
          '1. Ön 2× Ayak LED’i: Sürücü pedalları üstü ve yolcu torpido altındaki fabrika yuvalarına LED modüllerini oturtun.',
          '2. 2. Sıra 2× Ayak LED’i: Modülleri 2. sıra koltuklara DEĞİL, sürücü ve ön yolcu koltuklarının arka alt demirine arkaya bakacak şekilde sabitleyin — böylece 2. sıra koltukları rayda kaydırsanız veya çıkarsanız bile kablo kopmaz!',
          '3. Uygulama Bölge Ayarı: Bluetooth uygulamasından üst göğüs/tavan rengi ile alt ayak aydınlatması parlaklığını (%25 sürüş konforu) ayrı ayrı kaydedin.'
        ],
        dontDo: '⚠️ Koltuk Rayı Kuralı: 6 zemin rayının (`Bodenschienen`) alüminyum kanal içine asla kablo sokmayın; ön koltuk altından orta konsol halı altından geçirin.',
        videoLabel: '▶ Ayak Aydınlatması Kablo Gizleme Tekniği ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=car+footwell+ambient+light+under+seat+routing'
      },
      actions: [
        'Ön sürücü ve yolcu torpido altına 2 adet LED modülünü sabitleyin.',
        'Diğer 2 LED modülünü ön koltukların arka alt çerçevesine (2. sıraya bakacak şekilde) 20 cm ray payıyla bağlayın.',
        'Tüm kabloları Tesa 51608 bez bantla sarıp halı eteklerinin altına gizleyin.',
        'Kontağı açıp 5 farklı renk temasını (IQ.Blue, Kehribar, Zümrüt, Kutup Beyazı, Gece Kızıl) test edin!'
      ]
    }
  },
  bom: [
    {
      id: 'amb-kit-18in1',
      name: '64-Renk RGBIC Symphony Akrilik Fiber-Optik Ambiyans Seti (18-in-1)',
      spec: '1× 110cm Göğüs + 4× 75cm Kapı + 4× Ayak LED + Kablosuz RF Alt Beyinler',
      category: 'Ana Donanım',
      qty: '1 Tam Set',
      estPrice: 89,
      currency: '€',
      stepRef: 2,
      desc: '1.1 mm ince etekli homojen akrilik optik şeritler, ana Bluetooth beyin ve kapılara kablo çekmeden senkron çalışan 4 adet mini RF sub-kontrolcü.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Symphony+Acrylic+Ambient+Light+18+in+1+Car' },
        { label: 'AliExpress Ara', url: 'https://www.aliexpress.com/w/wholesale-symphony-acrylic-ambient-light-18-in-1.html' }
      ]
    },
    {
      id: 'amb-pano-cob',
      name: 'Panoramik Cam Tavan 5.5 m Yan-Işımalı Silikon Difüzörlü RGBIC Şerit',
      spec: '5 mm Ultra-İnce Silikon Tüp • 12V WS2811 / Symphony Uyumlu (5.5 m)',
      category: 'Ana Donanım',
      qty: '1 Rulo (5.5m)',
      estPrice: 34,
      currency: '€',
      stepRef: 5,
      desc: 'T7’nin 2 bölmeli panoramik cam tavan çerçevesinin 4 mm iç dudağına noktasız homojen ışık halkası oluşturan esnek silikon difüzör şerit.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=panoramic+sunroof+ambient+light+strip+5m' },
        { label: 'AliExpress Ara', url: 'https://www.aliexpress.com/w/wholesale-panoramic-sunroof-ambient-led-strip.html' }
      ]
    },
    {
      id: 'amb-sill-cob',
      name: 'Sürgülü Kapı Basamak Eşiği IP67 Su Geçirmez COB LED Şerit (2× 90 cm)',
      spec: '12V IP67 Silikon Kaplı COB LED • 3M VHB Sırtlı',
      category: 'Ana Donanım',
      qty: '1 Çift',
      estPrice: 18,
      currency: '€',
      stepRef: 4,
      desc: 'Sağ ve sol sürgülü kapı açıldığında basamak eşiğini boydan boya aydınlatan suya ve toza dayanıklı karşılama şeritleri.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=12V+COB+LED+Strip+IP67+Warm+White+RGB' }
      ]
    },
    {
      id: 'amb-pogo-pin',
      name: 'Sürgülü Kapı 2-Pin / 3-Pin Yaylı Pirinç Kontak Anahtarı (Pogo-Pin)',
      spec: '12V Van Sliding Door Brass Contact Switch • 2 Çift',
      category: 'Kablo & Elektrik',
      qty: '2 Adet',
      estPrice: 14,
      currency: '€',
      stepRef: 4,
      desc: 'Sürgülü kapı iç çıtasına hareketli kablo çekmeden B-sütunu üzerinden güvenli 12V güç aktaran yaylı kontak takımı.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Schiebet%C3%BCr+Kontakt+12V+Transporter' },
        { label: 'AliExpress Ara', url: 'https://www.aliexpress.com/w/wholesale-sliding-door-contact-switch-van.html' }
      ]
    },
    {
      id: 'amb-fusetap',
      name: 'Micro2 & Mini Sigorta Çoklayıcı (Fuse-Tap) + 5A Bıçak Sigorta Seti',
      spec: '12V Add-A-Circuit Fuse Tap + M6 Şase Pabuçlu Kablo',
      category: 'Kablo & Elektrik',
      qty: '1 Set',
      estPrice: 9,
      currency: '€',
      stepRef: 1,
      desc: 'Fabrika kablosunu kesmeden SC sigorta panelinden kontaklı 12V (ACC) besleme almaya yarayan tak-çalıştır sigorta adaptörü.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Micro2+Mini+Stromdieb+Sicherungshalter+Set' },
        { label: 'Trendyol Ara', url: 'https://www.trendyol.com/sr?q=oto+sigorta+coklayici+fuse+tap' }
      ]
    },
    {
      id: 'amb-tesa-51608',
      name: 'Tesa 51608 Tüylü Akustik Bez Bant (2 Rulo)',
      spec: '19 mm × 15 m • Kapı İçi ve Torpido Kablo Yalıtımı',
      category: 'El Aleti & Sarf',
      qty: '2 Rulo',
      estPrice: 12,
      currency: '€',
      stepRef: 1,
      desc: 'Tüm alt kontrolcüleri ve kablo eklerini fabrika kablo demeti görünümünde ve sıfır sesle yalıtmak için.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Tesa+51608+2er+Pack' }
      ]
    },
    {
      id: 'amb-gloves-spatula',
      name: 'İnce Trim Spatulası + Beyaz Pamuk/Nitril Tavan Eldiveni',
      spec: '0.8 mm Esnek Plastik Spatula + Leke Önleyici Eldiven',
      category: 'El Aleti & Sarf',
      qty: '1 Set',
      estPrice: 8,
      currency: '€',
      stepRef: 5,
      desc: 'Akrilik şeridi göğüs derzine çizmeden oturtmak ve cam tavan açık gri kumaşını tertemiz tutmak için.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Kunststoffspachtel+Zierleisten+Baumwollhandschuhe' }
      ]
    },
    {
      id: 'amb-multimeter',
      name: 'Dijital Oto Multimetre / 12V Faz Kalemi',
      spec: 'DC 12V Kontak (ACC) vs Sürekli (B+) Sigorta Testi',
      category: 'El Aleti & Sarf',
      qty: '1 Adet',
      estPrice: 15,
      currency: '€',
      stepRef: 1,
      desc: 'SC sigorta kutusunda kontak kapandığında elektriği kesilen doğru sigorta yuvasını 10 saniyede bulmak için.',
      links: [
        { label: 'Amazon Ara', url: 'https://www.amazon.de/s?k=Digital+Multimeter+KFZ+12V' }
      ]
    }
  ],
  references: [
    {
      group: 'Ambiyans Aydınlatma & Elektrik Rehberleri',
      items: [
        { label: 'Akrilik Fiber-Optik Göğüs & Kapı Montaj Tekniği', url: 'https://www.youtube.com/results?search_query=symphony+acrylic+ambient+lighting+installation' },
        { label: 'Fuse-Tap (Sigorta Çoklayıcı) Doğru Yön & Amper Seçimi', url: 'https://www.youtube.com/results?search_query=how+to+wire+fuse+tap+correctly+car' }
      ]
    }
  ]
};
