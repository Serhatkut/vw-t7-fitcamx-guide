// ============================================================================
// SCENARIO 1: Fitcamx HD2-D1130 4K Ön & Arka Kamera Gizli Kablo & Klips Rehberi
// ============================================================================
window.SCENARIO_FITCAMX = {
  id: 'fitcamx',
  badge: 'Kamera & Güvenlik',
  icon: '📹',
  title: 'Fitcamx 4K Ön & Arka Kamera (HD2-D1130)',
  shortTitle: '1. Fitcamx 4K Kamera',
  description: 'OEM ayna kapağına entegre 4K ön kamera, yağmur sensörü Y-kablosu ve perde airbag üstünden bagaj camına 5.5 m gizli hat.',
  difficulty: 'Kolay–Orta',
  duration: '45 dk',
  hasGalleryDiagrams: true,
  summaryHtml: '<strong>5.5 m Kablo Metrajı (Cam Tavanlı T7 • Yolcu / RHS Yan Kanalı):</strong> Orta HD2-D1130 → Sağ Üst Ön Cam (<strong>0.85 m</strong>) → Üst A-Sütunu 2-Kademe Klips &amp; Airbag Üstü → Cam Tavan Dışı Sağ Yan Kanal (<strong>3.15 m</strong>) → Arka Tavan V-Klips Şeridi (<strong>0.90 m</strong>) + U-Pay (<strong>0.15 m</strong>) = <strong>5.05 m</strong> (<span style="color:#15803d;font-weight:700;">~45 cm yedek pay</span>)',
  legend: [
    { type: 'line', color: '#16a34a', label: '5.5 m Kamera Kablosu' },
    { type: 'dot',  color: '#ef4444', label: 'Perde Airbag' },
    { type: 'dot',  color: '#0891b2', label: 'Sökülen Trim' },
    { type: 'dot',  color: '#f59e0b', label: 'Klips & Levye' }
  ],
  defaultVehicleState: {
    xray: false,
    pry: true,
    clips: true,
    airbag: true,
    nightMode: false,
    seatPreset: '7_std',
    seatFold: 'upright'
  },
  steps: {
    1: {
      tab: '1. Hazırlık',
      title: 'Cam Tavanlı T7 — Yolcu Tarafı (RHS) Yan Tavan Rotası, 3D Klipsler & Ön Test',
      viewBadge: 'Bakış: Sağ-Ön Dış (2 Bölmeli Cam Tavan & Yolcu Tarafı / RHS)',
      pryBadge: 'Mavi Trim & Sarı Halkalar: 4 Söküm Bölgesi + 3D Klips Noktaları',
      routeCaption: 'Adım 1 Genel Bakış: Sol direksiyon Cam Tavanlı T7 Short — %100 Yolcu Tarafı (Sağ) Yan Tavan Kanalı (~5.05 m / ~45 cm yedek)',
      pryCaption: 'Adım 1 Levye Tekniği: Mavi plastik levye uçları, Tesa tüylü bez bant ve 15°–20° yatay tavan açısı (✓ Doğru vs ✕ Yanlış)',
      cam:     { az: -2.22, el: 0.38, dist: 6.4, tx: 0.05, ty: 0.96, tz: -0.05 },
      clipCam: { az: -1.96, el: 0.62, dist: 3.55, tx: 0.32, ty: 1.66, tz: -0.28 },
      beacon:  [-1.22, 1.70, 0.0],
      alertType: 'success',
      alert: 'Cam Tavanlı (ZV8) T7 Avantajı: 2 bölmeli panoramik cam tavanın sağ dış kenarındaki dar tavan döşemesi kanalı (cantrail) kapı fitiline çok yakındır. 6 adımın tamamı bu SAĞ (RHS) yan tavan kanalından ilerler (~5.05 m kullanılır, ~45 cm pay kalır).',
      pryDetail: {
        clipType: '4 Noktalı Minimal Söküm: (1) U-yaka + 4 yan tırnaklı / 2 ön kızaklı HD2-D1130 kapak, (2) Yolcu A-sütunu üst 2-kademeli metal airbag klipsi, (3) Kapı üstü sac flanş EPDM fitilleri + B-sütunu üst dudağı, (4) 4× yaylı çelik V-klipsli arka tavan şeridi.',
        toolAngle: 'Kutudan çıkan çift uçlu mavi naylon (POM) levye: İnce/yassı küt uç kablo itmek için (15°–20° sığ açı); kıvrık çatal kaldıraç ucu klips kulesi yanından dik esnetmek için (3D sahnede "🔩 Klipse Yaklaş" ile inceleyin).',
        prySteps: [
          'Başlamadan önce ellerinizi silin: Açık gri VW T7 cam tavan çevre döşemesine kapı fitili içindeki siyah yapışkan mastik bulaşmaması için mikrofiber bez bulundurun.',
          'Tavan döşemesine kablo iterken mavi levyenin GENİŞ YASSI KÜT UCUNU cama paralel 15°–20° sığ açıyla kullanın; yan döşeme kenarını asla 1.5–2 cm’den fazla aşağı bükmeyin.',
          'Klips açarken levyeyi plastik trimin ortasına değil, 3D modelde sarı halkayla işaretlenen klips kulesinin tam yanına yerleştirip kontrollü esnetin.',
          'Tıkırtıyı sıfırlamak için tavan içinde kalan Y-kablo soketini ve arkadaki ~45 cm yedek kablo sargısını mutlaka Tesa tüylü bez bantla sarın.'
        ],
        dontDo: '⚠️ Kırmama Kuralı: Kesinlikle metal düz tornavida, bıçak veya 90° dik açıyla sert kanırtma yapmayın — metal uç ABS tırnakları kırar, tavan köpüğünü kalıcı olarak ezer ve perde airbag kılıfını zedeleyebilir.',
        videoLabel: '▶ VW Ön Montaj & Alet Kullanımı ↗',
        videoUrl: 'https://youtu.be/w2bTCTC6uHs'
      },
      actions: [
        'Kontağı KAPATIN, anahtarı uzaklaştırın ve yağmur sensörü soketini sökmeden önce CAN-Bus uyku modu için 5 dakika bekleyin.',
        'MicroSD kartı Fitcamx HD2-D1130 gövdesindeki yuvasına tık sesi gelene kadar takın.',
        'Kabloları gizlemeden önce koltuk üzerinde Y-kabloyu ve 5.5 m arka kabloyu geçici bağlayın; kontağı açıp Fitcamx Wi-Fi uygulamasından ÖN (4K) ve ARKA (1080p) görüntüyü doğrulayıp kontağı tekrar kapatın.',
        'Araç-Gereç sekmesinden mavi plastik trim levyesi, el feneri, Tesa tüylü bez bant, mikrofiber bez ve IPA cam temizleyiciyi hazırlayın.'
      ]
    },
    2: {
      tab: '2. Ön Cam',
      title: 'OEM Geniş HD2-D1130 Ayna Kapağını Kırmadan Sökme & Y-Kablo Montajı',
      viewBadge: 'Bakış: Kabin İçinden Çerçevesiz Dikiz Aynası & HD2-D1130 Kapağa Bakış',
      pryBadge: 'Mavi Trim: U-Yaka + 4 Yan Tırnak + 56° Ön Kızak Kancalı HD2-D1130 Kapak',
      routeCaption: 'Adım 2 İç Kabin Ön Cam: OEM HD2-D1130 kapak sökümü, sağdaki 3-pin yağmur sensörü Y-kablosu ve sağa üst tavan geçişi',
      pryCaption: 'Adım 2 İç Kabin Söküm Detayı: Ayna yakasını çıkarma, 56° iç cama paralel aşağı kaydırma ve 3-pin mandallı soket',
      cam:     { az: -0.42, el: -0.15, dist: 0.98, tx: -1.23, ty: 1.63, tz: -0.06 },
      clipCam: { az: -0.58, el: -0.11, dist: 0.54, tx: -1.25, ty: 1.64, tz: -0.07 },
      beacon:  [-1.24, 1.65, -0.06],
      alertType: 'info',
      alert: 'Birebir VW Multivan T7 Donanımı: Kapağı çıkardığınızda ortada çerçevesiz ayna ayağı ve gri soğutma kanatçıklı IQ.DRIVE Şerit Takip kamerası, SAĞ tarafta ise 3-pinli Yağmur/Işık Sensörü soketi görünür.',
      pryDetail: {
        clipType: '2 Parçalı Geçmeli ABS Kapak: Dikiz aynası sapını saran küçük U-yaka klipsi + yanlarda 4 adet geçme tırnak ve ön uçta cama paralel kızaklı kancalara sahip geniş HD2-D1130 ana gövde.',
        toolAngle: 'Mavi levyenin İNCE YASSI UCU (~20° açıyla kapak ile siyah seramik cam çerçevesi arasına), ardından iki elle 56° ÖN CAM EĞİMİNE PARALEL AŞAĞI kaydırma.',
        prySteps: [
          '1. Küçük Ayna Yakası: Önce dikiz aynası sapının dibindeki küçük U-şekilli plastik boğaz parçasını başparmaklarınızla hafifçe sıkıp kendinize doğru tık diye ayırın.',
          '2. Yan Tırnakları Kurtarma: Mavi levyenin ince yassı ucunu geniş HD2-D1130 kapağın sağ ve sol yan birleşim çizgisine (~20° açıyla) sokup hafifçe çevirerek yan tırnakları camdaki tabandan kurtarın.',
          '3. 56° Paralel Kaydırma: Yanlar boşa çıkınca kapağı iki elinizle tutup ÖN CAM EĞİMİNE PARALEL ŞEKİLDE AŞAĞI doğru kaydırarak çekin.',
          '4. 3-Pin Yağmur Sensörü Soketi: Gri kanatçıklı Lane Assist kamerasına DOKUNMAYIN. Sağdaki küçük 3-pinli soketin mandalına basarak çıkarın ve Fitcamx Y-kablosunu araya takın.'
        ],
        dontDo: '⚠️ Kırmama Kuralı: Geniş kapağı cama 90° dik açıyla aşağı doğru asılmayın — ön uçtaki kızaklı tırnaklar kırılır! 3-pin yağmur sensörü fişini asla ince kablolarından çekmeyin.',
        videoLabel: '▶ VW Sensör Kapağı & Y-Kablo Videosu ↗',
        videoUrl: 'https://www.youtube.com/watch?v=wexTkn4s9Fw'
      },
      actions: [
        'Yukarıdaki 3 aşamalı teknikle OEM geniş sensör kapağını 56° cam eğimine paralel aşağı kaydırarak çıkarın.',
        'Sağdaki 3-pin yağmur sensörü soketinin mandalına basarak çıkarın, Fitcamx Y-kablosunu fabrika soketi ile sensör arasına "tık" sesi duyana kadar takın.',
        'Y-kablo güç ucunu ve 5.5 m arka kamera kablosunun ön fişini yeni Fitcamx HD2-D1130 kameraya takın.',
        'Fitcamx HD2-D1130 gövdesini 56° yukarı kaydırarak kilitleyin, küçük U-yakayı takın ve arka kabloyu üst cam-tavan boşluğundan SAĞA yönlendirin.'
      ]
    },
    3: {
      tab: '3. A-Sütunu',
      title: 'Üst Ön Cam (Sol → Sağ) & Yolcu Kelebek Camlı Bölünmüş A-Sütunu Üst Klipsi',
      viewBadge: 'Bakış: Kabin İçinden Sağ-Ön Üst A-Sütunu Köşesine Bakış',
      pryBadge: 'Mavi Trim: A-Sütunu SADECE Üst 2-Kademe Çelik Tutuculu Klips (~2.4 cm)',
      routeCaption: 'Adım 3 İç Kabin Üst A-Sütunu: Üst ön camdan sağa geliş ve beyaz perde airbag dirseğinin ÜSTÜNDEN/ARKASINDAN tavan rayına geçiş',
      pryCaption: 'Adım 3 İç Kabin Klips & Airbag Detayı: Kapı fitilini 4 cm indirme, 2 kademeli metal tutuculu VW klipsini ~2 cm aralama ve airbag üstünden geçiş',
      cam:     { az: 0.62, el: -0.12, dist: 1.45, tx: -1.06, ty: 1.71, tz: -0.62 },
      clipCam: { az: 0.76, el: -0.08, dist: 0.56, tx: -1.03, ty: 1.72, tz: -0.77 },
      beacon:  [-1.05, 1.79, -0.76],
      alertType: 'error',
      alert: 'KRİTİK PERDE AİRBAG ADIMI: Kablonuz ön camın en üstünden SOLDAN SAĞA gelir. Yolcu arka A-sütununun SADECE en üst klipsini ~2 cm aralayın ve kabloyu beyaz airbag tüpünün ÜSTÜNDEN / ARKASINDAN geçirin — ASLA airbag önünden geçirmeyin!',
      pryDetail: {
        clipType: 'Üst Ön Cam Boşluğu (4–5 mm Esnek Boşluk) + Yolcu Arka A-Sütunu Üstünde VW 2-Kademeli Metal Airbag Tutuculu (Tether) Çelik Klips.',
        toolAngle: 'Ön cam üstünde mavi yassı uçla nazikçe itme; A-sütunu üst köşesinde önce kapı kauçuk fitilini elle 4 cm çekip DIŞ KENARDAN sadece ~2 cm esnetme.',
        prySteps: [
          '1. Üst Ön Cam Hattı (~0.85 m): Tavan döşemesi ile cam arasında klips yoktur. Parmağınızla veya mavi yassı uçla kabloyu 5 mm içeri iterek sağ köşeye getirin.',
          '2. Önce Kapı Kauçuk Fitili: Sağ ön kapıyı açıp üst köşedeki siyah kauçuk kapı fitilini elinizle 4–5 cm aşağı çekerek A-sütunu triminin gizli dış kenarını açığa çıkarın.',
          '3. Sadece 1. Kademe Klips Açma (~2 cm): Mavi levyeyi bu dış kenardan en üst 3 cm noktasına sokup hafifçe çekin. VW’nin 2 kademeli airbag klipsi ~2 cm güvenli aralık bırakacaktır.',
          '4. Airbag Üstünden Geçiş: El feneriyle içerideki beyaz silindirik perde airbag tüpünü görün ve kabloyu TAM ÜSTÜNDEN / ARKASINDAN Yolcu üst tavan rayına aktarın.'
        ],
        dontDo: '⚠️ Kırmama & Airbag Kuralı: A-sütununu tamamen sökmeye çalışmayın. Kabloyu ASLA beyaz airbag rulosunun önünden/altından çapraz geçirmeyin!',
        videoLabel: '▶ A-Sütunu Klips & Airbag Videosu ↗',
        videoUrl: 'https://www.youtube.com/watch?v=gMm-R-cxjdw'
      },
      actions: [
        'Kabloyu orta Fitcamx kameradan sağa doğru ön cam üst tavan boşluğu içinden (~0.85 m) yolcu üst A-sütunu köşesine gizleyin.',
        'Sağ ön kapı üst kauçuk fitilini köşeden 4 cm aşağı çekin ve yolcu arka A-sütunu triminin SADECE en üst klipsini ~2 cm aralayın.',
        'El feneriyle içeride A-sütunundan tavana dönen beyaz silindirik perde airbag tüpünü net şekilde görün.',
        'Kabloyu beyaz airbag dirseğinin ÜSTÜNDEN ve ARKASINDAN Yolcu Tavan Hattına geçirin ve A-sütunu üst klipsini avuç içinizle kapatın.'
      ]
    },
    4: {
      tab: '4. Tavan Hattı',
      title: 'Cam Tavan Dışı Yolcu Yan Kanalı — İçeriden Bakış (Ön Kapı → Sürgülü Kapı)',
      viewBadge: 'Bakış: Kabin İçinden Cam Tavan Sağ Yan Kanalına Bakış (Ön=Sol, Arka=Sağ)',
      pryBadge: 'Mavi Trim: Sac Flanş EPDM Fitilleri (Elle) & B-Sütunu Üst Dudağı (4 mm)',
      routeCaption: 'Adım 4 İç Kabin Yolcu Tarafı: Ön kapı (Sol) → Dikey B-Sütunu (Orta) → Sağ Sürgülü Kapı (Sağ) boyunca airbag üstünden yatay geçiş',
      pryCaption: 'Adım 4 İç Kabin Söküm Detayı: İçeriden kapı fitilini elle çekme, B-sütunu üst dudağını 4 mm esnetme ve airbag üstünden yatay geçiş',
      cam:     { az: 1.54, el: -0.06, dist: 1.85, tx: 0.28, ty: 1.70, tz: -0.76 },
      clipCam: { az: 1.28, el: -0.11, dist: 0.66, tx: -0.08, ty: 1.74, tz: -0.78 },
      beacon:  [0.28, 1.81, -0.77],
      alertType: 'error',
      alert: 'Cam Tavan Yan Kanalı: Panoramik cam tavan ile kapı sac flanşı arasındaki dar yan döşeme kanalında Sağ Ön Kapı SOLDADIR, dikey B-Sütunu ORTADADIR, Sağ Sürgülü Kapı SAĞDADIR.',
      pryDetail: {
        clipType: 'Boyalı Sac Flanşa Geçmeli EPDM Kauçuk Üst Kapı Fitilleri + Dikey B-Sütunu Üst Plastik Kaplama Esnek Dudağı.',
        toolAngle: 'Kauçuk fitillerde SADECE EL / PARMAK; B-sütunu üst geçişinde mavi levyenin yassı ucuyla üst plastik dudağı sadece 3–4 mm esnetme.',
        prySteps: [
          '1. Kauçuk Fitilleri Elle İndirme: Sağ ön kapıyı ve sağ sürgülü kapıyı açın. Üst tavan kenarındaki siyah EPDM kauçuk fitili elinizle sac flanştan aşağı çekin.',
          '2. Mastik Koruması: Fitil içindeki siyah mastik parmaklarınıza değdiyse açık gri tavan döşemesine dokunmadan silin.',
          '3. Airbag Üstü Fabrika Kanalı (~3.15 m): Yeşil kabloyu siyah fabrika kablo demetinin yanından, beyaz perde airbag ve metal ayaklarının ÜSTÜNDEN ilerletin.',
          '4. B-Sütunu Üst Dudağı: Ortadaki B-sütununu sökmeyin; en üst esnek dudağı 3–4 mm esnetip kabloyu arkasından sürgülü kapı üstüne aktarın.'
        ],
        dontDo: '⚠️ Kırmama & Sürgülü Kapı Kuralı: Tavan döşemesini 2 cm’den fazla aşağı çekmeyin. Fitili geri takarken sürgülü kapı üst makarasının kabloya temas etmediğini doğrulayın.',
        videoLabel: '▶ Kapı Fitili & B-Sütunu Geçiş Videosu ↗',
        videoUrl: 'https://www.youtube.com/watch?v=SypdO4Vgk-c'
      },
      actions: [
        'Yolcu ön kapısı ve yolcu sürgülü kapısı üst kauçuk fitillerini elinizle aşağı çekerek tavan kenarını açın.',
        'Açık gri tavan kenarını sadece 1.5–2 cm esneterek içerideki beyaz perde airbagi ve siyah fabrika kablo demetini görün.',
        'Kabloyu (~3.15 m) kesinlikle beyaz perde airbagin ve metal ayaklarının ÜSTÜNDEN ilerletin.',
        'B-sütunu üst dudağından sürgülü kapı üstüne geçin ve kauçuk fitilleri avuç içiyle sıkıca yerine oturtun.'
      ]
    },
    5: {
      tab: '5. Arka Tavan',
      title: 'Yolcu Arka Tavan Köşesi → Arka Tavan Uç Şeridi (V-Klips Sökümü & 45 cm Sargı)',
      viewBadge: 'Bakış: Kabin İçinden Arka Bagaja Bakış (Yolcu Tarafı / RHS = Sol Üst)',
      pryBadge: 'Mavi Trim: Bagaj Ağzı Üst Enine Tavan Şeridi (4× Yaylı Çelik V-Klips)',
      routeCaption: 'Adım 5 İç Kabin Arka Tavan: Sol üst yolcu rayından geliş, D-sütunu airbag üstü ve iç tavan yuvasında 45 cm sargı',
      pryCaption: 'Adım 5 İç Kabin V-Klips & Sargı Detayı: Yaylı çelik V-klips yanından esnetme ve 45 cm Tesa bantlı sargıyı iç tavan yuvasına gizleme',
      cam:     { az: 2.52, el: -0.08, dist: 1.65, tx: 2.02, ty: 1.72, tz: -0.36 },
      clipCam: { az: 2.56, el: -0.08, dist: 0.68, tx: 2.12, ty: 1.79, tz: -0.36 },
      beacon:  [2.12, 1.81, -0.35],
      alertType: 'warning',
      alert: 'Yön Kontrolü: Yüzünüzü Arka Bagaj Kapağına döndüğünüzde Yolcu Tavan Hattı (RHS) SOL ÜST taraftadır. D-sütunu perde airbag arka ankrajının ÜSTÜNDE kalın.',
      pryDetail: {
        clipType: 'Bagaj Ağzı Üst Kauçuk Fitili + Tavandaki Sac Yuvalara Geçen 4 Adet VW Yaylı Çelik V-Klipsli Arka Enine Tavan Şeridi.',
        toolAngle: 'Önce bagaj üst fitilini elle indirme; ardından mavi levyenin KIVRIK ÇATAL UCUNU tam metal V-klips yuvasının yanına sokup dikey aşağı (2.5 cm) esnetme.',
        prySteps: [
          '1. D-Sütunu Üst Köşe: Kabloyu D-sütunu üst plastik kapağının esnek üst dudağından bagaj ağzı sol-üst köşesine çıkarın.',
          '2. Bagaj Üst Kauçuk Fitili: Bagaj kapağını açın, üst ortadaki siyah bagaj fitilinin 35 cm’lik kısmını elinizle gevşetin.',
          '3. Metal V-Klipsleri Açma: Mavi levyeyi plastik şeridin ortasına değil, TAM KLİPS AYAĞININ YANINA yerleştirip 2.5 cm aralayın.',
          '4. ~45 cm Yedek Kabloyu Tesa Bantla Sarma: Artan ~45 cm kabloyu "8" formunda sarıp Tesa tüylü bez bantla bantlayın ve tavan yuvasına sabitleyin.'
        ],
        dontDo: '⚠️ Kırmama Kuralı: Arka tavan plastik şeridini klipslerden uzak orta kısmından bükmeyin — plastik beyazlama yapar. Her zaman metal V-klipsin tam yanından destekleyin.',
        videoLabel: '▶ Arka Tavan & Kablo Gizleme Videosu ↗',
        videoUrl: 'https://youtu.be/G2XMMWQ43as'
      },
      actions: [
        'D-sütunu perde airbag arka bağlantısının ÜSTÜNDEN bagaj üst köşesine ulaşın.',
        'Bagaj kapağını açın, üst bagaj fitilini gevşetin ve arka enine tavan şeridini V-klips yanlarından 2.5 cm aralayın.',
        'Kabloyu sol-üst yolcu köşesinden tam ÜST-ORTAYA (~0.90 m) taşıyın.',
        'Kalan ~45 cm yedek kabloyu 8 şeklinde sarıp Tesa bez bantla sararak tavan boşluğuna sabitleyin.'
      ]
    },
    6: {
      tab: '6. Bagaj Camı',
      title: 'İç Kabinden Arka Bagaj Camı Üst-Orta Montajı (12–15 cm U-Pay & Rezistans Arası)',
      viewBadge: 'Bakış: Bagaj İçinden Doğrudan Arka Camın İç Yüzeyine Bakış',
      pryBadge: 'Sıfır Söküm: Bagaj İç Plastik Çerçevesini Sökmeyin • 12–15 cm U-Pay Bırakın',
      routeCaption: 'Adım 6 Genel Rota (Kabin İçi): Üst-orta tavan birleşiminden 12–15 cm U-pay ile çıkış ve iç cam yüzeyine montaj',
      pryCaption: 'Adım 6 İç Kabin Detayı: Bagaj kapalı/açık U-halkası esnemesi ve iç camda iki turuncu rezistans teli arasına 3M VHB yapıştırma',
      cam:     { az: 3.14, el: -0.04, dist: 1.65, tx: 2.22, ty: 1.58, tz: 0.0 },
      clipCam: { az: 2.98, el: -0.06, dist: 0.56, tx: 2.26, ty: 1.68, tz: -0.02 },
      beacon:  [2.27, 1.64, 0.0],
      alertType: 'success',
      alert: 'Sıfır Risk & %100 Su Sızdırmaz Bitiş: Kabloyu üst-orta tavan birleşiminden 12–15 cm yumuşak U-halkasıyla çıkarmak, bagaj cam çerçevesini kırma ve körükten su alma riskini tamamen ortadan kaldırır.',
      pryDetail: {
        clipType: 'Bagaj Kapağı Plastik Çerçevesinde SÖKÜM YOK + Arka Tavan V-Klipslerini Kapatma + Cam Üzerinde 3M VHB Bant.',
        toolAngle: 'Söküm aleti kullanılmaz! Arka tavan şeridini avuç içiyle yukarı kilitleyin; kabloyu üst kauçuk fitilin yumuşak sırtından geçirin.',
        prySteps: [
          '1. Üst-Orta Çıkış: Kablo ucunu tam ÜST-ORTADAN çıkarın, V-klipsleri ve bagaj kauçuk fitilini yumuşak dudak üzerinden yerine oturtun.',
          '2. 12–15 cm U-Esneme Payı Testi: Arka kamerayı fişe takın, menteşe boşluğunda 12–15 cm’lik U-halkası bırakın ve bagaj kapağını açıp kapatarak test edin.',
          '3. Rezistans Telleri Arasına 3M VHB Montajı: Camın üst-orta silecek alanını IPA alkolle silin ve gri 3M VHB bandı İKİ TURUNCU REZİSTANS ÇİZGİSİNİN TAM ARASINA 30 sn bastırın.'
        ],
        dontDo: '⚠️ Cam & Rezistans Kuralı: 3M VHB bandı asla turuncu rezistans çizgilerinin ÜZERİNE yapıştırmayın ve silikonlu cam temizleyici kullanmayın.',
        videoLabel: '▶ Arka Cam Montaj & Açı Videosu ↗',
        videoUrl: 'https://www.youtube.com/watch?v=XPULc-c5yIQ'
      },
      actions: [
        'Kablo ucunu arka tavan şeridinin tam ÜST-ORTA noktasından çıkarın, V-klipsleri ve üst bagaj fitilini yerine oturtun.',
        'Arka camın iç üst-orta kısmını IPA alkollü bez ve mikrofiber bezle temizleyin.',
        'Üst menteşe geçişinde 12–15 cm yumuşak U-esneme payı bırakarak arka kameranın fişini takın.',
        '3D modeldeki "Bagajı Aç" kutucuğunu açıp kapatarak kabloda sıfır gerilme olduğunu doğrulayın.',
        'Fitcamx uygulamasında canlı görüntüyü hizalayıp kamerayı İKİ TURUNCU REZİSTANS TELİNİN ARASINA 30 sn bastırarak yapıştırın.'
      ]
    }
  },
  bom: [
    {
      id: 'fcx-cam-dual',
      name: 'FITCAMX 4K Ön + 1080p Arka OEM Kamera Seti (VW Özel Kapak • HD2-D1130)',
      spec: 'FITCAMX VW 4K Dual Cam • 2160p f/1.6 Ön + 1080p Arka (5.5 m Kablo + Yağmur Sensörü Y-Kablo)',
      category: 'Ana Donanım',
      qty: '1 Set',
      estPrice: 179,
      currency: '€',
      stepRef: 2,
      desc: 'VW Multivan T7 (2021–2026) ayna arkası sensör kapağıyla birebir değişen 4K ön + 1080p arka kamera seti. Sipariş sonrası Fitcamx ekibi ayna kapağı fotoğrafınızla HD2-D1130 kalıbını teyit ederek gönderir.',
      links: [
        { label: 'Fitcamx VW Ürün Sayfası', url: 'https://fitcamx.com/products/fitcamx-dash-cam-forvw-volkswagen' },
        { label: 'Fitcamx VW Kataloğu', url: 'https://fitcamx.com/collections/volkswagen' },
        { label: 'Amazon TR', url: 'https://www.amazon.com.tr/s?k=Fitcamx+4K+Volkswagen' }
      ]
    },
    {
      id: 'fcx-sd-card',
      name: 'Samsung PRO Endurance 256 GB U3 V30 MicroSDXC Kart (MB-MJ256KA/EU)',
      spec: 'Model: MB-MJ256KA/EU • 140.160 Saat Döngüsel Kayıt Ömrü • 100 MB/sn',
      category: 'Ana Donanım',
      qty: '1 Adet',
      estPrice: 32,
      currency: '€',
      stepRef: 1,
      desc: 'Standart hafıza kartları sürekli 4K döngüsel araç kaydında 3–6 ayda bozulurken, Samsung PRO Endurance ve Fitcamx U3 kartlar yüksek kabin sıcaklığına (-25°C / +85°C) dayanacak şekilde üretilmiştir.',
      links: [
        { label: 'Samsung Resmi Sayfa', url: 'https://www.samsung.com/uk/memory-storage/memory-card/memory-cardpro-endurance-256gb-mb-mj256ka-eu/' },
        { label: 'Fitcamx SD Kart', url: 'https://fitcamx.com/products/memory-card' },
        { label: 'Amazon TR', url: 'https://www.amazon.com.tr/s?k=MB-MJ256KA' }
      ]
    },
    {
      id: 'fcx-cpl-filter',
      name: 'FITCAMX CPL Polarize Yansıma Önleyici Ön Lens Filtresi (Opsiyonel)',
      spec: 'FITCAMX Anti-Glare CPL-4K • Döner Polarize Halka • 3M Çerçeve',
      category: 'Ana Donanım',
      qty: '1 Adet',
      estPrice: 19,
      currency: '€',
      stepRef: 2,
      desc: 'T7’nin derin ve yatık (56°) ön camında güneşli günlerde oluşan torpido üstü yansımasını keserek plaka okunurluğunu belirgin artırır.',
      links: [
        { label: 'Fitcamx CPL Ürün Sayfası', url: 'https://fitcamx.com/products/fitcamx-cpl-filter-anti-glare-circular-polarizing-lens' },
        { label: 'Amazon DE', url: 'https://www.amazon.de/s?k=FITCAMX+CPL+Filter' }
      ]
    },
    {
      id: 'fcx-hardwire-kit',
      name: 'FITCAMX 4-in-1 Sigorta Kutusu 24s Park Modu Kablosu (Opsiyonel)',
      spec: 'Micro2 / Mini / Low-Profile Mini / ATO Çift Sigorta Uçlu (ACC + BAT+)',
      category: 'Ana Donanım',
      qty: '1 Kit',
      estPrice: 22,
      currency: '€',
      stepRef: 2,
      desc: 'Kutudan çıkan yağmur sensörü Y-kablosu kontakla çalışır; araç park halindeyken darbe kaydı (Parking Mode) isterseniz SC sigorta kutusuna bağlanan orijinal Fitcamx kiti kullanılır.',
      links: [
        { label: 'Fitcamx Hardwire Kit', url: 'https://fitcamx.com/products/fuse-box-cable-kit-for-fitcamx' }
      ]
    },
    {
      id: 'fcx-tesa-tape',
      name: 'tesa® 51608 Otomotiv Kablo Demeti Tüylü Bez Bant (19 mm × 25 m)',
      spec: 'tesa® 51608 PET Fleece • Akustik Tıkırtı Yalıtımı (VW Fabrika Standardı)',
      category: 'El Aleti & Sarf',
      qty: '1 Rulo',
      estPrice: 6,
      currency: '€',
      stepRef: 5,
      desc: 'Volkswagen’in fabrika kablo demetlerinde kullandığı orijinal tüylü bez bant. Ön Y-kablo soketini ve arka tavandaki ~45 cm yedek kablo sargısını sararak sac tıkırtısını sıfırlar.',
      links: [
        { label: 'tesa® 51608 Teknik Sayfa', url: 'https://www.tesa.com/en/industry/tesa-51608.html' },
        { label: 'Amazon TR', url: 'https://www.amazon.com.tr/s?k=tesa+51608+19mm' },
        { label: 'Amazon DE', url: 'https://www.amazon.de/s?k=tesa+51608+19mm+25m' }
      ]
    },
    {
      id: 'fcx-pry-kit',
      name: 'HAZET 1965-21 / BGS 3027 POM Plastik Oto Trim & Klips Sökme Seti',
      spec: 'Cam Elyaf Takviyeli Çizmez Plastik • İnce Küt Uç + Çatal Klips Levyesi',
      category: 'El Aleti & Sarf',
      qty: '1 Set (5 Parça)',
      estPrice: 14,
      currency: '€',
      stepRef: 3,
      desc: 'Fitcamx kutusundan 1 adet küçük mavi levye çıkar; ancak A-sütunu 2-kademe metal klipsi ve arka V-klipsleri beyazlatmadan açmak için çatal uçlu profesyonel levye seti önerilir.',
      links: [
        { label: 'Amazon DE (HAZET 1965-21)', url: 'https://www.amazon.de/s?k=HAZET+1965-21' },
        { label: 'Amazon TR (Trim Seti)', url: 'https://www.amazon.com.tr/s?k=oto+trim+sokme+seti' }
      ]
    },
    {
      id: 'fcx-ipa-clean',
      name: '%99.9 İzopropil Alkol (IPA) Yüzey Hazırlayıcı & Tüy Bırakmayan Mikrofiber Bez',
      spec: '3M VHB Cam Yapışma Astar Temizliği + Açık Gri Tavan Kumaşı Koruma',
      category: 'El Aleti & Sarf',
      qty: '1 Set',
      estPrice: 8,
      currency: '€',
      stepRef: 6,
      desc: 'Arka camda iki rezistans teli arasına 3M VHB yapıştırmadan önce silikon/yağ kalıntısını 100% arındırır ve kapı fitili mastiğinin açık gri tavana bulaşmasını önler.',
      links: [
        { label: 'Amazon TR (IPA %99.9)', url: 'https://www.amazon.com.tr/s?k=izopropil+alkol+99.9' },
        { label: 'Amazon DE (Isopropanol)', url: 'https://www.amazon.de/s?k=Isopropanol+99%2C9' }
      ]
    }
  ],
  references: [
    {
      group: 'Ön Ayna Kapağı & Yağmur Sensörü',
      items: [
        { label: 'Fitcamx VW ID. Buzz Ön Kapak Sökümü', url: 'https://youtu.be/w2bTCTC6uHs' },
        { label: 'Fitcamx VW MQB Evo (Golf 8.5) Ön Montaj', url: 'https://www.youtube.com/watch?v=wexTkn4s9Fw' }
      ]
    },
    {
      group: 'Tavan Fitili, Perde Airbag & Arka Cam',
      items: [
        { label: 'Fitcamx Fitil & B-Sütunu Geçişi', url: 'https://www.youtube.com/watch?v=SypdO4Vgk-c' },
        { label: 'A-Sütunu Perde Airbag Üstü Kablo Rehberi', url: 'https://www.youtube.com/watch?v=gMm-R-cxjdw' },
        { label: 'Fitcamx Arka Cam Montajı', url: 'https://www.youtube.com/watch?v=XPULc-c5yIQ' },
        { label: 'Euro NCAP VW Multivan T7 Kurtarma Şeması', url: 'https://www.euroncap.com/assessments/volkswagen/multivan/0927/' }
      ]
    }
  ]
};
