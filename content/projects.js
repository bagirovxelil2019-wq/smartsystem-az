// ============================================================================
//  TİPİK OBYEKT SSENARİLƏRİ
//
//  Bunlar "etdiyimiz layihələr" DEYİL — hər obyekt tipində sistemin necə
//  qurulduğunu izah edən ssenarilərdir. Şirkət yeni olduğu üçün qəsdən belə
//  yazılıb: yalan iddia yoxdur, amma müştəri öz obyektində nə alacağını görür.
//
//  ⚠️ İLK REAL OBYEKTLƏRİ TƏSLİM EDƏNDƏ:
//  1. Aşağıda `real: true` əlavə et və `year`, `city` sahələrini doldur
//  2. Şəkil çək, public/projects/ qovluğuna at, `image: '/projects/ad.jpg'` yaz
//  3. Səhifə başlığı avtomatik "Tipik ssenarilər"dən "Layihələr"ə dəyişmir —
//     onu app/[locale]/projects/page.jsx içindəki mətndən dəyişərsən
// ============================================================================

export const projects = [
  {
    slug: 'menzil-ssenarisi',
    real: false,
    sector: { az: 'Mənzil', ru: 'Квартира', en: 'Apartment' },
    title: {
      az: 'Mənzildə smart ev və əsas təhlükəsizlik',
      ru: 'Умный дом и базовая безопасность в квартире',
      en: 'Smart home and basic security in an apartment',
    },
    size: { az: '80–150 m²', ru: '80–150 м²', en: '80–150 m²' },
    image: null,
    services: ['smart-ev', 'video-nezaret'],
    scope: {
      az: 'İşıq ssenariləri, kondisioner və yerdən isitmənin vahid idarəsi, motorlu pərdələr, su sızması sensoru və avtomatik vana, giriş qapısında kamera və smart kilid.',
      ru: 'Световые сценарии, единое управление кондиционером и тёплым полом, электрокарнизы, датчик протечки с автоматическим перекрытием, камера и умный замок на входной двери.',
      en: 'Lighting scenes, unified control of air conditioning and underfloor heating, motorised curtains, a leak sensor with automatic shut-off, plus a camera and smart lock at the front door.',
    },
    challenge: {
      az: 'Mənzillərdə ən çox rast gəlinən məhdudiyyət təmirin bitmiş olmasıdır. Bu halda simsiz protokollarla işləyirik: relelər mövcud açarların arxasına yerləşdirilir, divar sökülmür.',
      ru: 'Самое частое ограничение в квартирах — ремонт уже закончен. В этом случае работаем беспроводными протоколами: реле ставятся за существующие выключатели, стены не вскрываются.',
      en: 'The most common constraint in apartments is a finished renovation. In that case we work with wireless protocols: relays go behind the existing switches and no walls are opened.',
    },
    results: [
      { az: 'Bütün işıq və iqlim bir tətbiqdən idarə olunur', ru: 'Весь свет и климат управляются из одного приложения', en: 'All lighting and climate from a single app' },
      { az: 'Evdən çıxanda hər şey bir toxunuşla sönür', ru: 'При выходе из дома всё выключается одним нажатием', en: 'Everything switches off with one tap when you leave' },
      { az: 'Su sızması anında vana bağlanır və bildiriş gəlir', ru: 'При протечке вода перекрывается мгновенно с оповещением', en: 'On a leak the valve closes immediately and an alert is sent' },
    ],
  },
  {
    slug: 'heyet-evi-ssenarisi',
    real: false,
    sector: { az: 'Həyət evi / villa', ru: 'Частный дом / вилла', en: 'House / villa' },
    title: {
      az: 'Həyət evində tam avtomatlaşdırma və perimetr nəzarəti',
      ru: 'Полная автоматизация и охрана периметра в частном доме',
      en: 'Full automation and perimeter security in a private house',
    },
    size: { az: '200–500 m² + həyət', ru: '200–500 м² + двор', en: '200–500 m² + grounds' },
    image: null,
    services: ['smart-ev', 'video-nezaret', 'yangin-ve-alarm'],
    scope: {
      az: 'Mərtəbələr üzrə işıq və iqlim zonaları, həyət işıqlandırmasının avtomatik rejimi, darvaza idarəsi, perimetr və giriş kameraları, mühafizə alarmı, su və qaz sensorları.',
      ru: 'Зоны света и климата по этажам, автоматический режим наружного освещения, управление воротами, камеры по периметру и на входе, охранная сигнализация, датчики воды и газа.',
      en: 'Lighting and climate zones per floor, automatic exterior lighting, gate control, perimeter and entrance cameras, an intruder alarm, and water and gas sensors.',
    },
    challenge: {
      az: 'Həyət evlərində əsas məsələ evin uzun müddət boş qalmasıdır. Sistem internet kəsilsə də avtonom işləməli, soyuq, sızma və qapı açılması hallarında bildiriş göndərməlidir.',
      ru: 'Главная задача в частных домах — дом подолгу стоит пустым. Система должна работать автономно даже без интернета и оповещать о переохлаждении, протечке и открытии двери.',
      en: 'The main issue with private houses is long periods standing empty. The system must run autonomously even without internet and alert on low temperature, leaks and door openings.',
    },
    results: [
      { az: 'Ssenariler yerli kontrollerdə — internet olmadan ev işləyir', ru: 'Сценарии на локальном контроллере — дом работает без интернета', en: 'Scenes run on a local controller — the house works without internet' },
      { az: 'Qış dövründə minimum temperatur avtomatik saxlanılır', ru: 'Зимой автоматически поддерживается минимальная температура', en: 'A minimum temperature is held automatically through winter' },
      { az: 'Perimetr boyunca kor zonasız örtük', ru: 'Покрытие по периметру без слепых зон', en: 'Gap-free coverage along the perimeter' },
    ],
  },
  {
    slug: 'ofis-ssenarisi',
    real: false,
    sector: { az: 'Ofis', ru: 'Офис', en: 'Office' },
    title: {
      az: 'Ofisdə giriş nəzarəti, şəbəkə və enerji idarəsi',
      ru: 'СКУД, сеть и управление энергией в офисе',
      en: 'Access control, networking and energy management in an office',
    },
    size: { az: '150–800 m²', ru: '150–800 м²', en: '150–800 m²' },
    image: null,
    services: ['giris-nezaret-sistemi', 'sebeke-ve-server', 'bina-avtomatlasdirmasi'],
    scope: {
      az: 'Girişdə üz tanıma və iş vaxtı uçotu, struktur kabel sistemi, Wi-Fi örtük layihəsi, VLAN seqmentasiyası və qonaq şəbəkəsi, iş saatından sonra işıq və kondisionerin avtomatik söndürülməsi.',
      ru: 'Распознавание лица и учёт рабочего времени на входе, СКС, проект Wi-Fi покрытия, сегментация VLAN и гостевая сеть, автоматическое отключение света и кондиционеров после рабочего дня.',
      en: 'Face recognition and time tracking at the entrance, structured cabling, a Wi-Fi coverage design, VLAN segmentation with a guest network, and automatic shutdown of lights and AC after hours.',
    },
    challenge: {
      az: 'Ofislərdə iş adətən təmirlə paralel gedir — kabel marşrutları divar bağlanmadan bitməlidir. Gecikmə bütün təmir qrafikini dayandırır, ona görə mərhələlər tikinti ilə uzlaşdırılır.',
      ru: 'В офисах работа обычно идёт параллельно с ремонтом — кабельные трассы должны быть закончены до закрытия стен. Задержка останавливает весь график ремонта, поэтому этапы согласуются со стройкой.',
      en: 'Office work usually runs alongside the fit-out — cable routes must be finished before the walls close. A delay stalls the whole renovation schedule, so stages are aligned with construction.',
    },
    results: [
      { az: 'Gəliş-gediş saatları obyektiv qeydə alınır, HR mübahisəsi bitir', ru: 'Время прихода и ухода фиксируется объективно, споры с HR прекращаются', en: 'Arrival and departure times are recorded objectively, ending HR disputes' },
      { az: 'Qonaq Wi-Fi daxili şəbəkədən tam ayrılır', ru: 'Гостевой Wi-Fi полностью отделён от внутренней сети', en: 'Guest Wi-Fi is fully separated from the internal network' },
      { az: 'Gecə və həftəsonu enerji istehlakı avtomatik azalır', ru: 'Ночью и в выходные энергопотребление снижается автоматически', en: 'Energy use drops automatically at night and on weekends' },
    ],
  },
  {
    slug: 'market-ssenarisi',
    real: false,
    sector: { az: 'Mağaza / market', ru: 'Магазин / супермаркет', en: 'Shop / supermarket' },
    title: {
      az: 'Mağazada kassa ilə sinxron nəzarət və itki idarəsi',
      ru: 'Видеонаблюдение, синхронное с кассой, и контроль потерь в магазине',
      en: 'POS-synchronised surveillance and loss control in a shop',
    },
    size: { az: '100–1000 m²', ru: '100–1000 м²', en: '100–1000 m²' },
    image: null,
    services: ['video-nezaret', 'yangin-ve-alarm', 'sebeke-ve-server'],
    scope: {
      az: 'Kassa zonaları, satış sahəsi, anbar və arxa qapı nəzarəti; kassa çeki ilə görüntünün eyni zaman xəttinə düşməsi; soyuducu avadanlıqda temperatur monitoringi; mühafizə alarmı.',
      ru: 'Контроль кассовых зон, торгового зала, склада и чёрного входа; совмещение чека и видео на одной временной шкале; мониторинг температуры холодильного оборудования; охранная сигнализация.',
      en: 'Coverage of till areas, the shop floor, the storeroom and the back door; receipts and footage on one timeline; refrigeration temperature monitoring; and an intruder alarm.',
    },
    challenge: {
      az: 'Mağazalarda problem kameranın sayı deyil, arxivin dərinliyi və axtarış rahatlığıdır. Çatışmazlıq çox vaxt bir həftə sonra üzə çıxır — 3 günlük arxiv heç nəyə yaramır.',
      ru: 'В магазинах проблема не в числе камер, а в глубине архива и удобстве поиска. Недостача обычно всплывает через неделю — архив на три дня бесполезен.',
      en: 'In retail the problem is not camera count but archive depth and searchability. A shortfall usually surfaces a week later — a three-day archive is useless.',
    },
    results: [
      { az: 'Çek nömrəsi ilə hadisə dəqiqələr içində tapılır', ru: 'Событие находится по номеру чека за минуты', en: 'An incident is found by receipt number in minutes' },
      { az: 'Arxiv 30 günə qədər hesablanır və sənəddə göstərilir', ru: 'Архив рассчитывается до 30 дней и фиксируется в документе', en: 'Retention is sized up to 30 days and stated in the document' },
      { az: 'Soyuducuda temperatur pozulanda dərhal bildiriş gedir', ru: 'При нарушении температуры в холодильнике сразу уходит оповещение', en: 'A refrigeration temperature breach triggers an immediate alert' },
    ],
  },
  {
    slug: 'anbar-ssenarisi',
    real: false,
    sector: { az: 'Anbar / istehsalat', ru: 'Склад / производство', en: 'Warehouse / production' },
    title: {
      az: 'Anbarda perimetr nəzarəti və giriş intizamı',
      ru: 'Охрана периметра и дисциплина доступа на складе',
      en: 'Perimeter surveillance and access discipline in a warehouse',
    },
    size: { az: '500–5000 m²', ru: '500–5000 м²', en: '500–5000 m²' },
    image: null,
    services: ['video-nezaret', 'giris-nezaret-sistemi', 'yangin-ve-alarm'],
    scope: {
      az: 'Perimetr kameraları, yük qapıları və rampa nəzarəti, sürücü və işçi girişinin ayrılması, növbə uçotu, ünvanlı yanğın siqnalizasiyası, sənaye şəraitinə uyğun kabel qoruması.',
      ru: 'Камеры по периметру, контроль грузовых ворот и рампы, разделение доступа водителей и сотрудников, учёт смен, адресная пожарная сигнализация, промышленная защита кабельных трасс.',
      en: 'Perimeter cameras, coverage of loading gates and the ramp, separated driver and staff access, shift tracking, an addressable fire alarm, and industrial-grade cable protection.',
    },
    challenge: {
      az: 'Toz, rütubət və temperatur dəyişikliyi adi avadanlığı bir neçə ayda sıradan çıxarır. Burada IP/IK dərəcəsi və korpus seçimi kameranın çözünürlüyündən vacibdir.',
      ru: 'Пыль, влажность и перепады температуры выводят обычное оборудование из строя за несколько месяцев. Здесь класс IP/IK и выбор корпуса важнее разрешения камеры.',
      en: 'Dust, humidity and temperature swings destroy ordinary equipment within months. Here the IP/IK rating and enclosure choice matter more than camera resolution.',
    },
    results: [
      { az: 'Sənaye sinifli avadanlıq — mövsümi sıradan çıxma problemi aradan qalxır', ru: 'Оборудование промышленного класса — сезонные отказы прекращаются', en: 'Industrial-grade equipment ends the pattern of seasonal failures' },
      { az: 'Sürücü və işçi axını ayrılır, giriş sənədləşir', ru: 'Потоки водителей и сотрудников разделяются, доступ документируется', en: 'Driver and staff flows are separated and access is documented' },
      { az: 'Yanğın sistemi normativ sənəd paketi ilə təslim olunur', ru: 'Пожарная система сдаётся с нормативным пакетом документов', en: 'The fire system is handed over with the compliance document pack' },
    ],
  },
  {
    slug: 'klinika-ssenarisi',
    real: false,
    sector: { az: 'Klinika / təhsil', ru: 'Клиника / образование', en: 'Clinic / education' },
    title: {
      az: 'Klinikada təmassız giriş və qorunan şəbəkə',
      ru: 'Бесконтактный доступ и защищённая сеть в клинике',
      en: 'Contactless access and a protected network in a clinic',
    },
    size: { az: '200–1500 m²', ru: '200–1500 м²', en: '200–1500 m²' },
    image: null,
    services: ['giris-nezaret-sistemi', 'video-nezaret', 'sebeke-ve-server'],
    scope: {
      az: 'Təmassız üz tanıma ilə personal girişi, kabinet və laboratoriya üçün zona icazələri, koridor və qəbul nəzarəti, pasiyent məlumatı olan şəbəkə seqmentinin ayrılması.',
      ru: 'Доступ персонала по бесконтактному распознаванию лица, зональные права для кабинетов и лаборатории, контроль коридоров и ресепшн, выделение сетевого сегмента с данными пациентов.',
      en: 'Staff access by contactless face recognition, zone permissions for consulting rooms and the laboratory, corridor and reception coverage, and isolation of the network segment holding patient data.',
    },
    challenge: {
      az: 'Gigiyena tələbləri təmasla işləyən cihazları istisna edir. Eyni zamanda pasiyent məlumatının olduğu şəbəkə qonaq Wi-Fi-dan tam ayrılmalıdır — bu, sadəcə parol məsələsi deyil, seqmentasiya məsələsidir.',
      ru: 'Гигиенические требования исключают контактные устройства. Одновременно сеть с данными пациентов должна быть полностью отделена от гостевого Wi-Fi — это вопрос не пароля, а сегментации.',
      en: 'Hygiene requirements rule out contact devices. At the same time the network holding patient data must be fully separated from guest Wi-Fi — a question of segmentation, not of passwords.',
    },
    results: [
      { az: 'Bütün giriş nöqtələri təmassız işləyir', ru: 'Все точки доступа работают бесконтактно', en: 'Every access point works contactlessly' },
      { az: 'Pasiyent məlumatı seqmenti qonaq şəbəkəsindən izolyasiya olunur', ru: 'Сегмент с данными пациентов изолирован от гостевой сети', en: 'The patient data segment is isolated from the guest network' },
      { az: 'Zona icazələri vəzifələrə görə qurulur və sənədləşir', ru: 'Зональные права настраиваются по должностям и документируются', en: 'Zone permissions are set by role and documented' },
    ],
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
