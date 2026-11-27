// ============================================================================
//  XİDMƏTLƏR
//  Hər xidmət avtomatik olaraq həm xidmətlər səhifəsində, həm öz detal
//  səhifəsində (/xidmetler/<slug>), həm menyuda, həm sitemap-da görünür.
//  Yeni xidmət əlavə etmək üçün sadəcə aşağıya yeni obyekt yaz.
// ============================================================================

export const serviceGroups = [
  {
    id: 'automation',
    title: { az: 'Avtomatlaşdırma', ru: 'Автоматизация', en: 'Automation' },
    desc: {
      az: 'Binanın işığı, iqlimi, pərdəsi və enerjisi bir məntiqə tabe olur.',
      ru: 'Свет, климат, шторы и энергия здания подчиняются единой логике.',
      en: 'Lighting, climate, shading and energy of the building follow one logic.',
    },
  },
  {
    id: 'security',
    title: { az: 'Təhlükəsizlik', ru: 'Безопасность', en: 'Security' },
    desc: {
      az: 'Görmək, qeydə almaq, buraxmamaq və vaxtında xəbər vermək.',
      ru: 'Видеть, фиксировать, не пропускать и вовремя оповещать.',
      en: 'See it, record it, keep it out, and raise the alarm in time.',
    },
  },
  {
    id: 'it',
    title: { az: 'IT infrastruktur', ru: 'ИТ-инфраструктура', en: 'IT infrastructure' },
    desc: {
      az: 'Kabelindən serverinə qədər dayanmayan şəbəkə.',
      ru: 'Сеть, которая не падает — от кабеля до сервера.',
      en: 'A network that stays up — from cabling to servers.',
    },
  },
  {
    id: 'software',
    title: { az: 'Proqram təminatı', ru: 'Разработка ПО', en: 'Software' },
    desc: {
      az: 'Avadanlığın topladığı məlumatı qərara çevirən sistemlər.',
      ru: 'Системы, превращающие данные оборудования в решения.',
      en: 'Systems that turn what the hardware collects into decisions.',
    },
  },
];

export const services = [
  // ---------------------------------------------------------------- SMART EV
  {
    slug: 'smart-ev',
    group: 'automation',
    icon: 'home',
    featured: true,
    title: { az: 'Smart ev avtomatlaşdırması', ru: 'Автоматизация умного дома', en: 'Smart home automation' },
    short: {
      az: 'İşıq, iqlim, pərdə, su və enerji bir tətbiqdən idarə olunur — ssenarilərlə, internet kəsiləndə də işləyən yerli məntiqlə.',
      ru: 'Свет, климат, шторы, вода и энергия управляются из одного приложения — сценариями и локальной логикой, работающей без интернета.',
      en: 'Light, climate, blinds, water and energy from one app — with scenes and local logic that keeps working when the internet drops.',
    },
    lead: {
      az: 'Smart ev düymələrin telefona köçürülməsi deyil. Düzgün qurulmuş sistem evin özünü idarə etməsidir: səhər pərdə özü açılır, siz çıxanda işıqlar sönür, su sızması aşkarlananda vana bağlanır, kondisioner boş otağı soyutmur. Biz məhz bu məntiqi qururuq — və onu buluda deyil, evin daxilindəki kontrollerə yazırıq ki, internet olmayanda da ev işləməyə davam etsin.',
      ru: 'Умный дом — это не перенос выключателей в телефон. Правильно построенная система управляет домом сама: утром шторы открываются, при выходе свет гаснет, при протечке перекрывается вода, кондиционер не охлаждает пустую комнату. Мы строим именно эту логику — и записываем её не в облако, а в локальный контроллер, чтобы дом работал и без интернета.',
      en: 'A smart home is not about moving switches into your phone. A properly engineered system runs the house itself: blinds open in the morning, lights go off when you leave, the water valve shuts on a leak, the AC stops cooling an empty room. That logic is what we build — and we write it into a local controller rather than the cloud, so the house keeps working when the internet does not.',
    },
    features: [
      {
        az: 'Ssenari əsaslı işıq idarəsi — dimmer, rəng temperaturu, otaq və zona səhnələri',
        ru: 'Сценарное управление светом — диммирование, цветовая температура, сцены по зонам',
        en: 'Scene-based lighting — dimming, colour temperature, per-room and per-zone scenes',
      },
      {
        az: 'İqlim: kondisioner, yerdən isitmə, radiator və ventilyasiyanın bir termostat məntiqi',
        ru: 'Климат: кондиционер, теплый пол, радиаторы и вентиляция в единой логике термостата',
        en: 'Climate: AC, underfloor heating, radiators and ventilation under one thermostat logic',
      },
      {
        az: 'Motorlu pərdə, jalüz və pergola idarəsi — günəş və temperatur sensoruna bağlı',
        ru: 'Управление электрокарнизами, жалюзи и перголой — по датчикам солнца и температуры',
        en: 'Motorised curtains, blinds and pergola control — driven by sun and temperature sensors',
      },
      {
        az: 'Su sızması aşkarlanması və avtomatik vana kəsimi',
        ru: 'Обнаружение протечки и автоматическое перекрытие воды',
        en: 'Leak detection with automatic water shut-off',
      },
      {
        az: 'Multiroom audio və video, TV-lərin vahid idarəsi',
        ru: 'Multiroom аудио и видео, единое управление телевизорами',
        en: 'Multiroom audio and video with unified TV control',
      },
      {
        az: 'Enerji monitoringi — hansı xəttin nə qədər yediyini görmək',
        ru: 'Мониторинг энергопотребления — видно, сколько потребляет каждая линия',
        en: 'Energy monitoring — see exactly which circuit consumes what',
      },
      {
        az: 'Səsli idarə və smart kilidlərin inteqrasiyası',
        ru: 'Голосовое управление и интеграция умных замков',
        en: 'Voice control and smart lock integration',
      },
      {
        az: 'Təmirdən sonrakı obyektlər üçün simsiz həllər — divar sökülmür',
        ru: 'Беспроводные решения для готовых объектов — без вскрытия стен',
        en: 'Wireless options for finished interiors — no walls torn open',
      },
    ],
    useCases: [
      { az: 'Mənzil və yeni tikili evlər', ru: 'Квартиры и новостройки', en: 'Apartments and new builds' },
      { az: 'Həyət evləri və villalar', ru: 'Частные дома и виллы', en: 'Houses and villas' },
      { az: 'Bağ evləri — uzaqdan nəzarət', ru: 'Загородные дома — удалённый контроль', en: 'Country houses — remote monitoring' },
      { az: 'Kirayə verilən mənzillər', ru: 'Сдаваемые в аренду квартиры', en: 'Rental apartments' },
    ],
    equipment: ['KNX', 'Zigbee', 'Z-Wave', 'Shelly', 'Sonoff', 'Home Assistant', 'Loxone', 'Somfy'],
    faq: [
      {
        q: { az: 'Təmir bitibsə smart ev qurula bilər?', ru: 'Можно ли сделать умный дом, если ремонт уже закончен?', en: 'Can a smart home be installed after the renovation is finished?' },
        a: {
          az: 'Bəli. Simsiz protokollar (Zigbee, Z-Wave, Wi-Fi relelər) mövcud açarların arxasına və paylayıcı qutulara quraşdırılır — divar sökülmür. Funksional baxımdan kabelli KNX sistemindən bir az məhdud olur, amma işıq, pərdə, iqlim və sensorların 80-85%-i problemsiz işləyir.',
          ru: 'Да. Беспроводные протоколы (Zigbee, Z-Wave, Wi-Fi реле) монтируются за существующими выключателями и в распределительных коробках — стены не вскрываются. Функционально это немного ограниченнее проводного KNX, но 80–85% задач по свету, шторам, климату и датчикам решается без проблем.',
          en: 'Yes. Wireless protocols (Zigbee, Z-Wave, Wi-Fi relays) fit behind existing switches and inside junction boxes, so no walls are opened. It is slightly more limited than wired KNX, but 80–85% of lighting, shading, climate and sensor functions work without compromise.',
        },
      },
      {
        q: { az: 'İnternet kəsiləndə ev işləyəcək?', ru: 'Будет ли дом работать при отключении интернета?', en: 'Will the house work if the internet goes down?' },
        a: {
          az: 'Bəli — çünki məntiqi buluda yazmırıq. Ssenarilər, cədvəllər və sensor reaksiyaları evin içindəki kontrollerdə saxlanılır. İnternet kəsiləndə yalnız uzaqdan telefon girişi dayanır; divar açarları, sensorlar və avtomatik ssenarilər işləməyə davam edir.',
          ru: 'Да — потому что логика не живёт в облаке. Сценарии, расписания и реакции на датчики хранятся в локальном контроллере. При потере интернета пропадает только удалённый доступ с телефона; настенные выключатели, датчики и автоматические сценарии продолжают работать.',
          en: 'Yes — because the logic does not live in the cloud. Scenes, schedules and sensor reactions are stored on a controller inside the house. Losing the internet only removes remote phone access; wall switches, sensors and automated scenes keep running.',
        },
      },
      {
        q: { az: 'Sonradan sistemi genişləndirmək olar?', ru: 'Можно ли расширить систему позже?', en: 'Can the system be extended later?' },
        a: {
          az: 'Layihəni elə qururuq ki, olsun. Paylayıcı panelə ehtiyat yer, kabel kanalına ehtiyat boru və kontrollerdə ehtiyat kanal saxlanılır. Bir otaq və ya bir funksiya sonradan əlavə edilə bilər — bütün sistem yenidən qurulmur.',
          ru: 'Мы проектируем так, чтобы это было возможно. В щите оставляется запас места, в трассах — запасная труба, в контроллере — свободные каналы. Комнату или функцию можно добавить позже без перестройки всей системы.',
          en: 'We design for that. The panel keeps spare space, the conduit keeps a spare duct and the controller keeps free channels. A room or a function can be added later without rebuilding the whole system.',
        },
      },
    ],
  },

  // ----------------------------------------------------------- SMART OFİS / BMS
  {
    slug: 'bina-avtomatlasdirmasi',
    group: 'automation',
    icon: 'building',
    featured: true,
    title: { az: 'Smart ofis və bina avtomatlaşdırması (BMS)', ru: 'Умный офис и автоматизация зданий (BMS)', en: 'Smart office and building management (BMS)' },
    short: {
      az: 'Bir binanın işıq, HVAC, enerji və giriş sistemləri vahid dispetçer panelində — operativ xərcləri azaldan real nəzarətlə.',
      ru: 'Освещение, HVAC, энергия и доступ здания в единой диспетчерской панели — с реальным контролем операционных затрат.',
      en: 'Lighting, HVAC, energy and access of a whole building in one operator dashboard — with real control over operating costs.',
    },
    lead: {
      az: 'Kommersiya obyektində avtomatlaşdırmanın məqsədi rahatlıq deyil, pul: boş mərtəbənin soyudulmaması, iş saatından sonra işığın sönməsi, HVAC-ın cədvəllə işləməsi və nasazlığın insan görməmişdən əvvəl bilinməsi. BMS bütün bunları bir ekrana yığır və hesabat çıxarır — yəni rəhbərlik hansı zonanın nə qədər xərclədiyini rəqəmlə görür.',
      ru: 'В коммерческом объекте цель автоматизации — не комфорт, а деньги: не охлаждать пустой этаж, гасить свет после рабочего дня, держать HVAC по расписанию и узнавать о неисправности до того, как её заметит человек. BMS собирает всё это на один экран и выдаёт отчёты — руководство видит в цифрах, сколько потребляет каждая зона.',
      en: 'In a commercial building, automation is about money rather than comfort: not cooling an empty floor, switching lights off after hours, running HVAC on schedule and learning about a fault before a person notices it. A BMS brings all of this onto one screen and reports on it — so management sees in numbers what each zone actually costs.',
    },
    features: [
      { az: 'Zona əsaslı işıq və iştirak sensorları ilə avtomatik söndürmə', ru: 'Зональный свет и автоматическое отключение по датчикам присутствия', en: 'Zoned lighting with occupancy-based automatic switch-off' },
      { az: 'HVAC cədvəli, temperatur zonaları və uzaqdan dispetçer nəzarəti', ru: 'Расписание HVAC, температурные зоны и удалённый диспетчерский контроль', en: 'HVAC scheduling, temperature zoning and remote operator control' },
      { az: 'Enerji sayğaclarının oxunması və mərtəbə/zona üzrə hesabat', ru: 'Опрос счётчиков энергии и отчётность по этажам и зонам', en: 'Energy meter polling with per-floor and per-zone reporting' },
      { az: 'Generator, UPS və nasos qruplarının monitoringi', ru: 'Мониторинг генератора, ИБП и насосных групп', en: 'Monitoring of generators, UPS and pump groups' },
      { az: 'Avadanlıq nasazlığında SMS/e-poçt/Telegram bildirişi', ru: 'Оповещения по SMS, e-mail и Telegram при неисправности', en: 'SMS, email and Telegram alerts on equipment faults' },
      { az: 'Yanğın və giriş sistemləri ilə inteqrasiya — alarm zamanı avtomatik ssenari', ru: 'Интеграция с пожарной системой и СКУД — автоматический сценарий по тревоге', en: 'Integration with fire and access systems — automatic scenario on alarm' },
      { az: 'Modbus, BACnet, KNX protokolları üzərindən mövcud avadanlığa qoşulma', ru: 'Подключение существующего оборудования по Modbus, BACnet, KNX', en: 'Connecting existing equipment over Modbus, BACnet and KNX' },
    ],
    useCases: [
      { az: 'Ofis binaları və biznes mərkəzləri', ru: 'Офисные здания и бизнес-центры', en: 'Office buildings and business centres' },
      { az: 'Otellər və hostellər', ru: 'Отели и хостелы', en: 'Hotels and hostels' },
      { az: 'Ticarət mərkəzləri və marketlər', ru: 'Торговые центры и супермаркеты', en: 'Shopping centres and supermarkets' },
      { az: 'Anbar və istehsalat sahələri', ru: 'Склады и производственные площадки', en: 'Warehouses and production sites' },
    ],
    equipment: ['KNX', 'BACnet', 'Modbus', 'Siemens', 'Schneider Electric', 'Carel', 'Niagara'],
    faq: [
      {
        q: { az: 'Mövcud bina üçün də edilir, yoxsa yalnız tikinti mərhələsində?', ru: 'Делается ли это в существующем здании или только на этапе стройки?', en: 'Does this work in an existing building or only during construction?' },
        a: {
          az: 'İkisi də. Mövcud binada əvvəlcə audit edirik: hansı avadanlıq var, nəyin protokolu var, nə dəyişməlidir. Çox vaxt kondisioner, generator və sayğaclar onsuz da rəqəmsal interfeysə sahib olur — onları oxumaq üçün avadanlığı dəyişmək lazım gəlmir, yalnız şlüz və kontroller əlavə olunur.',
          ru: 'И то, и другое. В существующем здании мы начинаем с аудита: какое оборудование есть, у чего есть протокол, что нужно менять. Часто кондиционеры, генератор и счётчики уже имеют цифровой интерфейс — чтобы их опрашивать, оборудование менять не нужно, добавляются только шлюз и контроллер.',
          en: 'Both. In an existing building we start with an audit: what equipment is there, what speaks a protocol, what has to be replaced. Chillers, generators and meters usually already have a digital interface — reading them needs a gateway and controller, not new equipment.',
        },
      },
      {
        q: { az: 'Qənaət real olaraq nə qədər olur?', ru: 'Какая экономия получается на практике?', en: 'How much does it actually save?' },
        a: {
          az: 'Dürüst cavab: obyektdən asılıdır və əvvəlcədən zəmanətli rəqəm vermək olmaz. Qənaət mövcud vəziyyətdən gəlir — əgər bina indi gecə də tam işləyirsə, effekt böyük olur; əgər onsuz da cədvəllə idarə olunursa, effekt kiçikdir. Ona görə audit mərhələsində mövcud istehlakı ölçürük və hesablamanı real sayğac göstəriciləri üzərində qururuq, şüar üzərində deyil.',
          ru: 'Честный ответ: зависит от объекта, и гарантировать цифру заранее нельзя. Экономия берётся из текущего состояния — если здание сейчас работает ночью в полную силу, эффект большой; если оно и так идёт по расписанию, эффект небольшой. Поэтому на этапе аудита мы измеряем фактическое потребление и строим расчёт на показаниях счётчиков, а не на лозунгах.',
          en: 'The honest answer: it depends on the building, and no figure can be guaranteed up front. Savings come from the current baseline — if the building runs at full load at night, the effect is large; if it already runs on a schedule, it is small. That is why the audit measures actual consumption and the business case is built on meter readings rather than slogans.',
        },
      },
    ],
  },

  // -------------------------------------------------------------- VİDEO NƏZARƏT
  {
    slug: 'video-nezaret',
    group: 'security',
    icon: 'camera',
    featured: true,
    title: { az: 'Video nəzarət sistemləri (CCTV)', ru: 'Системы видеонаблюдения (CCTV)', en: 'Video surveillance systems (CCTV)' },
    short: {
      az: 'Gecə də nömrəni oxuyan, arxivi itirməyən və lazım olanda hadisəni saniyələr içində tapan nəzarət sistemi.',
      ru: 'Видеонаблюдение, которое читает номер и ночью, не теряет архив и находит нужное событие за секунды.',
      en: 'Surveillance that still reads a plate at night, never loses the archive and finds the incident in seconds.',
    },
    lead: {
      az: 'Kamera sisteminin dəyəri kameranın sayı ilə deyil, lazım olan anda görüntünün istifadəyə yararlı olması ilə ölçülür. Çox obyektdə problem kameranın pis olması deyil — yerləşdirmənin səhv olması, arxivin 3 gün sonra silinməsi və heç kimin sistemə baxmamasıdır. Biz layihəni əks tərəfdən qururuq: hansı hadisələri sübut etmək lazımdır — ona uyğun kamera, obyektiv, işıqlanma, arxiv müddəti və axtarış məntiqi seçilir.',
      ru: 'Ценность системы видеонаблюдения измеряется не числом камер, а тем, пригодна ли запись в нужный момент. На многих объектах проблема не в плохих камерах — а в неверном размещении, архиве, который стирается через три дня, и в том, что никто в систему не смотрит. Мы проектируем с конца: какие события нужно доказывать — под это и подбираются камера, объектив, освещение, глубина архива и логика поиска.',
      en: 'The value of a CCTV system is not the number of cameras but whether the footage is usable when it matters. On many sites the problem is not poor cameras — it is wrong placement, an archive that overwrites after three days, and nobody ever looking at it. We design backwards: what incidents must be provable, and from that we choose the camera, lens, lighting, retention and search logic.',
    },
    features: [
      { az: 'Obyekt üzrə kamera yerləşmə planı — kor zonaların əvvəlcədən hesablanması', ru: 'План размещения камер по объекту — слепые зоны считаются заранее', en: 'Camera layout plan per site — blind spots calculated in advance' },
      { az: 'Gecə görüntüsü: IR, ağ işıq və ya aşağı işıqda rəngli (ColorVu tipli) kameralar', ru: 'Ночное изображение: IR, белая подсветка или цветные камеры для низкой освещённости', en: 'Night imaging: IR, white-light or low-light colour (ColorVu type) cameras' },
      { az: 'Avtomobil nömrəsinin oxunması (ANPR) və giriş şlaqbaumu ilə inteqrasiya', ru: 'Распознавание автономеров (ANPR) и интеграция со шлагбаумом', en: 'Licence plate recognition (ANPR) with barrier integration' },
      { az: 'Üz tanıma və insan/avtomobil ayırd edən analitika — yalan alarmı azaldır', ru: 'Распознавание лиц и аналитика «человек/машина» — меньше ложных тревог', en: 'Face recognition and human/vehicle analytics — fewer false alarms' },
      { az: 'Arxiv hesabı: RAID-li NVR, disk ömrü və 15–30–90 günlük saxlama variantları', ru: 'Расчёт архива: NVR с RAID, ресурс дисков и варианты хранения 15–30–90 дней', en: 'Archive sizing: NVR with RAID, disk endurance and 15/30/90-day retention options' },
      { az: 'Telefon və kompüterdən uzaqdan izləmə, çoxobyektli vahid panel', ru: 'Удалённый просмотр с телефона и ПК, единая панель для нескольких объектов', en: 'Remote viewing from phone and desktop, one panel for multiple sites' },
      { az: 'Kassa sistemləri ilə inteqrasiya — çek və görüntünün üst-üstə düşməsi', ru: 'Интеграция с кассой — совпадение чека и видеозаписи', en: 'POS integration — receipt and footage matched on one timeline' },
    ],
    useCases: [
      { az: 'Mağaza, market və restoranlar', ru: 'Магазины, супермаркеты и рестораны', en: 'Shops, supermarkets and restaurants' },
      { az: 'Anbar, karxana və istehsalat', ru: 'Склады, карьеры и производство', en: 'Warehouses, quarries and production' },
      { az: 'Yaşayış kompleksləri və həyət evləri', ru: 'ЖК и частные дома', en: 'Residential complexes and private houses' },
      { az: 'Ofis, klinika və təhsil müəssisələri', ru: 'Офисы, клиники и учебные заведения', en: 'Offices, clinics and schools' },
    ],
    equipment: ['Hikvision', 'Dahua', 'Uniview', 'Axis', 'Milesight', 'Synology Surveillance'],
    faq: [
      {
        q: { az: 'Neçə kamera lazımdır?', ru: 'Сколько нужно камер?', en: 'How many cameras do I need?' },
        a: {
          az: 'Sualı tərsinə qoymaq lazımdır: hansı nöqtələri sübut etmək istəyirsən? Kassa, giriş-çıxış, anbar qapısı, pul seyfi, avtomobil girişi — bunlar prioritetdir. Qalan sahələr ümumi baxış kameraları ilə örtülür. Praktikada kiçik mağaza 4–8, orta market 16–24, çoxmərtəbəli obyekt 32+ kamera ilə örtülür, amma dəqiq rəqəm obyekt planına baxandan sonra çıxır.',
          ru: 'Вопрос стоит перевернуть: какие точки нужно доказывать? Касса, входы-выходы, дверь склада, сейф, въезд машин — это приоритет. Остальное закрывается обзорными камерами. На практике небольшой магазин — 4–8, средний супермаркет — 16–24, многоэтажный объект — 32+, но точная цифра появляется после разбора плана объекта.',
          en: 'Turn the question around: which points must be provable? Tills, entrances and exits, the stockroom door, the safe, the vehicle gate — those come first. The rest is covered by overview cameras. In practice a small shop takes 4–8, a mid-size supermarket 16–24, a multi-storey site 32+, but the real number comes from the floor plan.',
        },
      },
      {
        q: { az: 'Arxiv nə qədər saxlanılmalıdır?', ru: 'Сколько должен храниться архив?', en: 'How long should the archive be kept?' },
        a: {
          az: 'Minimum 15 gün praktik hədddir, çünki problem çox vaxt bir həftə sonra üzə çıxır. Ticarət və anbarda 30 gün tövsiyə edirik, mübahisəli sahələrdə (nəqliyyat, inşaat) 60–90 gün. Müddət disk həcmi, kamera sayı, çözünürlük və kodlaşdırma (H.265+) ilə hesablanır — layihədə bu rəqəm yazılı göstərilir ki, sonradan "arxiv yoxdur" sürprizi olmasın.',
          ru: 'Минимум 15 дней — практический порог, потому что проблема часто всплывает через неделю. Для торговли и склада рекомендуем 30 дней, для спорных сфер (транспорт, стройка) — 60–90. Срок считается по объёму дисков, числу камер, разрешению и кодеку (H.265+) — в проекте эта цифра указывается письменно, чтобы потом не было сюрприза «архива нет».',
          en: 'Fifteen days is the practical floor, because problems usually surface a week later. For retail and warehousing we recommend 30 days, and 60–90 for dispute-heavy sectors such as transport and construction. Retention is calculated from disk capacity, camera count, resolution and codec (H.265+), and the figure is written into the design so nobody later discovers the archive is gone.',
        },
      },
    ],
  },

  // -------------------------------------------------------- GİRİŞ-ÇIXIŞ NƏZARƏTİ
  {
    slug: 'giris-nezaret-sistemi',
    group: 'security',
    icon: 'badge',
    title: { az: 'Giriş-çıxış nəzarəti və domofon', ru: 'СКУД и домофония', en: 'Access control and intercom' },
    short: {
      az: 'Kimin, hansı qapıdan, hansı saatda keçdiyini bilmək — və lazım olmayanı buraxmamaq.',
      ru: 'Знать, кто, через какую дверь и во сколько прошёл — и не пускать лишних.',
      en: 'Know who went through which door and when — and keep everyone else out.',
    },
    lead: {
      az: 'Giriş nəzarəti iki fərqli problemi həll edir: təhlükəsizlik və intizam. Birincisi — kənar adamın içəri girməməsi. İkincisi — işçinin real gəliş-gediş saatının kadr sisteminə obyektiv düşməsi. Kart, barmaq izi, üz tanıma və mobil açar variantları var; seçim obyektin gediş-gəliş sıxlığından və gigiyena tələbindən asılıdır.',
      ru: 'СКУД решает две разные задачи: безопасность и дисциплину. Первая — не пустить посторонних. Вторая — чтобы реальное время прихода и ухода сотрудника объективно попадало в кадровую систему. Есть карты, отпечаток, распознавание лица и мобильный ключ; выбор зависит от плотности потока и гигиенических требований объекта.',
      en: 'Access control solves two separate problems: security and discipline. The first is keeping outsiders out. The second is getting objective arrival and departure times into the HR system. Cards, fingerprints, face recognition and mobile keys are all options; the choice depends on traffic density and hygiene requirements.',
    },
    features: [
      { az: 'Kart, barmaq izi, üz tanıma, PIN və mobil açar — qarışıq rejimlər', ru: 'Карта, отпечаток, лицо, PIN и мобильный ключ — смешанные режимы', en: 'Card, fingerprint, face, PIN and mobile key — mixed modes' },
      { az: 'İş vaxtının uçotu (time attendance) və HR hesabatlarının avtomatik çıxarılması', ru: 'Учёт рабочего времени и автоматические HR-отчёты', en: 'Time and attendance tracking with automatic HR reports' },
      { az: 'Zona və saat üzrə icazə qaydaları — kim hara, nə vaxt girə bilər', ru: 'Правила доступа по зонам и времени — кто куда и когда может войти', en: 'Zone and time-based rules — who may enter where and when' },
      { az: 'Turniket, elektromaqnit kilid, avtomatik qapı və şlaqbaum idarəsi', ru: 'Управление турникетом, электромагнитным замком, автодверью и шлагбаумом', en: 'Control of turnstiles, maglocks, automatic doors and barriers' },
      { az: 'Video domofon — mənzil, ofis və çoxmənzilli bina həlləri', ru: 'Видеодомофон — для квартиры, офиса и многоквартирного дома', en: 'Video intercom for apartments, offices and multi-unit buildings' },
      { az: 'Yanğın alarmı ilə inteqrasiya — təhlükə zamanı qapıların avtomatik açılması', ru: 'Интеграция с пожарной сигнализацией — автоматическое разблокирование дверей', en: 'Fire alarm integration — doors unlock automatically on alarm' },
      { az: 'Qonaq rejimi və müvəqqəti icazələr', ru: 'Гостевой режим и временные пропуска', en: 'Guest mode and temporary passes' },
    ],
    useCases: [
      { az: 'Ofis və biznes mərkəzləri', ru: 'Офисы и бизнес-центры', en: 'Offices and business centres' },
      { az: 'İstehsalat və anbarlar', ru: 'Производство и склады', en: 'Production sites and warehouses' },
      { az: 'Yaşayış kompleksləri', ru: 'Жилые комплексы', en: 'Residential complexes' },
      { az: 'Klinika, laboratoriya və təhsil ocaqları', ru: 'Клиники, лаборатории и учебные заведения', en: 'Clinics, laboratories and schools' },
    ],
    equipment: ['ZKTeco', 'Hikvision', 'Suprema', 'Dahua', 'BAS-IP', 'Came', 'Nice'],
    faq: [
      {
        q: { az: 'Barmaq izi, yoxsa üz tanıma?', ru: 'Отпечаток или распознавание лица?', en: 'Fingerprint or face recognition?' },
        a: {
          az: 'Üz tanıma sürətlidir, təmassızdır və sıx axında daha yaxşıdır — səhər 200 nəfərin eyni vaxtda girdiyi obyektdə üstündür. Barmaq izi ucuzdur və kiçik kollektivdə kifayətdir, amma əlin yaş, tozlu və ya zədəli olduğu istehsalat şəraitində oxunmama problemi yaradır. Praktikada ən davamlı seçim kart + biometrik kombinasiyasıdır.',
          ru: 'Распознавание лица быстрее, бесконтактно и лучше при плотном потоке — на объекте, где утром заходят 200 человек одновременно, оно выигрывает. Отпечаток дешевле и достаточен для небольшого коллектива, но на производстве с влажными, пыльными или повреждёнными руками даёт отказы считывания. На практике самый устойчивый вариант — комбинация карты и биометрии.',
          en: 'Face recognition is fast, contactless and better at high throughput — on a site where 200 people arrive at once it wins. Fingerprints are cheaper and fine for a small team, but fail to read on industrial sites where hands are wet, dusty or damaged. In practice the most robust choice is card plus biometrics together.',
        },
      },
    ],
  },

  // ---------------------------------------------------- YANĞIN VƏ MÜHAFİZƏ ALARMI
  {
    slug: 'yangin-ve-alarm',
    group: 'security',
    icon: 'alarm',
    title: { az: 'Yanğın siqnalizasiyası və mühafizə alarmı', ru: 'Пожарная сигнализация и охранная тревога', en: 'Fire alarm and intruder alarm' },
    short: {
      az: 'Normativə uyğun yanğın sistemi və yalan alarm vermədən işləyən mühafizə siqnalizasiyası.',
      ru: 'Нормативная пожарная система и охранная сигнализация, работающая без ложных тревог.',
      en: 'A code-compliant fire system and an intruder alarm that does not cry wolf.',
    },
    lead: {
      az: 'Bu iki sistem bir-birinə bənzəsə də məqsədləri fərqlidir: yanğın sistemi insanı xilas etmək üçün normativlə qurulur və yoxlanılır, mühafizə alarmı isə əmlakı qorumaq üçün ssenariyə görə qurulur. Hər ikisində əsas keyfiyyət meyarı eynidir — lazım olanda işləməsi və lazım olmayanda susması. Yalan alarm sistemi öldürür, çünki bir müddət sonra heç kim ona reaksiya vermir.',
      ru: 'Эти две системы похожи, но цели у них разные: пожарная строится и проверяется по нормативу, чтобы спасать людей, охранная — по сценарию, чтобы защищать имущество. Критерий качества у обеих одинаков: срабатывать, когда нужно, и молчать, когда не нужно. Ложные тревоги убивают систему — через некоторое время на неё просто перестают реагировать.',
      en: 'The two systems look alike but serve different ends: a fire system is engineered and tested against code to save people, an intruder alarm is engineered around a scenario to protect property. The quality test is the same for both — fire when it should, stay silent when it should not. False alarms kill a system, because after a while nobody reacts to it.',
    },
    features: [
      { az: 'Ünvanlı və konvensional yanğın siqnalizasiyası layihəsi və quraşdırılması', ru: 'Проектирование и монтаж адресной и конвенциональной пожарной сигнализации', en: 'Design and installation of addressable and conventional fire alarm systems' },
      { az: 'Duman, istilik və qaz detektorları, əl çağırış düymələri, siren və işıqlı göstəricilər', ru: 'Дымовые, тепловые и газовые детекторы, ручные извещатели, сирены и указатели', en: 'Smoke, heat and gas detectors, manual call points, sirens and indicators' },
      { az: 'Hərəkət, qapı-pəncərə, şüşə sınması və titrəyiş sensorları ilə mühafizə alarmı', ru: 'Охранная сигнализация с датчиками движения, открытия, разбития стекла и вибрации', en: 'Intruder alarm with motion, door-contact, glass-break and vibration sensors' },
      { az: 'Mərkəzi pulta və mobil tətbiqə ötürülmə, siyahı üzrə zəng/SMS bildirişi', ru: 'Передача на пульт и в мобильное приложение, оповещение звонком и SMS по списку', en: 'Transmission to a monitoring centre and mobile app, with call and SMS escalation lists' },
      { az: 'Video ilə doğrulama — alarm anında görüntünün avtomatik açılması', ru: 'Видеоверификация — автоматический вывод картинки в момент тревоги', en: 'Video verification — footage opens automatically at the moment of alarm' },
      { az: 'Təhlükəsizlik düyməsi (panic button) və hücum altında sakit alarm', ru: 'Тревожная кнопка и тихая тревога при нападении', en: 'Panic button and silent duress alarm' },
      { az: 'Dövri texniki yoxlama və test aktlarının sənədləşdirilməsi', ru: 'Периодические проверки и документирование актов испытаний', en: 'Periodic inspections with documented test records' },
    ],
    useCases: [
      { az: 'İctimai iaşə və ticarət obyektləri', ru: 'Общепит и торговые объекты', en: 'Food service and retail premises' },
      { az: 'Anbar və istehsalat sahələri', ru: 'Склады и производство', en: 'Warehouses and production facilities' },
      { az: 'Ofis və inzibati binalar', ru: 'Офисные и административные здания', en: 'Offices and administrative buildings' },
      { az: 'Mənzil və həyət evləri', ru: 'Квартиры и частные дома', en: 'Apartments and private houses' },
    ],
    equipment: ['Bosch', 'Hochiki', 'Apollo', 'Teletek', 'Paradox', 'Ajax', 'Satel'],
    faq: [
      {
        q: { az: 'Yanğın sistemi üçün sənədləşmə də edirsiniz?', ru: 'Делаете ли вы документацию для пожарной системы?', en: 'Do you also handle fire system documentation?' },
        a: {
          az: 'Bəli — layihə, icra sxemləri, avadanlıq sertifikatları, sınaq aktı və istismar təlimatı paketi təslimata daxildir. Bu sənədlər yoxlama zamanı sistemin özü qədər vacibdir; onlar olmadan düzgün qurulmuş sistem də qəbul olunmur.',
          ru: 'Да — проект, исполнительные схемы, сертификаты оборудования, акт испытаний и инструкция по эксплуатации входят в сдачу. При проверке эти документы важны не меньше самой системы; без них даже правильно смонтированная система не принимается.',
          en: 'Yes — the design, as-built drawings, equipment certificates, commissioning report and operating instructions are part of the handover. At inspection those documents matter as much as the system itself; without them even a correctly installed system is not accepted.',
        },
      },
    ],
  },

  // -------------------------------------------------------- ŞƏBƏKƏ VƏ İNFRASTRUKTUR
  {
    slug: 'sebeke-ve-server',
    group: 'it',
    icon: 'network',
    featured: true,
    title: { az: 'Şəbəkə, server və IT infrastruktur', ru: 'Сеть, серверы и ИТ-инфраструктура', en: 'Networking, servers and IT infrastructure' },
    short: {
      az: 'Struktur kabel sistemindən serverə və ehtiyat nüsxəyə qədər — dayanma vaxtını minimuma salan infrastruktur.',
      ru: 'От СКС до сервера и резервного копирования — инфраструктура с минимальным простоем.',
      en: 'From structured cabling to servers and backups — infrastructure built for minimum downtime.',
    },
    lead: {
      az: 'Şirkətin IT infrastrukturu adətən o vaxt diqqət çəkir ki, dayanıb. Halbuki dayanmanın səbəbi çox vaxt bir gün əvvəl deyil, iki il əvvəl qoyulur: sənədləşdirilməmiş kabel, bir nöqtədə toplanan şəbəkə, ehtiyat nüsxəsi yoxlanılmayan server, parolu bir nəfərin bildiyi sistem. Biz infrastrukturu sənədləşdirilmiş, təkrarlanan və bərpa olunan şəkildə qururuq.',
      ru: 'На ИТ-инфраструктуру компании обращают внимание обычно тогда, когда она встала. Хотя причина простоя закладывается не вчера, а два года назад: недокументированная кабельная сеть, единая точка отказа, сервер с непроверенным бэкапом, система, пароль к которой знает один человек. Мы строим инфраструктуру документированной, воспроизводимой и восстановимой.',
      en: 'A company usually notices its IT infrastructure the day it stops. Yet the cause of that outage was laid two years earlier: undocumented cabling, a single point of failure, a server whose backup was never tested, a system only one person has the password to. We build infrastructure that is documented, reproducible and recoverable.',
    },
    features: [
      { az: 'Struktur kabel sistemi (SKS) — layihə, sertifikatlı quraşdırma və test protokolu', ru: 'СКС — проект, сертифицированный монтаж и протокол тестирования', en: 'Structured cabling — design, certified installation and test reports' },
      { az: 'Server şkafı, patç panel, soğutma və kabel marşrutlarının nizamlanması', ru: 'Серверный шкаф, патч-панели, охлаждение и организация кабельных трасс', en: 'Server racks, patch panels, cooling and tidy cable routing' },
      { az: 'Wi-Fi örtük layihəsi — heatmap, kanal planı, roaming və qonaq şəbəkəsi', ru: 'Проект Wi-Fi покрытия — heatmap, план каналов, роуминг и гостевая сеть', en: 'Wi-Fi coverage design — heatmaps, channel plan, roaming and guest network' },
      { az: 'VLAN segmentasiyası, firewall, VPN və uzaqdan giriş', ru: 'Сегментация VLAN, firewall, VPN и удалённый доступ', en: 'VLAN segmentation, firewall, VPN and remote access' },
      { az: 'Virtualizasiya, fayl server, domen (AD) və korporativ poçt', ru: 'Виртуализация, файловый сервер, домен (AD) и корпоративная почта', en: 'Virtualisation, file servers, Active Directory and corporate email' },
      { az: 'Ehtiyat nüsxə strategiyası — 3-2-1 qaydası və bərpanın real testi', ru: 'Стратегия резервного копирования — правило 3-2-1 и реальный тест восстановления', en: 'Backup strategy — the 3-2-1 rule and an actual restore test' },
      { az: 'UPS, generator qoşulması və elektrik ehtiyatı planı', ru: 'ИБП, подключение генератора и план резервирования питания', en: 'UPS, generator tie-in and power redundancy planning' },
      { az: 'İnfrastrukturun sənədləşdirilməsi — sxem, parol seyfi, inventar', ru: 'Документирование инфраструктуры — схемы, парольный сейф, инвентаризация', en: 'Infrastructure documentation — diagrams, password vault, asset inventory' },
    ],
    useCases: [
      { az: 'Yeni ofisin sıfırdan qurulması', ru: 'Запуск нового офиса с нуля', en: 'Fitting out a new office from scratch' },
      { az: 'Filial şəbəkəsinin birləşdirilməsi', ru: 'Объединение филиальной сети', en: 'Connecting a branch network' },
      { az: 'Köhnə şəbəkənin auditi və sağlamlaşdırılması', ru: 'Аудит и оздоровление старой сети', en: 'Auditing and remediating a legacy network' },
      { az: 'Anbar və istehsalatda sənaye şəbəkəsi', ru: 'Промышленная сеть на складе и производстве', en: 'Industrial networking in warehouses and plants' },
    ],
    equipment: ['Cisco', 'Ubiquiti UniFi', 'MikroTik', 'Aruba', 'Fortinet', 'Synology', 'VMware', 'Proxmox'],
    faq: [
      {
        q: { az: 'Mövcud şəbəkəni tam dəyişmək lazımdır?', ru: 'Нужно ли полностью менять существующую сеть?', en: 'Does the existing network have to be replaced entirely?' },
        a: {
          az: 'Çox vaxt yox. Audit nəticəsində adətən məlum olur ki, problem bütün infrastrukturda deyil, 2-3 kritik nöqtədədir: yüklənmiş bir kommutator, səhv konfiqurasiya, paylaşılmış bir VLAN, ehtiyatsız bir xətt. Biz əvvəlcə həmin nöqtələri göstəririk və mərhələli plan veririk — hansı addım indi lazımdır, hansı gələn il. Hər şeyi birdən dəyişmək satıcıya sərfəlidir, müştəriyə həmişə yox.',
          ru: 'Чаще всего нет. Аудит обычно показывает, что проблема не во всей инфраструктуре, а в 2–3 критических точках: перегруженный коммутатор, неверная конфигурация, один общий VLAN, линия без резерва. Мы сначала показываем эти точки и даём поэтапный план — что нужно сейчас, что в следующем году. Менять всё сразу выгодно продавцу, а не всегда клиенту.',
          en: 'Usually not. An audit normally shows the problem is not the whole estate but two or three critical points: an overloaded switch, a misconfiguration, one flat VLAN, a link with no redundancy. We show those first and give a phased plan — what is needed now and what can wait a year. Replacing everything at once suits the vendor, not always the client.',
        },
      },
    ],
  },

  // ------------------------------------------------------------ PROQRAM TƏMİNATI
  {
    slug: 'proqram-teminati',
    group: 'software',
    icon: 'code',
    featured: true,
    title: { az: 'Proqram təminatı, veb və inteqrasiya', ru: 'Разработка ПО, веб и интеграции', en: 'Software, web and integrations' },
    short: {
      az: 'Sayt, daxili sistem, hesabat paneli və mövcud proqramların bir-birinə qoşulması.',
      ru: 'Сайт, внутренняя система, панель отчётности и связка существующих программ между собой.',
      en: 'Websites, internal systems, reporting dashboards and getting existing software to talk to each other.',
    },
    lead: {
      az: 'Avadanlıq məlumat toplayır, proqram onu qərara çevirir. Bizim proqram tərəfindəki işimiz üç formada olur: sıfırdan daxili sistem yazmaq (anbar, sifariş, servis, iş vaxtı uçotu), mövcud sistemləri bir-birinə qoşmaq (CRM ↔ sayt ↔ anbar ↔ nəzarət sistemi) və məlumatı rəhbərin baxıb qərar verəcəyi bir panelə yığmaq. Biz "sizə ERP lazımdır" deyib başlamırıq — əvvəlcə hansı prosesin əl ilə işlədiyinə baxırıq.',
      ru: 'Оборудование собирает данные, программа превращает их в решения. Наша работа на стороне ПО бывает трёх видов: написать внутреннюю систему с нуля (склад, заказы, сервис, учёт времени), связать существующие системы между собой (CRM ↔ сайт ↔ склад ↔ система контроля) и собрать данные в панель, по которой руководитель принимает решение. Мы не начинаем словами «вам нужна ERP» — сначала смотрим, какой процесс работает вручную.',
      en: 'Hardware collects data; software turns it into decisions. Our software work takes three shapes: building an internal system from scratch (inventory, orders, service, time tracking), wiring existing systems together (CRM ↔ website ↔ inventory ↔ control system), and pulling the data into one dashboard a manager actually decides from. We do not open with "you need an ERP" — we start by finding which process still runs by hand.',
    },
    features: [
      { az: 'Korporativ sayt və onlayn mağaza — sürətli, SEO-ya uyğun, çoxdilli', ru: 'Корпоративный сайт и интернет-магазин — быстрый, SEO-готовый, многоязычный', en: 'Corporate websites and online stores — fast, SEO-ready, multilingual' },
      { az: 'Daxili idarəetmə sistemləri: anbar, sifariş, servis çağırışları, təchizat', ru: 'Внутренние системы: склад, заказы, сервисные обращения, снабжение', en: 'Internal systems: inventory, orders, service tickets, procurement' },
      { az: 'CRM quraşdırılması və biznes proseslərinin köçürülməsi (Bitrix24 və analoqları)', ru: 'Внедрение CRM и перенос бизнес-процессов (Bitrix24 и аналоги)', en: 'CRM implementation and migration of business processes (Bitrix24 and similar)' },
      { az: 'Hesabat panelləri — satış, anbar, servis və enerji göstəriciləri bir ekranda', ru: 'Панели отчётности — продажи, склад, сервис и энергетика на одном экране', en: 'Reporting dashboards — sales, stock, service and energy on one screen' },
      { az: 'API inteqrasiyaları: ödəniş, kuryer, mühasibat, 1C, kassa sistemləri', ru: 'API-интеграции: платежи, доставка, бухгалтерия, 1С, кассы', en: 'API integrations: payments, delivery, accounting, 1C, POS systems' },
      { az: 'Telegram/WhatsApp botları və bildiriş avtomatlaşdırması', ru: 'Боты в Telegram/WhatsApp и автоматизация оповещений', en: 'Telegram and WhatsApp bots with notification automation' },
      { az: 'Nəzarət və avtomatlaşdırma sistemlərinin verilənlərinin biznes sistemlərinə ötürülməsi', ru: 'Передача данных систем контроля и автоматизации в бизнес-системы', en: 'Piping data from control and automation systems into business systems' },
    ],
    useCases: [
      { az: 'Əl ilə Excel-də idarə olunan proseslər', ru: 'Процессы, которые ведутся вручную в Excel', en: 'Processes still run by hand in Excel' },
      { az: 'Bir-biri ilə danışmayan 3-4 proqram', ru: '3–4 программы, которые не общаются между собой', en: 'Three or four systems that do not talk to each other' },
      { az: 'Rəhbərliyə vahid hesabat lazım olan şirkətlər', ru: 'Компании, которым нужна единая отчётность для руководства', en: 'Companies that need one report for management' },
      { az: 'Onlayn satışa keçən ənənəvi biznes', ru: 'Традиционный бизнес, выходящий в онлайн-продажи', en: 'Traditional businesses moving into online sales' },
    ],
    equipment: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Python', 'Bitrix24', 'REST / API', 'Docker'],
    faq: [
      {
        q: { az: 'Hazır proqram almaq, yoxsa yazdırmaq daha düzgündür?', ru: 'Купить готовую программу или заказать разработку?', en: 'Is it better to buy off-the-shelf software or have it built?' },
        a: {
          az: 'Standart proses üçün hazır məhsul həmişə sərfəlidir — mühasibatlıq, poçt, CRM-in əsas funksiyaları. Yazdırmaq o halda mənalıdır ki, proses sizə məxsusdur və hazır məhsula sığmır, yoxsa hazır məhsulun lisenziyası illik olaraq yazdırmaqdan baha çıxır. Biz bu hesablamanı birinci görüşdə edirik və tez-tez müştəriyə "bunu yazdırmağa dəyməz, hazır həll al" deyirik.',
          ru: 'Для стандартного процесса готовый продукт почти всегда выгоднее — бухгалтерия, почта, базовые функции CRM. Разработка оправдана тогда, когда процесс специфичен и не ложится в готовый продукт, либо когда годовые лицензии выходят дороже разработки. Этот расчёт мы делаем на первой встрече и нередко говорим клиенту: «это разрабатывать не стоит, берите готовое».',
          en: 'For a standard process, off-the-shelf almost always wins — accounting, email, core CRM. Custom work makes sense when the process is genuinely yours and will not fit a packaged product, or when annual licence fees exceed the cost of building. We run that calculation at the first meeting and often tell a client to buy the ready-made option instead.',
        },
      },
    ],
  },

  // -------------------------------------------------------------- TEXNİKİ DƏSTƏK
  {
    slug: 'texniki-destek',
    group: 'it',
    icon: 'support',
    title: { az: 'Texniki dəstək və servis (SLA)', ru: 'Техническая поддержка и сервис (SLA)', en: 'Technical support and service (SLA)' },
    short: {
      az: 'Quraşdırmadan sonra sistemi yaşadan hissə: dövri baxış, nasazlığa cavab müddəti, ehtiyat avadanlıq.',
      ru: 'То, что поддерживает систему живой после монтажа: регламентные проверки, срок реакции, подменное оборудование.',
      en: 'The part that keeps a system alive after installation: scheduled checks, guaranteed response times, spare equipment.',
    },
    lead: {
      az: 'Təcrübədə sistemlər pis quraşdırıldığı üçün deyil, baxılmadığı üçün dayanır: tozlanmış detektor, dolmuş disk, köhnəlmiş firmware, iki ildir yoxlanılmayan ehtiyat nüsxə. Servis müqaviləsi bunu qrafikə salır — nə vaxt gəlinəcək, nə yoxlanılacaq, nasazlıq olanda nə qədər müddətdə cavab verilir və bu müddət pozulanda nə olur. Hamısı kağızda yazılır.',
      ru: 'На практике системы встают не потому, что их плохо смонтировали, а потому, что за ними не следят: запылённый детектор, заполненный диск, устаревшая прошивка, бэкап, не проверявшийся два года. Сервисный договор переводит это в график — когда приедем, что проверим, за какой срок отреагируем на сбой и что будет, если срок нарушен. Всё фиксируется письменно.',
      en: 'In practice systems fail not because they were badly installed but because nobody looks after them: a dust-clogged detector, a full disk, stale firmware, a backup untested for two years. A service contract puts that on a schedule — when we come, what we check, how fast we respond to a fault and what happens if we miss that window. All of it in writing.',
    },
    features: [
      { az: 'Dövri texniki baxış qrafiki və yazılı yoxlama aktı', ru: 'График регламентных проверок и письменный акт осмотра', en: 'Scheduled maintenance calendar with written inspection reports' },
      { az: 'Zəmanətli cavab müddəti (SLA) — kritik nasazlıqlar üçün ayrı müddət', ru: 'Гарантированное время реакции (SLA) — отдельный срок для критических сбоев', en: 'Guaranteed response times (SLA) — a separate window for critical faults' },
      { az: 'Uzaqdan monitoring — problem müştəri görməmişdən əvvəl bildirilir', ru: 'Удалённый мониторинг — о проблеме сообщаем раньше, чем её заметит клиент', en: 'Remote monitoring — we flag the problem before the client notices it' },
      { az: 'Ehtiyat avadanlıq fondu — kritik qurğunun dəyişdirilməsi gözləmə olmadan', ru: 'Фонд подменного оборудования — замена критичного узла без ожидания', en: 'Spare equipment pool — critical units swapped without waiting on supply' },
      { az: 'Firmware və təhlükəsizlik yeniləmələrinin idarə olunması', ru: 'Управление обновлениями прошивок и безопасности', en: 'Managed firmware and security updates' },
      { az: 'İstifadəçi təlimi və personal dəyişəndə təkrar brifinq', ru: 'Обучение пользователей и повторный брифинг при смене персонала', en: 'User training and a repeat briefing when staff change' },
    ],
    useCases: [
      { az: 'Bizim qurduğumuz sistemlər', ru: 'Системы, смонтированные нами', en: 'Systems we installed' },
      { az: 'Başqa şirkətin qurduğu, baxımsız qalan sistemlər', ru: 'Системы других подрядчиков, оставшиеся без обслуживания', en: 'Systems from other contractors left without support' },
      { az: 'Daimi IT işçisi olmayan şirkətlər', ru: 'Компании без штатного ИТ-специалиста', en: 'Companies with no in-house IT staff' },
      { az: 'Çoxfilialı şəbəkələr', ru: 'Сети с несколькими филиалами', en: 'Multi-branch networks' },
    ],
    equipment: [],
    faq: [
      {
        q: { az: 'Başqasının qurduğu sistemi dəstəyə götürürsünüz?', ru: 'Берёте ли вы на обслуживание систему, смонтированную другими?', en: 'Will you take over a system installed by someone else?' },
        a: {
          az: 'Bəli, amma əvvəlcə texniki audit edirik. Səbəb sadədir: başqasının səhvinə görə məsuliyyəti kor-koranə götürmək həm bizə, həm müştəriyə zərərlidir. Audit nəticəsində hansı hissənin sağlam olduğunu, nəyin dəyişməli olduğunu və hansı şərtlərlə SLA verə biləcəyimizi yazılı göstəririk. Bəzən audit ödənişsiz olur — obyektin həcmindən asılıdır.',
          ru: 'Да, но сначала проводим технический аудит. Причина проста: слепо брать ответственность за чужие ошибки вредно и нам, и клиенту. По итогам аудита письменно указываем, что исправно, что нужно заменить и на каких условиях мы можем дать SLA. Иногда аудит бесплатный — зависит от масштаба объекта.',
          en: 'Yes, but only after a technical audit. The reason is simple: taking blind responsibility for someone else\'s mistakes hurts both sides. The audit states in writing what is sound, what must be replaced and on what terms we can offer an SLA. Sometimes the audit is free, depending on the size of the site.',
        },
      },
    ],
  },
];

export function getService(slug) {
  return services.find((s) => s.slug === slug);
}

export function featuredServices() {
  return services.filter((s) => s.featured);
}
