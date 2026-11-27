// ============================================================================
//  PAKETLƏR VƏ KALKULYATOR PARAMETRLƏRİ
//
//  ⚠️⚠️ XƏLİL, BU FAYL ƏN VACİBİDİR — RƏQƏMLƏR UYDURMADIR, DƏYİŞ ⚠️⚠️
//
//  Mən şirkətin real qiymətlərini bilmirəm. Aşağıdaki məbləğlər yalnız
//  SƏHİFƏNİN STRUKTURUNU göstərmək üçün qoyulmuş yer tutucudur.
//  Saytı yayımlamadan əvvəl ya real qiymətləri yaz, ya da
//  showPrices = false et — o zaman qiymət yerinə "fərdi hesablama" yazılır
//  və heç bir rəqəm görünmür.
// ============================================================================

// false edəndə bütün rəqəmlər saytdan yoxa çıxır, yalnız paket məzmunu qalır.
export const showPrices = false;

export const packages = [
  {
    id: 'start',
    name: { az: 'Start', ru: 'Start', en: 'Start' },
    for: {
      az: 'Mənzil, kiçik ofis və ya mağaza',
      ru: 'Квартира, небольшой офис или магазин',
      en: 'An apartment, small office or shop',
    },
    priceFrom: '1 200', // DƏYİŞ
    currency: 'AZN',
    highlight: false,
    includes: [
      { az: '4 kameraya qədər IP video nəzarət', ru: 'IP-видеонаблюдение до 4 камер', en: 'IP surveillance for up to 4 cameras' },
      { az: 'Qeydedici və 15 günlük arxiv', ru: 'Регистратор и архив на 15 дней', en: 'Recorder with 15-day archive' },
      { az: 'Telefondan uzaqdan izləmə', ru: 'Удалённый просмотр с телефона', en: 'Remote viewing from your phone' },
      { az: 'Quraşdırma, konfiqurasiya və təlim', ru: 'Монтаж, настройка и обучение', en: 'Installation, configuration and training' },
      { az: '1 il zəmanət', ru: 'Гарантия 1 год', en: '1-year warranty' },
    ],
    notIncluded: [
      { az: 'Analitika və nömrə oxunması', ru: 'Аналитика и распознавание номеров', en: 'Analytics and plate recognition' },
      { az: 'Giriş nəzarəti', ru: 'СКУД', en: 'Access control' },
    ],
  },
  {
    id: 'business',
    name: { az: 'Business', ru: 'Business', en: 'Business' },
    for: {
      az: 'Ofis, market, klinika, orta həcmli obyekt',
      ru: 'Офис, супермаркет, клиника, средний объект',
      en: 'An office, supermarket, clinic or mid-size site',
    },
    priceFrom: '4 500', // DƏYİŞ
    currency: 'AZN',
    highlight: true,
    includes: [
      { az: '16 kameraya qədər nəzarət, insan/avtomobil analitikası', ru: 'До 16 камер, аналитика «человек/машина»', en: 'Up to 16 cameras with human/vehicle analytics' },
      { az: '30 günlük arxiv, RAID qoruması', ru: 'Архив 30 дней, защита RAID', en: '30-day archive with RAID protection' },
      { az: 'Giriş nəzarəti və iş vaxtı uçotu (2 nöqtəyə qədər)', ru: 'СКУД и учёт рабочего времени (до 2 точек)', en: 'Access control and time tracking (up to 2 points)' },
      { az: 'Şəbəkə seqmentasiyası və qonaq Wi-Fi', ru: 'Сегментация сети и гостевой Wi-Fi', en: 'Network segmentation and guest Wi-Fi' },
      { az: 'Layihə sənədləri və sxemlər', ru: 'Проектная документация и схемы', en: 'Design documentation and diagrams' },
      { az: '2 il zəmanət + 6 ay pulsuz servis', ru: 'Гарантия 2 года + 6 месяцев сервиса', en: '2-year warranty + 6 months of service' },
    ],
    notIncluded: [
      { az: 'Bina avtomatlaşdırması (BMS)', ru: 'Автоматизация здания (BMS)', en: 'Building management (BMS)' },
    ],
  },
  {
    id: 'enterprise',
    name: { az: 'Enterprise', ru: 'Enterprise', en: 'Enterprise' },
    for: {
      az: 'Yaşayış kompleksi, otel, anbar, çoxfilialı şəbəkə',
      ru: 'ЖК, отель, склад, многофилиальная сеть',
      en: 'A residential complex, hotel, warehouse or multi-branch network',
    },
    priceFrom: null, // fərdi
    currency: 'AZN',
    highlight: false,
    includes: [
      { az: 'Məhdudiyyətsiz kamera və giriş nöqtəsi', ru: 'Неограниченное число камер и точек доступа', en: 'Unlimited cameras and access points' },
      { az: 'Nömrə oxunması (ANPR), üz tanıma, perimetr analitikası', ru: 'ANPR, распознавание лиц, аналитика периметра', en: 'ANPR, face recognition and perimeter analytics' },
      { az: 'Bina avtomatlaşdırması və enerji monitoringi', ru: 'Автоматизация здания и мониторинг энергии', en: 'Building automation and energy monitoring' },
      { az: 'Ünvanlı yanğın sistemi və sənəd paketi', ru: 'Адресная пожарная система и пакет документов', en: 'Addressable fire system with the compliance pack' },
      { az: 'Çoxobyektli vahid idarəetmə paneli', ru: 'Единая панель управления несколькими объектами', en: 'One management panel across multiple sites' },
      { az: 'SLA ilə texniki dəstək və ehtiyat avadanlıq fondu', ru: 'Техподдержка по SLA и фонд подменного оборудования', en: 'SLA-backed support with a spare equipment pool' },
    ],
    notIncluded: [],
  },
];

export const pricingNotes = [
  {
    az: 'Qiymətlər obyektin sahəsi, kabel marşrutunun çətinliyi və avadanlıq sinfinə görə dəyişir. Dəqiq smeta obyektə baxışdan sonra verilir.',
    ru: 'Цены зависят от площади объекта, сложности кабельных трасс и класса оборудования. Точная смета даётся после осмотра объекта.',
    en: 'Prices depend on the area of the site, the difficulty of the cable routes and the class of equipment. A precise quote follows the site visit.',
  },
  {
    az: 'Hər təklifdə ən azı iki variant veririk: baza və peşəkar avadanlıqla. Fərqi özünüz görüb seçirsiniz.',
    ru: 'В каждом предложении минимум два варианта: на базовом и профессиональном оборудовании. Разницу вы видите и выбираете сами.',
    en: 'Every proposal carries at least two options, on budget and on professional hardware. You see the difference and choose.',
  },
  {
    az: 'Mərhələli icra mümkündür — infrastruktur gələcək genişlənmə üçün ehtiyatla qoyulur.',
    ru: 'Возможна поэтапная реализация — инфраструктура закладывается с запасом под расширение.',
    en: 'Phased delivery is possible — the infrastructure is laid with room to expand.',
  },
];

// ============================================================================
//  KALKULYATOR ƏMSALLARI
//  ⚠️ DƏYİŞ: bu əmsallar real qiymətlərinə uyğunlaşdırılmalıdır.
//  Məntiq: baza (m²-ə görə) × obyekt əmsalı × səviyyə əmsalı, sonra ±25% aralıq.
//  Hesablama tam brauzerdə aparılır, heç bir məlumat serverə göndərilmir.
// ============================================================================

export const calcSystems = [
  { id: 'cctv', label: { az: 'Video nəzarət', ru: 'Видеонаблюдение', en: 'Video surveillance' }, perSqm: 9, base: 450 },
  { id: 'access', label: { az: 'Giriş nəzarəti', ru: 'СКУД', en: 'Access control' }, perSqm: 3, base: 600 },
  { id: 'alarm', label: { az: 'Yanğın / mühafizə alarmı', ru: 'Пожарная / охранная сигнализация', en: 'Fire / intruder alarm' }, perSqm: 7, base: 400 },
  { id: 'smart', label: { az: 'Smart ev / avtomatlaşdırma', ru: 'Умный дом / автоматизация', en: 'Smart home / automation' }, perSqm: 22, base: 800 },
  { id: 'network', label: { az: 'Şəbəkə və server', ru: 'Сеть и серверы', en: 'Network and servers' }, perSqm: 11, base: 700 },
];

export const calcPropertyTypes = [
  { id: 'apartment', label: { az: 'Mənzil', ru: 'Квартира', en: 'Apartment' }, factor: 1.0, defaultArea: 120 },
  { id: 'house', label: { az: 'Həyət evi / villa', ru: 'Частный дом / вилла', en: 'House / villa' }, factor: 1.15, defaultArea: 300 },
  { id: 'office', label: { az: 'Ofis', ru: 'Офис', en: 'Office' }, factor: 1.1, defaultArea: 400 },
  { id: 'retail', label: { az: 'Mağaza / market', ru: 'Магазин / супермаркет', en: 'Shop / supermarket' }, factor: 1.2, defaultArea: 600 },
  { id: 'warehouse', label: { az: 'Anbar / istehsalat', ru: 'Склад / производство', en: 'Warehouse / production' }, factor: 0.85, defaultArea: 1500 },
  { id: 'hotel', label: { az: 'Otel', ru: 'Отель', en: 'Hotel' }, factor: 1.3, defaultArea: 1200 },
];

export const calcTiers = [
  {
    id: 'base',
    label: { az: 'Baza', ru: 'Базовый', en: 'Base' },
    factor: 1.0,
    note: { az: 'İşləyən, etibarlı həll — kütləvi seqment avadanlığı', ru: 'Работающее надёжное решение — оборудование массового сегмента', en: 'A solid working solution on mass-market equipment' },
  },
  {
    id: 'pro',
    label: { az: 'Peşəkar', ru: 'Профессиональный', en: 'Professional' },
    factor: 1.6,
    note: { az: 'Analitika, daha yaxşı gecə görüntüsü, uzun arxiv', ru: 'Аналитика, лучшее ночное изображение, долгий архив', en: 'Analytics, better night imaging, longer retention' },
  },
  {
    id: 'premium',
    label: { az: 'Premium', ru: 'Премиум', en: 'Premium' },
    factor: 2.4,
    note: { az: 'Ehtiyatlanmış sistem, premium brendlər, tam inteqrasiya', ru: 'Резервированная система, премиум-бренды, полная интеграция', en: 'Redundant system, premium brands, full integration' },
  },
];
