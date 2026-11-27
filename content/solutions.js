// ============================================================================
//  SEKTORAL HƏLLƏR — eyni xidmətlərin fərqli biznes tiplərinə uyğunlaşdırılması
// ============================================================================

export const solutions = [
  {
    slug: 'menzil-ve-ev',
    icon: 'home',
    title: { az: 'Mənzil və həyət evi', ru: 'Квартира и частный дом', en: 'Apartment and private house' },
    short: {
      az: 'Rahatlıq, təhlükəsizlik və kommunal xərclərə nəzarət — ailə üçün qurulan sistem.',
      ru: 'Комфорт, безопасность и контроль коммунальных расходов — система для семьи.',
      en: 'Comfort, safety and control over utility bills — a system built for a family.',
    },
    pains: [
      { az: 'Təmir bitir, sonra "smart etmək" istəyəndə divar sökmək lazım gəlir', ru: 'Ремонт закончен, а для «умного дома» нужно вскрывать стены', en: 'The renovation is done, and making it smart now means opening walls' },
      { az: 'Su sızması uzun müddət aşkarlanmır', ru: 'Протечку воды замечают слишком поздно', en: 'A water leak goes unnoticed for too long' },
      { az: 'Bağ evi boş qalır, nə olduğunu bilmək mümkün deyil', ru: 'Загородный дом стоит пустым, и непонятно, что там происходит', en: 'The country house sits empty with no way to know what is happening' },
      { az: 'Elektrik hesabı artır, səbəbi məlum olmur', ru: 'Счёт за электричество растёт, причина неясна', en: 'The electricity bill rises and nobody knows why' },
    ],
    stack: ['smart-ev', 'video-nezaret', 'yangin-ve-alarm'],
    outcome: {
      az: 'Bir tətbiqdə: işıq və iqlim ssenariləri, kameralar, su və qaz sensorları, qapı vəziyyəti və enerji istehlakı. Təmir bitmiş evlər üçün simsiz variant tətbiq olunur.',
      ru: 'В одном приложении: сценарии света и климата, камеры, датчики воды и газа, состояние двери и энергопотребление. Для готовых квартир применяется беспроводной вариант.',
      en: 'In one app: lighting and climate scenes, cameras, water and gas sensors, door status and energy use. Finished homes get the wireless option.',
    },
  },
  {
    slug: 'ofis-ve-biznes-merkezi',
    icon: 'building',
    title: { az: 'Ofis və biznes mərkəzi', ru: 'Офис и бизнес-центр', en: 'Office and business centre' },
    short: {
      az: 'İş vaxtı uçotu, girişə nəzarət, dayanmayan şəbəkə və operativ xərclərin azaldılması.',
      ru: 'Учёт рабочего времени, контроль доступа, устойчивая сеть и снижение операционных расходов.',
      en: 'Time tracking, access control, a network that stays up and lower running costs.',
    },
    pains: [
      { az: 'Gəliş-gediş saatı dəqiq bilinmir, HR mübahisəsi yaranır', ru: 'Время прихода и ухода не фиксируется точно, возникают споры с HR', en: 'Arrival and departure times are not reliable, so HR disputes follow' },
      { az: 'İnternet və ya şəbəkə dayananda bütün iş dayanır', ru: 'Падает интернет или сеть — встаёт вся работа', en: 'When the internet or the network drops, all work stops' },
      { az: 'Kondisioner və işıq gecə də işləyir', ru: 'Кондиционеры и свет работают и ночью', en: 'Air conditioning and lighting run through the night' },
      { az: 'Kim hansı otağa girir — izi qalmır', ru: 'Кто в какое помещение заходил — следов не остаётся', en: 'There is no record of who entered which room' },
    ],
    stack: ['giris-nezaret-sistemi', 'sebeke-ve-server', 'bina-avtomatlasdirmasi', 'texniki-destek'],
    outcome: {
      az: 'Girişdə turniket və ya üz tanıma, HR hesabatlarının avtomatik çıxarılması, seqmentlənmiş şəbəkə, cədvəllə işləyən iqlim və işıq, SLA ilə texniki dəstək.',
      ru: 'Турникет или распознавание лица на входе, автоматические HR-отчёты, сегментированная сеть, климат и свет по расписанию, техподдержка по SLA.',
      en: 'A turnstile or face reader at the entrance, automatic HR reports, a segmented network, scheduled climate and lighting, and support under an SLA.',
    },
  },
  {
    slug: 'magaza-ve-market',
    icon: 'cart',
    title: { az: 'Mağaza, market və restoran', ru: 'Магазин, супермаркет и ресторан', en: 'Shop, supermarket and restaurant' },
    short: {
      az: 'Kassa itkisinin azaldılması, oğurluğun qeydə alınması və filialların bir ekrandan izlənməsi.',
      ru: 'Снижение потерь на кассе, фиксация краж и контроль всех филиалов с одного экрана.',
      en: 'Fewer till losses, theft on record, and every branch on one screen.',
    },
    pains: [
      { az: 'Kassada çatışmazlıq olur, səbəb sübut olunmur', ru: 'На кассе возникает недостача, причину не доказать', en: 'The till comes up short and nothing can be proven' },
      { az: 'Anbardan mal əksilir', ru: 'Товар исчезает со склада', en: 'Stock disappears from the storeroom' },
      { az: 'Filialları yerində olmadan izləmək mümkün deyil', ru: 'Невозможно контролировать филиалы, не находясь там', en: 'Branches cannot be supervised without being there' },
      { az: 'Soyuducu avadanlıqda temperatur pozulur, gec xəbər tutulur', ru: 'В холодильном оборудовании нарушается температура, узнают поздно', en: 'Refrigeration drifts out of range and it is noticed too late' },
    ],
    stack: ['video-nezaret', 'yangin-ve-alarm', 'sebeke-ve-server', 'proqram-teminati'],
    outcome: {
      az: 'Kassa ilə sinxron video arxiv, insan/avtomobil analitikası, soyuducu temperatur monitoringi və bildirişlər, bütün filiallar üçün vahid panel.',
      ru: 'Видеоархив, синхронный с кассой, аналитика «человек/машина», мониторинг температуры холодильников с оповещениями, единая панель по всем филиалам.',
      en: 'Footage synchronised with the till, human/vehicle analytics, refrigeration temperature monitoring with alerts, and one panel for every branch.',
    },
  },
  {
    slug: 'otel-ve-restoran',
    icon: 'hotel',
    title: { az: 'Otel və qonaqlama', ru: 'Отель и гостиничный бизнес', en: 'Hotel and hospitality' },
    short: {
      az: 'Qonaq rahatlığı ilə enerji qənaətinin bir sistemdə birləşməsi.',
      ru: 'Комфорт гостя и энергосбережение в одной системе.',
      en: 'Guest comfort and energy saving in one system.',
    },
    pains: [
      { az: 'Boş nömrələr soyudulur və isidilir', ru: 'Пустые номера охлаждаются и отапливаются', en: 'Empty rooms are heated and cooled' },
      { az: 'Qonaq kartı itir, otaq təhlükəsizliyi pozulur', ru: 'Гостевая карта теряется, страдает безопасность номера', en: 'A guest card goes missing and room security suffers' },
      { az: 'Texniki nasazlıq qonaq şikayətindən sonra bilinir', ru: 'О технической неисправности узнают после жалобы гостя', en: 'A technical fault is discovered only after a guest complains' },
    ],
    stack: ['bina-avtomatlasdirmasi', 'giris-nezaret-sistemi', 'video-nezaret', 'texniki-destek'],
    outcome: {
      az: 'Otaq kartı ilə enerji idarəsi, boş otaqda avtomatik iqlim rejimi, ümumi sahələrdə nəzarət, texniki nasazlıqların dispetçer panelində əvvəlcədən görünməsi.',
      ru: 'Управление энергией по гостевой карте, автоматический климат-режим в пустом номере, контроль общих зон, раннее отображение неисправностей на диспетчерской панели.',
      en: 'Card-driven energy control, an automatic climate mode in vacant rooms, surveillance of public areas, and faults surfacing on the operator panel early.',
    },
  },
  {
    slug: 'istehsalat-ve-anbar',
    icon: 'factory',
    title: { az: 'İstehsalat və anbar', ru: 'Производство и склад', en: 'Production and warehousing' },
    short: {
      az: 'Böyük sahədə nəzarət, giriş intizamı və avadanlıq dayanmalarının qeydiyyatı.',
      ru: 'Контроль на большой площади, дисциплина доступа и фиксация простоев оборудования.',
      en: 'Coverage over large areas, access discipline and downtime on record.',
    },
    pains: [
      { az: 'Böyük ərazi, kor zonalar çox', ru: 'Большая территория, много слепых зон', en: 'A large site with many blind spots' },
      { az: 'Növbə dəyişimində kim nə vaxt gəldi bilinmir', ru: 'При смене вахты неясно, кто и когда пришёл', en: 'At shift change nobody knows who arrived when' },
      { az: 'Toz, rütubət və temperatur avadanlığı sıradan çıxarır', ru: 'Пыль, влажность и температура выводят оборудование из строя', en: 'Dust, humidity and heat knock equipment out' },
      { az: 'Yanğın riski yüksək, normativ tələblər ciddi', ru: 'Высокий риск пожара, жёсткие нормативные требования', en: 'High fire risk and strict regulatory requirements' },
    ],
    stack: ['video-nezaret', 'giris-nezaret-sistemi', 'yangin-ve-alarm', 'sebeke-ve-server'],
    outcome: {
      az: 'Sənaye şəraitinə uyğun (IP66/IK10) kameralar, perimetr nəzarəti, növbə uçotu, ünvanlı yanğın sistemi və sənaye şəbəkəsi.',
      ru: 'Камеры промышленного класса (IP66/IK10), охрана периметра, учёт смен, адресная пожарная система и промышленная сеть.',
      en: 'Industrial-rated cameras (IP66/IK10), perimeter monitoring, shift tracking, an addressable fire system and industrial networking.',
    },
  },
  {
    slug: 'klinika-ve-tehsil',
    icon: 'health',
    title: { az: 'Klinika və təhsil müəssisəsi', ru: 'Клиника и учебное заведение', en: 'Clinic and educational institution' },
    short: {
      az: 'Təmassız giriş, gigiyena tələbləri, uşaq təhlükəsizliyi və məlumatın qorunması.',
      ru: 'Бесконтактный доступ, гигиенические требования, безопасность детей и защита данных.',
      en: 'Contactless access, hygiene requirements, child safety and data protection.',
    },
    pains: [
      { az: 'Kənar şəxslərin sərbəst hərəkəti', ru: 'Свободное перемещение посторонних', en: 'Outsiders moving freely through the building' },
      { az: 'Təmasla işləyən cihazlar gigiyena baxımından uyğun deyil', ru: 'Контактные устройства не подходят по гигиене', en: 'Contact-based devices do not meet hygiene standards' },
      { az: 'Həssas məlumat qorunmasız şəbəkədə saxlanılır', ru: 'Чувствительные данные хранятся в незащищённой сети', en: 'Sensitive data sits on an unprotected network' },
    ],
    stack: ['giris-nezaret-sistemi', 'video-nezaret', 'sebeke-ve-server', 'proqram-teminati'],
    outcome: {
      az: 'Təmassız üz tanıma, zonalara bölünmüş icazə sistemi, koridor və giriş nəzarəti, seqmentlənmiş və şifrələnmiş şəbəkə, növbə/qəbul sistemləri ilə inteqrasiya.',
      ru: 'Бесконтактное распознавание лица, зональные права доступа, контроль коридоров и входов, сегментированная и зашифрованная сеть, интеграция с системами записи и очереди.',
      en: 'Contactless face recognition, zone-based permissions, corridor and entrance coverage, a segmented and encrypted network, and integration with booking or queue systems.',
    },
  },
];

export function getSolution(slug) {
  return solutions.find((s) => s.slug === slug);
}
