/* SmartSystem — məzmun və konfiqurasiya */
window.SS = {
  wa: '994509999697',
  img: { w: 1672, h: 941 },

  // Pərdə/jalüz düzbucaqlıları (şəkil pikselləri: x0, y0, x1, y1)
  blinds: {
    master: [503, 250, 728, 412],
    family: [852, 250, 1140, 412],
    living: [432, 452, 775, 635],
    kitchen: [985, 452, 1220, 608]
  },

  // Şəkil üzərindəki toxunma nöqtələri
  hotspots: [
    { id: 'master', x: 615, y: 318, icon: 'bulb', label: 'Yataq otağı' },
    { id: 'family', x: 990, y: 318, icon: 'bulb', label: '2-ci mərtəbə zal' },
    { id: 'living', x: 610, y: 598, icon: 'bulb', label: 'Qonaq otağı' },
    { id: 'kitchen', x: 1100, y: 540, icon: 'bulb', label: 'Mətbəx' },
    { id: 'lock', x: 872, y: 556, icon: 'lock', label: 'Giriş qapısı' },
    { id: 'pool', x: 660, y: 752, icon: 'pool', label: 'Hovuz' },
    { id: 'garden', x: 255, y: 640, icon: 'bulb', label: 'Bağ işıqları' },
    { id: 'irrigation', x: 870, y: 862, icon: 'drop', label: 'Suvarma' },
    { id: 'gate', x: 1535, y: 690, icon: 'cctv', label: 'Darvaza kamerası' }
  ],

  // Suvarma başlıqları
  sprinklers: [[505, 862], [770, 872], [1012, 860], [1258, 852], [238, 742], [1560, 805]],

  lights: [
    { id: 'living', label: 'Qonaq otağı', kw: 0.18 },
    { id: 'kitchen', label: 'Mətbəx', kw: 0.16 },
    { id: 'master', label: 'Yataq otağı', kw: 0.12 },
    { id: 'family', label: '2-ci mərtəbə zal', kw: 0.14 },
    { id: 'facade', label: 'Fasad işıqları', kw: 0.22 },
    { id: 'garden', label: 'Bağ və cığır', kw: 0.2 }
  ],

  scenes: [
    { id: 'arrive', icon: 'home', label: 'Evə gəliş', sub: 'Qapı, işıq, iqlim', clock: '18:40', sky: 'dusk', desc: 'Qapı açılır, işıq və iqlim hazırdır' },
    { id: 'guests', icon: 'users', label: 'Qonaq axşamı', sub: 'Hər yer işıqlı', clock: '20:00', sky: 'dusk', desc: 'Bütün işıqlar, rəngli hovuz, musiqi' },
    { id: 'cinema', icon: 'film', label: 'Kino axşamı', sub: 'İşıq azalır', clock: '21:00', sky: 'night', desc: 'İşıq 25%, jalüz bağlanır' },
    { id: 'night', icon: 'moon', label: 'Gecə', sub: 'Sakit və təhlükəsiz', clock: '23:15', sky: 'night', desc: 'Jalüzlər bağlı, perimetr mühafizədə' },
    { id: 'dawn', icon: 'sunrise', label: 'Səhər', sub: 'Yumşaq oyanış', clock: '07:00', sky: 'dawn', desc: 'Jalüzlər açılır, işıq tədricən artır' },
    { id: 'away', icon: 'door', label: 'Evdən çıxış', sub: 'Hamısı sönür', clock: '08:30', sky: 'dawn', desc: 'İşıqlar sönür, mühafizə aktivləşir' },
    { id: 'water', icon: 'drop', label: 'Bağın suvarılması', sub: 'Avtomatik suvarma', clock: '06:30', sky: 'dawn', desc: 'Bağ suvarılır, cığır işığı zəif' },
    { id: 'leisure', icon: 'sofa', label: 'Evdə istirahət', sub: 'Musiqi, hovuz', clock: '11:00', sky: 'dawn', desc: 'Musiqi, yumşaq işıq, hovuz' },
    { id: 'alarm', icon: 'siren', label: 'Həyəcan testi', sub: 'Mühafizə necə işləyir', clock: '02:14', sky: 'night', desc: 'Sensor, kamera, sirena, patrul' }
  ],

  // Həftəlik plan (ilkin)
  days: ['Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə', 'Bazar'],
  daysShort: ['B.e', 'Ç.a', 'Çər', 'C.a', 'Cümə', 'Şən', 'Baz'],
  planDefault: d => d < 5
    ? [['06:30', 'water'], ['07:00', 'dawn'], ['08:30', 'away'], [d === 4 ? '18:30' : '19:15', 'arrive'], ['21:00', 'cinema'], ['23:15', 'night']]
    : [['07:00', 'water'], ['08:30', 'dawn'], ['11:00', 'leisure'], [d === 5 ? '18:30' : '18:00', 'guests'], [d === 5 ? '23:30' : '22:30', 'night']],

  voice: [
    ['Bütün işıqları yandır', 'allOn'], ['Bütün işıqları söndür', 'allOff'], ['Kino rejimini aç', 'cinema'],
    ['Hovuzu rəngli et', 'party'], ['Jalüzləri bağla', 'blindsClose'], ['Jalüzləri aç', 'blindsOpen'],
    ['Temperaturu 22 dərəcə et', 'temp22'], ['Bağı sula', 'water'], ['Evi mühafizəyə al', 'arm'], ['Musiqini aç', 'musicOn'], ['Gecə rejimi', 'night'], ['Darvazanı aç', 'gateOpen']
  ],

  cameras: [['entry', 'Kamera 1 · Giriş'], ['perimeter', 'Kamera 2 · Darvaza'], ['parking', 'Kamera 3 · Dayanacaq'], ['camera', 'Kamera 4 · Hovuz']],

  views: [
    ['wake_all', 'Villa · səhər'], ['noon_all', 'Villa · gündüz'], ['night_all', 'Villa · gecə'], ['split', 'Mərtəbələr'],
    ['entry', 'Giriş'], ['lounge', 'Qonaq otağı'], ['film_lounge', 'Kino zalı'], ['kitchen', 'Mətbəx'], ['suite', 'Yataq otağı'],
    ['pool', 'Hovuz'], ['garden', 'Cığır'], ['yard', 'Həyət'], ['drive', 'Avtomobil yolu'], ['parking', 'Dayanacaq'],
    ['perimeter', 'Piyada girişi'], ['street', 'Küçə'], ['roof', 'Dam'], ['camera', 'Terras']
  ],

  chapters: [['scan', 'Sensor', 1], ['door', 'Qapı', 2], ['cctv', 'Kamera', 3], ['bell', 'Bildiriş', 4], ['car', 'Patrul', 6], ['shield', 'Yoxlama', 10]],

  stories: {
    return: {
      title: 'Evə gəliş', sub: 'İş günü, 18:40', cover: 'img/cover-return.webp',
      frames: [
        [1, '18:40', 'Avtomobil evə yaxınlaşır. Giriş ssenarisi başlayır.'],
        [5, '18:41', 'Darvaza açılır, yol və parkinq işıqları yanır.'],
        [10, '18:42', 'Avtomobil dayanır. Həyət kamerası sakini görür.'],
        [14, '18:42', 'Cığır işıqları girişə qədər yolu göstərir.'],
        [20, '18:43', 'Qapı kilidi açılır, giriş işığı hərəkət sensoru ilə yanır.'],
        [27, '18:44', 'Mətbəxdə işıq ssenarisi, iqlim artıq 22°C-dir.'],
        [35, '18:46', 'Qonaq otağında pərdələr açılır, musiqi başlayır.'],
        [44, '19:30', 'Kino rejimi: işıq azalır, ekran yanır.']
      ]
    },
    guest: {
      title: 'Qonaq axşamı', sub: 'Həftə sonu, 19:00', cover: 'img/cover-guest.webp',
      frames: [
        [2, '19:00', 'Qonaqlar gəlir. Darvaza video domofondan, telefonla açılır.'],
        [5, '19:01', 'Avtomobil həyətə girir, parkinq işıqları yanır.'],
        [9, '19:02', 'Qonaqlar maşından düşür — yol işıqlıdır.'],
        [14, '19:03', 'Cığır işıqları girişə qədər yolu göstərir.'],
        [18, '19:04', 'Giriş qapısı açılır, zal və pilləkən işıqlanır.'],
        [25, '19:10', '"Qonaq" ssenarisi: mətbəx və yemək zalı isti işıqda.'],
        [37, '19:40', 'Multiroom audio: musiqi bütün otaqlarda eyni anda.'],
        [44, '21:00', 'Terras və hovuz işıqları yanır.'],
        [52, '23:30', 'Axşam bitir, qonaqlar yola düşür.'],
        [59, '23:35', 'Darvaza bağlanır, yol işıqları sönür.'],
        [64, '23:40', 'Ev gecə rejiminə keçir, mühafizə aktivdir.']
      ]
    },
    street: {
      title: 'Həyət işıqları', sub: 'Küçə, bordür, cığır', cover: 'img/cover-street.webp',
      frames: [
        [0, '18:05', 'Gün batır. Yolun kənarındakı fənərlər yanır.'],
        [5, '18:06', 'İşıqlı bordürlər: səki boyunca LED-lər yolun sərhədini göstərir.'],
        [12, '18:07', 'Darvaza açılır, giriş yolunun hər iki kənarı işıqlanır.'],
        [17, '18:08', 'Piyada cığırı: hərəkət sensoru bağ işıqlarını gücləndirir.'],
        [22, '18:09', 'Pillələrin altındakı işıq zolaqları və divar lampaları yanır.'],
        [27, '23:00', 'Sakit gecə: həyətdə yalnız zəif istiqamət işıqları qalır.']
      ]
    },
    security: {
      title: 'İcazəsiz giriş', sub: 'Gecə, 02:14', cover: 'img/cover-security.webp',
      frames: [
        [1, '02:14', 'Ev mühafizə rejimindədir. Küçədə yad şəxs görünür.'],
        [5, '02:14', 'Şəxs darvazaya yaxınlaşır — perimetr sensoru hərəkəti qeydə alır.'],
        [8, '02:15', 'Həyətə giriş: qapı sensoru işə düşür.'],
        [11, '02:15', 'Kamera yazır. Siqnalizasiya işə düşür, sirena səslənir.'],
        [14, '02:15', 'Sahibin telefonuna bildiriş gedir. Bütün həyət işıqları yanır.'],
        [22, '02:16', 'Şəxs həyəti tərk edir. Kameralar onu izləyir.'],
        [25, '02:16', 'Mühafizə qrupu çağırışı qəbul edir və yola çıxır.'],
        [28, '02:21', 'Patrul villanın qarşısına çatır.'],
        [30, '02:21', 'Əməkdaş avtomobildən düşür.'],
        [34, '02:22', 'Darvaza və giriş yoxlanılır.'],
        [40, '02:24', 'Həyət və bağ addım-addım yoxlanılır.'],
        [46, '02:28', 'Ərazi təhlükəsizdir. Sistem yenidən mühafizə rejimindədir.']
      ]
    }
  },

  plan: {
    ground: [
      { x: 300, y: 345, t: 'Qonaq otağı', d: ['Sensorlu açarlar və dimmer', 'Kino ssenarisi', 'Kondisioner nəzarəti', 'Avtomatik pərdə'] },
      { x: 568, y: 372, t: 'Giriş', d: ['Video domofon', 'Giriş nəzarəti (kart / barmaq izi)', 'Divar paneli ilə idarə'] },
      { x: 526, y: 210, t: 'Pilləkən', d: ['Hərəkət sensoru ilə işıq', 'Gecə üçün zəif işıq rejimi'] },
      { x: 715, y: 205, t: 'Mətbəx', d: ['Su sızması bildirişi', 'İşıq ssenariləri', 'Multiroom audio'] },
      { x: 790, y: 318, t: 'Yemək zalı', d: ['Asma işıqlar ssenari ilə', '"Qonaq" rejimi', 'Qapı-pəncərə sensorları'] }
    ],
    upper: [
      { x: 360, y: 235, t: 'Yataq otağı', d: ['Kondisioner və isitmə', 'Avtomatik jalüz', 'Gecə işığı'] },
      { x: 715, y: 300, t: 'Master yataq otağı', d: ['Səhər ssenarisi: pərdə açılır, işıq tədricən artır', 'Səslə idarə', 'İqlim nəzarəti'] },
      { x: 260, y: 360, t: 'Terras', d: ['Xarici işıqlar', 'Multiroom audio', 'Qapı-pəncərə sensorları'] },
      { x: 600, y: 445, t: 'Balkon', d: ['Fasad LED-ləri', 'Hərəkət sensoru', 'IP kamera'] }
    ]
  },

  systems: [
    ['bulb', 'İşıqlandırma', 'Ssenarilər, dimmer, hərəkət sensorları'],
    ['thermo', 'İqlim', 'Kondisioner, isitmə, havalandırma'],
    ['cctv', 'Video nəzarət', 'Uzaqdan baxış və arxiv'],
    ['key', 'Giriş nəzarəti', 'Domofon, kart, barmaq izi'],
    ['music', 'Multiroom audio', 'Bütün otaqlarda musiqi'],
    ['gauge', 'Enerji', 'Sayğac və istehlak monitorinqi']
  ],

  services: [
    ['home', 'Ağıllı ev', 'İşıq, iqlim, pərdə, audio və təhlükəsizliyin vahid idarəsi — telefon, panel və ya səslə.'],
    ['building', 'Bina idarəetmə (BMS)', 'Çoxmərtəbəli binalar və biznes mərkəzləri üçün mərkəzi monitorinq, enerji nəzarəti, avtomatlaşdırma.'],
    ['shield', 'Təhlükəsizlik sistemləri', 'Video nəzarət, siqnalizasiya, domofon, giriş-çıxış nəzarəti, 24/7 qeydiyyat.'],
    ['leaf', 'Ağıllı ferma', 'Suvarma, istixana iqlimi, torpaq sensorları, uzaqdan idarəetmə.'],
    ['ruler', 'Layihələndirmə', 'Texniki layihə, kabel sxemi, avadanlıq seçimi, büdcə.'],
    ['wrench', 'Servis və dəstək', 'Zəmanət, proqram yeniləmələri, texniki dəstək.']
  ],

  packs: [
    { id: 'Standart', icon: 'bulb', tag: 'Başlanğıc', items: ['Sensorlu işıq açarları', 'İşıq ssenariləri (gecə, qonaq, çıxış)', 'Mobil tətbiqdən idarə', 'Hərəkət sensoru ilə koridor işığı', 'Quraşdırma və istifadəçi təlimi'] },
    { id: 'Premium', icon: 'thermo', tag: 'Ən çox seçilən', hot: true, items: ['Standart paketin bütün imkanları', 'Kondisioner və isitmə nəzarəti', 'Avtomatik pərdə / jalüz', 'Qapı-pəncərə sensorları', 'Su sızması bildirişi', 'Divar paneli ilə idarə'] },
    { id: 'Lux', icon: 'server', tag: 'Villa üçün', items: ['Premium paketin bütün imkanları', 'Multiroom audio sistemi', 'Fərdi ssenarilər və səslə idarə', 'Server əsaslı mərkəzi idarəetmə', 'Hovuz, bağ suvarma, darvaza inteqrasiyası', 'Prioritet texniki dəstək'] },
    { id: 'Təhlükəsizlik', icon: 'shield', tag: 'Ayrıca və ya əlavə', items: ['IP video nəzarət kameraları', 'Yaddaş qurğusu və arxiv', 'Siqnalizasiya və sirena', 'Video domofon', 'Giriş nəzarəti (kart / barmaq izi)', 'Telefona canlı baxış və bildiriş'] }
  ],

  projects: [
    ['Heydər Əliyev Mərkəzi', 'İctimai obyekt'],
    ['Şuşa İcra Hakimiyyəti', 'Dövlət obyekti'],
    ['Baku Bay Restaurant', 'HoReCa'],
    ['Ferrari Baku', 'Showroom'],
    ['DOST Mərkəzi', 'İctimai obyekt'],
    ['Rich MTK', 'Yaşayış kompleksi']
  ],

  steps: [
    ['Konsultasiya', 'Zəng və ya WhatsApp — ehtiyacınızı dinləyirik.'],
    ['Ölçü və təklif', 'Obyektə baxış, ölçü götürmə. 24 saat ərzində texniki təklif və büdcə — ödənişsiz.'],
    ['Quraşdırma', 'Kabel sxemi, avadanlıq, sazlama və ssenarilərin qurulması.'],
    ['Təlim və servis', 'İstifadə təlimi, zəmanət, yeniləmələr və 24/7 dəstək.']
  ],

  faq: [
    ['Qiymət nədən asılıdır?', 'Obyektin sahəsindən, otaq sayından və seçilən avadanlıqdan. Ölçü götürmə və texniki təklif ödənişsizdir — dəqiq büdcəni 24 saat ərzində hazırlayırıq.'],
    ['Sistemi telefondan idarə etmək olar?', 'Bəli. Bütün paketlərdə mobil tətbiqdən idarə var. Premium paketdə divar paneli, Lux paketdə səslə idarə də əlavə olunur.'],
    ['Təmiri bitmiş evə quraşdırmaq mümkündür?', 'Əksər hallarda bəli. Hansı həllin uyğun olduğunu obyektə baxışdan sonra dəqiqləşdiririk.'],
    ['Təhlükəsizlik sistemini ayrıca sifariş etmək olar?', 'Bəli. "Təhlükəsizlik" paketi ayrıca və ya digər paketlərə əlavə kimi quraşdırılır.'],
    ['Quraşdırmadan sonra dəstək varmı?', 'Bəli: zəmanət, proqram yeniləmələri və 24/7 texniki dəstək. Lux paketdə dəstək prioritetlidir.']
  ],

  quiz: [
    { q: 'Obyektiniz nədir?', key: 'type', opts: [['villa', 'Villa / həyət evi', 'home'], ['flat', 'Mənzil', 'building'], ['biz', 'Ofis / biznes', 'building'], ['farm', 'Ferma / istixana', 'leaf']] },
    { q: 'Sahə təxminən?', key: 'area', opts: [['s', '100 m²-dək'], ['m', '100–250 m²'], ['l', '250–500 m²'], ['xl', '500 m²-dən çox']] },
    { q: 'Sizin üçün ən vacibi?', key: 'need', multi: true, opts: [['light', 'İşıq və rahatlıq', 'bulb'], ['climate', 'İqlim və pərdələr', 'thermo'], ['security', 'Təhlükəsizlik', 'shield'], ['audio', 'Musiqi və əyləncə', 'music'], ['outdoor', 'Hovuz, bağ, darvaza', 'pool']] }
  ]
};
