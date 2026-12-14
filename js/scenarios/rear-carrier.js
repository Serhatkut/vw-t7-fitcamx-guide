// ============================================================================
// SCENARIO 4: VW Multivan T7 / California Bagaj Kapağı Katlanır Alüminyum
// Taşıyıcı (OEM Heckträger / Fiamma Carry-Bike) & Çok Amaçlı Kamp Yük Modülü
// ============================================================================
window.SCENARIO_REAR_CARRIER = {
  id: 'rear-carrier',
  badge: 'Dış Taşıyıcı & Overland',
  icon: '🚲',
  title: 'Bagaj Kapağı Katlanır Alüminyum Taşıyıcı (Heckträger) & Kamp Yük Modülü',
  shortTitle: '4. Arka Alüminyum Taşıyıcı',
  description: 'Deliksiz bagaj kapağına takılan 4 raylı katlanır eloksallı alüminyum merdiven/raf, 2× E-Bike, 140L Alubox kargo kutusu ve açık kapak altı duş kabini.',
  difficulty: 'Kolay (Deliksiz)',
  duration: '35 dk',
  hasGalleryDiagrams: true,
  summaryHtml: '<strong>Çok Amaçlı Katlanır Alüminyum Heckträger (60 kg Kapasite):</strong> Seyir Halinde <strong>90° Yukarı Katlı Alüminyum Merdiven</strong> (Plaka &amp; IQ.LIGHT Stop Açık) ↔ Açıldığında <strong>128×62 cm Yatay Platform</strong> (<strong>2–4 Bisiklet</strong> veya <strong>140L Alubox + Kamp Sandalyesi</strong>) + <strong>1200 N Güçlendirilmiş Amortisör</strong>.',
  legend: [
    { type: 'dot',  color: '#94a3b8', label: 'Ø35 mm Eloksallı Alüminyum Raf' },
    { type: 'dot',  color: '#dc2626', label: '90° Katlama & Bike-Block Kilit' },
    { type: 'dot',  color: '#0891b2', label: 'Bisiklet / 140L Alubox Yükü' },
    { type: 'dot',  color: '#3f6212', label: 'Açık Bagaj Altı Duş Çadırı' }
  ],
  defaultVehicleState: {
    xray: false,
    pry: false,
    clips: true,
    airbag: false,
    nightMode: false,
    seatPreset: '7_std',
    seatFold: 'upright',
    rackMounted: true,
    rackFold: 0,
    rackLoad: 'none',
    showerTentOn: false
  },
  steps: {
    1: {
      tab: '1. Deliksiz Askı',
      title: '3M PPF Boya Koruma Filmi + Üst & Alt EPDM Kancalarla Deliksiz Bagaj Montajı',
      viewBadge: 'Bakış: Arka Bagaj Kapağı Üzerinde Katlı Eloksallı Alüminyum Ana İskelet',
      pryBadge: 'Sıfır Delme: 2× Üst EPDM Sac Kancası + 2× Alt Gerdirme Ayağı (Plaka & Stoplar Açık)',
      routeCaption: 'Adım 1 Genel Görünüm: Starlight Blue T7 bagaj kapağına deliksiz asılan Ø35 mm eloksallı alüminyum taşıyıcı ve 90° katlı 4 ray',
      pryCaption: 'Adım 1 Yakın Detay: Boya çizilmesini önleyen şeffaf 3M PPF film şeridi üzerine oturan EPDM kauçuklu üst askı kancası ve M8 gerdirme',
      cam:     { az: -0.36, el: 0.16, dist: 2.65, tx: 2.25, ty: 1.22, tz: 0.0 },
      clipCam: { az: -0.28, el: 0.22, dist: 1.05, tx: 2.34, ty: 1.42, tz: -0.48 },
      beacon:  [2.38, 1.42, -0.54],
      sceneHooks: { xray: false, tailgate: false, rackMounted: true, rackFold: 0, rackLoad: 'none', showerTentOn: false },
      alertType: 'success',
      alert: 'Neden Plaka veya Ek Stop Lambası Gerekmez? VW Multivan / California’ya özel yüksek konumlu alüminyum taşıyıcılar, IQ.LIGHT arka stop lambalarının ve plaka girintisinin TAM ÜSTÜNE (y = 97 cm kotuna) oturur; bu sayede çeki demiri veya ek plaka/sinyal tesisatı gerektirmez!',
      pryDetail: {
        clipType: '2× Üst EPDM Kauçuk Kaplı Paslanmaz Sac Kancası + 2× Alt Kalıplı EPDM Destek Takozu & M8 Paslanmaz Gerdirme Cıvatası.',
        toolAngle: 'Önce IPA alkolle boya temizliği ve şeffaf 3M PPF koruma filmi uygulaması; ardından sağ/sol M8 cıvataları eşit torkla (12 Nm) karşılıklı sıkma.',
        prySteps: [
          '1. 3M PPF Şeffaf Koruma Filmi: Bagaj kapağının üst sac kenarına (spoyler yanları) ve stopların hemen üzerindeki alt basma noktalarına kutudan çıkan şeffaf poliüretan boya koruma bantlarını yapıştırın.',
          '2. Üst Askı Kancalarını Oturtma: Alüminyum ana çerçevenin üst siyah EPDM kaplı çelik kancalarını bagaj kapağının üst sac flanşına simetrik (`z = ±54.5 cm`) asın.',
          '3. Alt Gerdirme Ayakları & Silecek Boşluğu: Kavisli Ø35 mm alüminyum dikey borular arka camdan ~5.5 cm dışarıda durarak arka sileceğe tam hareket payı bırakır; alt M8 gergi cıvatalarını karşılıklı eşit turla sıkın.'
        ],
        dontDo: '⚠️ Spoyler & Cam Kuralı: Üst kancaları kesinlikle orta plastik tavan spoylerinin üzerine bindirmeyin; yalnızca sağ ve sol metal menteşe hizasındaki sac kenara oturtun.',
        videoLabel: '▶ VW Bus / Fiamma Carry-Bike Bagaj Montajı ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Multivan+Heckfahrradtr%C3%A4ger+Montage+Fiamma'
      },
      actions: [
        'Bagaj kapağının üst ve alt temas bölgelerini IPA alkollü bezle temizleyip şeffaf 3M PPF koruma filmlerini yapıştırın.',
        'Eloksallı alüminyum ana iskeletin üst kancalarını üst sac kenarına asıp sağ-sol simetrisini ölçün.',
        'Alt EPDM destek pabuçlarını stop lambalarının üstündeki kavis çizgisine oturtup alt gerdirme kollarını 12 Nm torkla sabitleyin.',
        'Bagaj kapağını yavaşça açıp kapatarak üst kancaların gövde tavan sacına temas etmediğini doğrulayın.'
      ]
    },
    2: {
      tab: '2. Katlı Merdiven & Bagaj',
      title: '90° Yukarı Katlı Seyir Modu ("Alüminyum Merdiven" Görünümü) & 1200 N Amortisör',
      viewBadge: 'Bakış: Katlı Alüminyum Merdiven Konumunda Yukarı Açılan Bagaj Kapağı',
      pryBadge: 'Kırmızı Güvenlik Klipsleri + 1200 N Güçlendirilmiş Bagaj Gazlı Amortisörleri',
      routeCaption: 'Adım 2 Kullanım Modu (Katlı Seyir & Bagaj Açma): 90° yukarı katlı merdiven formunda günlük sürüş ve bagaj kapağıyla birlikte yukarı kalkış',
      pryCaption: 'Adım 2 Yakın Detay: Katlı rayları dikey kilitleyen kırmızı emniyet mandalı ve ekstra ağırlığı tutan 1200 N güçlendirilmiş gazlı amortisör',
      cam:     { az: -0.48, el: 0.14, dist: 3.15, tx: 2.20, ty: 1.32, tz: 0.0 },
      clipCam: { az: -0.58, el: 0.12, dist: 1.15, tx: 2.28, ty: 1.46, tz: -0.66 },
      beacon:  [2.36, 1.46, -0.65],
      sceneHooks: { xray: false, tailgate: true, rackMounted: true, rackFold: 0, rackLoad: 'none', showerTentOn: false },
      alertType: 'info',
      alert: 'İşte Yollarda Gördüğünüz O "Katlı Alüminyum Merdiven" Görünümü! Yük yokken 4 adet yatay alüminyum ray 90° yukarı katlanıp kırmızı emniyet klipslerine oturur. Böylece aracın boyu uzamaz, otoparklara rahatça girer ve bagaj kapağı taşıyıcıyla birlikte yukarı açılır!',
      pryDetail: {
        clipType: '2× Kırmızı Poliamid 90° Dikey Seyir Kilidi + 2× 1200 N Güçlendirilmiş Bagaj Kapağı Gazlı Amortisörü (`Gasdruckfeder`).',
        toolAngle: 'Üst araç çubuğundaki "Bagajı Aç" ve "📐 Yukarı Katlı / ⬇️ Aşağı Açık" butonlarıyla canlı aç-kapa mekanizmasını deneyin!',
        prySteps: [
          '1. 90° Merdiven Katlama Kilidi: Taşıyıcı boşken alt U-çerçeveyi arka cama doğru yukarı kaldırıp sağ ve sol dikey borulardaki kırmızı emniyet klipslerine "tık" sesiyle oturtun.',
          '2. Güçlendirilmiş 1200 N Amortisör Değişimi: Standart ~870 N fabrika amortisörleri kışın soğukta ~14 kg’lık alüminyum taşıyıcı ağırlığıyla bagaj kapağını yukarıda tutmakta zorlanabilir; tek bir düz uçla segmanı açıp 2 dakikada 1200 N güçlendirilmiş amortisöre geçin.',
          '3. Otomatik / Elektrikli Bagaj Uyarısı: Elektrikli bagaj kapağı varsa yalnızca taşıyıcı BOŞKEN elektrikli açın; üzerinde bisiklet/kargo varken bagajı açmayın.'
        ],
        dontDo: '⚠️ Sürüş Kuralı: Taşıyıcı boşken yatay platformu açık (aşağı indirilmiş) vaziyette trafiğe çıkmayın; her zaman 90° yukarı katlı merdiven konumunda kilitleyin.',
        videoLabel: '▶ VW Multivan Güçlendirilmiş Bagaj Amortisörü Değişimi ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Bus+Heckklappend%C3%A4mpfer+verst%C3%A4rkt+wechseln'
      },
      actions: [
        '3D araç çubuğundan "Bagajı Aç" kutucuğunu açıp kapatarak katlı alüminyum taşıyıcının kapakla birlikte hareketini inceleyin.',
        'Yük yokken 4 raylı platformun her iki yan kırmızı güvenlik mandalına tam oturduğunu kontrol edin.',
        'Bagaj kapağının açık konumda düşmemesi için 1200 N güçlendirilmiş gazlı amortisör setini monte edin.'
      ]
    },
    3: {
      tab: '3. Aç-Kapa & Bisiklet',
      title: 'Platformu 90° Aşağı Açma & Bike-Block Kollarla 2× E-Bike / MTB Taşıma Modu',
      viewBadge: 'Bakış: 90° Aşağı Açılmış 4 Raylı Alüminyum Platform & 2× Bisiklet Yüklü Mod',
      pryBadge: 'Aç-Kapa Mekanizması: Çelik Gergi Kolları + Quick-Safe Takozlar + Bike-Block Kıskaçlar',
      routeCaption: 'Adım 3 Aç-Kapa & Bisiklet Modu: Katlı merdivenin 90° aşağı açılarak 2 adet MTB / E-Bike taşıma platformuna dönüşmesi',
      pryCaption: 'Adım 3 Yakın Detay: V-kanallı alüminyum ray üzerindeki Quick-Safe tekerlek takozu ve kadroyu sabitleyen döner Bike-Block Pro kıskaç kolu',
      cam:     { az: -0.52, el: 0.22, dist: 3.10, tx: 2.55, ty: 1.28, tz: 0.0 },
      clipCam: { az: -0.42, el: 0.20, dist: 1.38, tx: 2.68, ty: 1.38, tz: -0.10 },
      beacon:  [2.78, 1.38, 0.0],
      sceneHooks: { xray: false, tailgate: false, rackMounted: true, rackFold: 1, rackLoad: 'bikes', showerTentOn: false },
      alertType: 'success',
      alert: '5 Saniyede Merdivenden Taşıma Platformuna: Kırmızı yan mandallardan kurtarıp 90° aşağı indirdiğinizde yan paslanmaz gergi kolları kilitlenir ve 60 kg taşıma kapasiteli (2× E-Bike veya 4× standart bisiklet) sağlam bir konsol oluşur!',
      pryDetail: {
        clipType: '4× Eloksallı V-Kanal Alüminyum Tekerlek Rayı + 8× Quick-Safe Tekerlek Kayışı + 2–4× 360° Döner Bike-Block Pro Kadro Kıskacı.',
        toolAngle: 'Üst araç çubuğundaki "📐 Katla / ⬇️ Aç" ve "🚲 2× Bisiklet" butonlarıyla platformun açılıp kapanmasını canlı izleyin!',
        prySteps: [
          '1. Platformu 90° İndirme: Kırmızı klipslerden çekip 4 raylı U-çerçeveyi yatay konuma indirin; sağ ve sol paslanmaz çelik gergi kollarının düzleştiğini görün.',
          '2. Ağır Bisiklet En İç Raya: En ağır bisikleti (ör. E-MTB) araca en yakın 1. raya, ikinci bisikleti gidonlar çakışmayacak şekilde TERS YÖNDE 3. raya yerleştirin (E-Bike bataryalarını sürüşte aracın içine alarak ağırlığı ~7 kg düşürün!).',
          '3. Tekerlek Kayışları & Bike-Block Kollar: Önce her tekerleği Quick-Safe cırcırlı kayışla alüminyum V-raya kilitleyin, ardından üst borudan uzanan Bike-Block kıskaç kollarını bisiklet kadrolarına sıkın.'
        ],
        dontDo: '⚠️ Karbon Kadro & Ağırlık Kuralı: Toplam 60 kg (ray başına maks. 30 kg) sınırı aşmayın; karbon kadrolarda kıskacı doğrudan ince orta boru yerine sele borusuna tutturun.',
        videoLabel: '▶ Arka Kapak Bisiklet Yükleme & Bike-Block Ayarı ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=Fiamma+Carry+Bike+VW+Bikes+laden+Bike+Block'
      },
      actions: [
        '3D araç çubuğunda "📐 Raf: Katlı" ve "⬇️ Raf: Açık" butonlarına basarak alüminyum merdivenin 90° açılıp kapanma hareketini test edin.',
        'İlk bisikleti 1. raya, ikinci bisikleti ters yönde 3. raya oturtup Quick-Safe tekerlek kayışlarını gerdirin.',
        'Üst alüminyum bardan gelen Bike-Block Pro kollarını her iki bisikletin üst kadro borusuna kilitleyin.'
      ]
    },
    4: {
      tab: '4. Alubox & Kamp',
      title: 'Overland Kargo Modu: 140L Alüminyum Ekipman Kutusu (Alubox) & Katlanır Kamp Sandalyeleri',
      viewBadge: 'Bakış: Açık Alüminyum Raf Üzerinde 140L Alubox Kargo Kutusu & 2× Kamp Sandalyesi',
      pryBadge: 'Bisiklet Yokken Dev Dış Bagaj: IP54 Su Geçirmez Alubox + California Katlanır Sandalyeler',
      routeCaption: 'Adım 4 Overland Kargo Modu: Aşağı açılmış alüminyum raf üzerinde 140L su geçirmez Alubox kargo sandığı ve 2 adet katlı kamp sandalyesi',
      pryCaption: 'Adım 4 Yakın Detay: Alüminyum V-ray kanallarından geçen turuncu spanzet gergi kayışları, kilitli Alubox mandalları ve katlanır sandalye sabitlemesi',
      cam:     { az: 0.44, el: 0.24, dist: 2.95, tx: 2.52, ty: 1.22, tz: 0.05 },
      clipCam: { az: 0.36, el: 0.22, dist: 1.35, tx: 2.74, ty: 1.30, tz: 0.12 },
      beacon:  [2.82, 1.32, -0.10],
      sceneHooks: { xray: false, tailgate: false, rackMounted: true, rackFold: 1, rackLoad: 'cargo', showerTentOn: false },
      alertType: 'info',
      alert: 'Kampçıların Favori Hilesi: İçerideki yatak açıkken kabini valizle doldurmak yerine, arka alüminyum taşıyıcıyı indirip üzerine su geçirmez 140L Alubox kargo sandığı ve katlanır kamp sandalyelerinizi bağlayarak araca +200 litre dış bagaj kazandırabilirsiniz!',
      pryDetail: {
        clipType: 'IP54 Contalı Kaburgalı Alüminyum Kargo Kutusu (`Alubox 90L–140L`) + 2× DIN EN 12195-2 Gergi Kayışı + 2× Katlanır Alüminyum Sandalye.',
        toolAngle: 'Üst araç çubuğundaki "🧰 Alubox & Kamp" butonuyla bisiklet modundan kargo moduna tek tıkla geçin!',
        prySteps: [
          '1. Kaydırmaz EPDM Taban & Ray Bağlantısı: Alubox tabanının altına ince kauçuk paspas koyup kutuyu 4 alüminyum rayın tam ortasına oturtun (isterseniz 4× M8 T-civatayla ray kanalına alttan kalıcı da vidalayabilirsiniz).',
          '2. Çift Çapraz Spanzet + Üst Boru Bağlantısı: Kutuyu hem alttaki V-raylara hem de taşıyıcının dikey sırt çerçevesine turuncu cırcırlı spanzetlerle boşluksuz sabitleyin.',
          '3. Islak & Kirli Kamp Ekipmanları: Çamurlu takozlar, dış kamp ocağı, kömür, ıslak dalış/plaj kıyafetleri ve katlanır alüminyum kamp sandalyeleri için kabin dışında kokusuz/kuru saklama alanı sağlar.'
        ],
        dontDo: '⚠️ Ağırlık Merkezi Kuralı: Alubox içine ağır su bidonları koymak yerine hacimli ama hafif kamp ekipmanlarını (uyku tulumu, sandalye, tente, kablo) koyarak kapağı yormayın.',
        videoLabel: '▶ Heckträger Üzerinde Alubox & Kamp Kargo Kurulumu ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Bus+Hecktr%C3%A4ger+Alubox+befestigen+Camping'
      },
      actions: [
        '3D araç çubuğundan "🧰 Alubox & Kamp" modunu seçerek alüminyum kargo sandığı yerleşimini inceleyin.',
        'Alubox’ı iç raylara yakın konumlandırıp 2 adet EN 12195-2 onaylı gergi kayışıyla hem alt raylara hem üst çerçeveye bağlayın.',
        'Yan boşluğa 2 adet katlanır alüminyum kamp sandalyesini sabitleyip kapak mandallarına asma kilit takın.'
      ]
    },
    5: {
      tab: '5. Açık Kapak Duş Kabini',
      title: 'Açık Bagaj Kapağı & Katlı Taşıyıcı Altında 3 Cepheli Dış Duş / Soyunma Çadırı',
      viewBadge: 'Bakış: Yukarı Açık Bagaj Kapağı Altına Kurulan Mahremiyet Duş & Soyunma Kabini',
      pryBadge: '2 Saniyede Kamp Banyosu: Bagaj Kapağı Çatı Olur + Fermuarlı Su Geçirmez Kabin + Ahşap Izgara',
      routeCaption: 'Adım 5 Kamp Duş & Soyunma Modu: Yukarı açılan bagaj kapağı altına asılan 3 cepheli duş çadırı, ahşap yer ızgarası ve 12V duş başlığı',
      pryCaption: 'Adım 5 Yakın Detay: Bagaj kapağı kenarına klipsli/mıknatıslı çadır bağlantısı, 12V dalgıç pompalı duş başlığı ve katlanır bambu zemin ızgarası',
      cam:     { az: -0.38, el: 0.16, dist: 3.35, tx: 2.45, ty: 1.05, tz: 0.0 },
      clipCam: { az: -0.16, el: 0.12, dist: 1.65, tx: 2.52, ty: 0.62, tz: -0.05 },
      beacon:  [2.52, 0.95, 0.0],
      sceneHooks: { xray: false, tailgate: true, rackMounted: true, rackFold: 0, rackLoad: 'none', showerTentOn: true },
      alertType: 'success',
      alert: 'Multivan T7 Bagaj Kapağının Gizli Süper Gücü: Boş alüminyum taşıyıcı katlıyken bagaj kapağını yukarı açtığınızda 1.95 m yükseklikte hazır bir banyo tavanı oluşur! Çevresine klipsli arka kapak çadırını (Heckzelt) sarkıtarak plajda veya yaylada tam mahremiyetli duş/soyunma kabini kurabilirsiniz.',
      pryDetail: {
        clipType: 'Bagaj Kapağı Kenarına Mıknatıslı / Kayışlı Su Geçirmez Ripstop Arka Duş Perdesi (`Heckduschzelt`) + 12V USB Şarjlı Kamp Duşu.',
        toolAngle: 'Üst araç çubuğundaki "🚿 Duş Kabini" butonuyla bagaj altı duş çadırını canlı açıp kapatın!',
        prySteps: [
          '1. Taşıyıcı Boş & Katlı Konumda Bagajı Açın: 1200 N amortisörler bagaj kapağını ve üzerindeki katlı alüminyum merdiveni güvenle en üst noktada tutar.',
          '2. 3 Cepheli Duş Çadırını Asma: Ripstop polyester duş perdesinin üst kayışlarını bagaj kapağı iç menteşe/kilit kollarına takıp yan etekleri neodimyum mıknatıslarla D-sütununa sabitleyin.',
          '3. Katlanır Ahşap Yer Izgarası & 12V Duş: Ayaklarınızın çamura basmaması için yere katlanır bambu/tik duş ızgarası koyun ve Senaryo 3’teki 12L su bidonuna daldırılan USB şarjlı duş başlığını kapağa asın.'
        ],
        dontDo: '⚠️ Su Yalıtımı Kuralı: Duş başlığını bagaj içine değil dışarıya dönük tutun ve rüzgarlı havada çadırın alt köşelerini çadır kazıklarıyla yere sabitleyin.',
        videoLabel: '▶ VW Multivan / California Arka Kapak Duş Çadırı ↗',
        videoUrl: 'https://www.youtube.com/results?search_query=VW+Bus+Heckklappe+Duschzelt+Heckzelt+Camping'
      },
      actions: [
        'Alüminyum taşıyıcıyı boş ve 90° katlı konuma alıp bagaj kapağını tamamen açın.',
        '3D araç çubuğundaki "🚿 Duş Kabini" butonunu aktif ederek bagaj altı mahremiyet çadırının kurulumunu inceleyin.',
        'Yere katlanır ahşap duş ızgarasını serip 12V taşınabilir kamp duşunu üst kilit kancasına asın.'
      ]
    }
  },
  bom: [
    {
      id: 'rc-fiamma-rack',
      name: 'Fiamma Carry-Bike / Paulchen VW Multivan T7 Eloksallı Alüminyum Bagaj Kapağı Taşıyıcı',
      spec: 'Ø35 mm Eloksallı Alüminyum • 60 kg Kapasite (2–4 Bisiklet / E-Bike) • Deliksiz Üst/Alt Kanca Montaj',
      category: 'Ana Donanım',
      qty: '1 Komple Set',
      estPrice: 649,
      currency: '€',
      stepRef: 1,
      desc: 'VW Multivan T7 (2021+) bagaj kapağına delik delmeden monte edilen, boşken 90° yukarı katlanarak ikonik gümüş alüminyum merdiven formunda duran 60 kg kapasiteli arka taşıyıcı sistem.',
      links: [
        { label: 'Paulchen VW Multivan T7 Özel', url: 'https://paulchensystem.net/Hecktraeger-Systeme/Volkswagen/Multivan-T7::4021.html' },
        { label: 'Fiamma Carry-Bike VW Kataloğu', url: 'https://www.fiamma.it/en/carry-bike-en/van-en' },
        { label: 'Camping Wagner VW Heckträger', url: 'https://www.campingwagner.de/search_result.php?keywords=Fahrradtr%C3%A4ger+VW+Heckklappe' }
      ]
    },
    {
      id: 'rc-gas-struts-1200n',
      name: 'Güçlendirilmiş 1200 N Bagaj Kapağı Gazlı Amortisör Seti (Sağ + Sol Çift • Heckklappendämpfer)',
      spec: '1150 N – 1250 N Basınç • Alüminyum Taşıyıcı Ağırlığıyla Kapağı Açık Tutma Desteği',
      category: 'Ana Donanım',
      qty: '1 Çift',
      estPrice: 69,
      currency: '€',
      stepRef: 2,
      desc: 'Bagaj kapağında sürekli ~14 kg alüminyum taşıyıcı (veya kamp perdesi/sandalye) takılıyken kapağın soğuk havada dahi kendi kendine düşmesini önleyen yüksek basınçlı amortisör çifti.',
      links: [
        { label: 'Busschmiede Güçlü Amortisörler', url: 'https://busschmiede.de/' },
        { label: 'Amazon DE (Verstärkte Dämpfer VW)', url: 'https://www.amazon.de/s?k=Heckklappend%C3%A4mpfer+verst%C3%A4rkt+1200N+VW+Multivan' }
      ]
    },
    {
      id: 'rc-3m-ppf-film',
      name: '3M™ Scotchgard™ PRO Şeffaf Boya Koruma Filmi Şeridi (PPF • 10 cm × 150 cm)',
      spec: '200 Mikron Kendini Onaran Poliüretan • Bagaj Kapağı Askı Kancaları Altı Boya Koruması',
      category: 'El Aleti & Sarf',
      qty: '1 Rulo',
      estPrice: 22,
      currency: '€',
      stepRef: 1,
      desc: 'Üst ve alt metal/EPDM askı ayaklarının altında toz ve titreşim kaynaklı kılcal boya çiziklerini %100 engelleyen, söküldüğünde iz bırakmayan şeffaf koruma filmi.',
      links: [
        { label: 'Amazon DE (3M Lackschutzfolie)', url: 'https://www.amazon.de/s?k=3M+Scotchgard+Lackschutzfolie+transparent+10cm' },
        { label: 'Amazon TR (3M Şeffaf PPF Bant)', url: 'https://www.amazon.com.tr/s?k=3M+seffaf+boya+koruma+filmi' }
      ]
    },
    {
      id: 'rc-alubox-140l',
      name: 'Enders® Toronto / Alutec Munich 137L–140L Su Geçirmez Alüminyum Kargo Sandığı (Alubox)',
      spec: '1.0 mm Kaburgalı Eloksallı Alüminyum • IP54 Kauçuk Contalı Kapak • Kilitlenebilir Mandallar',
      category: 'Kamp & Konfor',
      qty: '1 Adet',
      estPrice: 159,
      currency: '€',
      stepRef: 4,
      desc: 'Bisiklet taşımadığınız seyahatlerde katlanır alüminyum taşıyıcı üzerine sabitlenerek ıslak/hacimli kamp ekipmanları için +140 litre dış bagaj sağlayan hafif overland sandığı.',
      links: [
        { label: 'BAUHAUS Alutec Alubox Serisi', url: 'https://www.bauhaus.info/aluboxen/c/10000959' },
        { label: 'OBI Enders Alüminyum Kutu', url: 'https://www.obi.de/search/alubox/' }
      ]
    },
    {
      id: 'rc-camp-chairs',
      name: 'Quechua Katlanır Alüminyum Kamp Sandalyesi (2×) & DIN EN 12195-2 Cırcırlı Spanzet Seti',
      spec: 'Hafif Alüminyum Boru Gövde (Yassı Katlanır) + 2× 25 mm Paslanmaz Tokalı Gergi Kayışı',
      category: 'Kamp & Konfor',
      qty: '2 Sandalye + 4 Kayış',
      estPrice: 74,
      currency: '€',
      stepRef: 4,
      desc: 'California geleneğine uygun yassı katlanan alüminyum kamp sandalyeleri ve Alubox / ekipmanları arka taşıyıcı raylarına titreşimsiz bağlayan sertifikalı gergi kayışları.',
      links: [
        { label: 'Decathlon TR Kamp Sandalyeleri', url: 'https://www.decathlon.com.tr/tum-sporlar/kamp/kamp-sandalyeleri' },
        { label: 'BAUHAUS Gergi Kayışları (Spanngurt)', url: 'https://www.bauhaus.info/zurrgurte-spanngurte/c/10000956' }
      ]
    },
    {
      id: 'rc-shower-tent',
      name: 'Reimo / Berger Bagaj Kapağı Altı Duş & Soyunma Çadırı (Heckzelt) + 12V USB Şarjlı Kamp Duşu',
      spec: 'Su Geçirmez Ripstop Polyester (3 Cepheli Fermuarlı) + 2200 mAh Dalgıç Pompalı Duş Seti',
      category: 'Kamp & Konfor',
      qty: '1 Set',
      estPrice: 118,
      currency: '€',
      stepRef: 5,
      desc: 'Yukarı açılan Multivan T7 bagaj kapağının altına 1 dakikada asılan tam mahremiyetli dış duş, tuvalet veya plaj soyunma kabini ve şarjlı taşınabilir duş pompası.',
      links: [
        { label: 'Camping Wagner VW Heckzelt', url: 'https://www.campingwagner.de/de/c/vorzelte-sonnensegel_busvorzelte_heckzelte/' },
        { label: 'Decathlon TR Basınçlı Kamp Duşu', url: 'https://www.decathlon.com.tr/tum-sporlar/kamp/kamp-duslari' }
      ]
    },
    {
      id: 'rc-torque-wrench',
      name: 'Proxxon MicroClick MC 30 Hassas Tork Anahtarı (1/4" • 6–30 Nm) + Lokma Uçları',
      spec: 'ISO 6789 Kalibrasyonlu • M6 / M8 Paslanmaz Taşıyıcı Gerdirme Civataları İçin (10–15 Nm)',
      category: 'El Aleti & Sarf',
      qty: '1 Adet',
      estPrice: 58,
      currency: '€',
      stepRef: 1,
      desc: 'Alüminyum taşıyıcının bagaj sacını ezmeden (aşırı sıkmadan) ve yolda gevşemeden fabrika tork değerinde sabitlenmesini sağlayan profesyonel tork anahtarı.',
      links: [
        { label: 'BAUHAUS Proxxon MC 30', url: 'https://www.bauhaus.info/drehmomentschluessel/proxxon-industrial-drehmomentschluessel-microclick-mc-30/p/11085895' },
        { label: 'Amazon DE (Proxxon MC 30)', url: 'https://www.amazon.de/s?k=Proxxon+MicroClick+MC+30' }
      ]
    }
  ],
  references: [
    {
      group: 'VW Multivan T7 Arka Taşıyıcı & Overland Kaynakları',
      items: [
        { label: 'Paulchen System — VW Multivan T7 Özel Arka Kapak Taşıyıcı', url: 'https://paulchensystem.net/Hecktraeger-Systeme/Volkswagen/Multivan-T7::4021.html' },
        { label: 'Fiamma Carry-Bike — Van & Campervan Alüminyum Taşıyıcılar', url: 'https://www.fiamma.it/en/carry-bike-en/van-en' },
        { label: 'Camping Wagner — VW Bus Heckzelt (Arka Kapak Çadır & Duş Kabinleri)', url: 'https://www.campingwagner.de/de/c/vorzelte-sonnensegel_busvorzelte_heckzelte/' }
      ]
    }
  ]
};
