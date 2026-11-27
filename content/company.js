// ============================================================================
//  ŞİRKƏT — haqqımızda mətni, üstünlüklər, iş prosesi, komanda, sertifikatlar
//  ⚠️ Komanda və sertifikat bölmələri nümunədir — real məlumatla əvəz et.
// ============================================================================

export const hero = {
  badge: {
    az: 'Bakı · Smart texnologiya və mühəndislik',
    ru: 'Баку · Умные технологии и инженерия',
    en: 'Baku · Smart technology and engineering',
  },
  title: {
    az: 'Binanı ağıllı, təhlükəsiz və idarə olunan edirik',
    ru: 'Делаем здание умным, безопасным и управляемым',
    en: 'We make buildings smart, secure and manageable',
  },
  titleAccent: {
    az: 'bir mühəndislik komandası ilə',
    ru: 'силами одной инженерной команды',
    en: 'with a single engineering team',
  },
  lead: {
    az: 'Smart ev avtomatlaşdırması, video nəzarət, giriş sistemləri, yanğın siqnalizasiyası, şəbəkə infrastrukturu və proqram təminatı. Dörd fərqli podratçı ilə danışmaq yerinə — bir layihə, bir cavabdeh, bir zəmanət.',
    ru: 'Автоматизация умного дома, видеонаблюдение, СКУД, пожарная сигнализация, сетевая инфраструктура и разработка ПО. Вместо четырёх подрядчиков — один проект, один ответственный, одна гарантия.',
    en: 'Smart home automation, video surveillance, access control, fire alarms, network infrastructure and software. Instead of four contractors — one project, one accountable team, one warranty.',
  },
  points: [
    { az: 'Obyektə baxış və texniki təklif — ödənişsiz', ru: 'Осмотр объекта и техническое предложение — бесплатно', en: 'Site visit and technical proposal — free of charge' },
    { az: 'Layihə, quraşdırma və sənədləşmə bir əldə', ru: 'Проект, монтаж и документация в одних руках', en: 'Design, installation and documentation in one place' },
    { az: 'Təslimatdan sonra SLA ilə servis', ru: 'Сервис по SLA после сдачи', en: 'Post-handover service under an SLA' },
  ],
};

export const statLabels = {
  years: { az: 'il bazarda', ru: 'лет на рынке', en: 'years in the market' },
  projects: { az: 'təslim edilmiş obyekt', ru: 'сданных объектов', en: 'delivered sites' },
  support: { az: 'texniki dəstək', ru: 'техподдержка', en: 'technical support' },
  engineers: { az: 'mühəndis və texnik', ru: 'инженеров и техников', en: 'engineers and technicians' },
  warranty: { az: 'zəmanət', ru: 'гарантия', en: 'warranty' },
  response: { az: 'cavab müddəti', ru: 'время реакции', en: 'response time' },
};

// Rəqəm əvəzinə vəd: bunların hamısı yoxlanıla biləndir və təcrübə tələb etmir.
// Yeni şirkət üçün "850 layihə" yazmaqdan qat-qat güclü işləyir.
export const promises = [
  {
    icon: 'target',
    title: { az: 'Obyektə baxış ödənişsizdir', ru: 'Осмотр объекта бесплатный', en: 'The site visit is free' },
    desc: {
      az: 'Gəlirik, ölçü götürürük, mövcud vəziyyəti yoxlayırıq. Nəticədə yazılı təklif alırsınız — işi bizə verməsəniz də sənəd sizdə qalır.',
      ru: 'Приезжаем, снимаем замеры, проверяем текущее состояние. На выходе вы получаете письменное предложение — документ остаётся у вас, даже если работу закажете не нам.',
      en: 'We come out, take measurements and inspect what is there. You get a written proposal — and the document stays with you even if you hire someone else.',
    },
  },
  {
    icon: 'doc',
    title: { az: 'Yazılı layihə və spesifikasiya', ru: 'Письменный проект и спецификация', en: 'A written design and specification' },
    desc: {
      az: 'Hansı avadanlıq, neçə ədəd, harada və niyə — hamısı sənəddə. Başqa təkliflə müqayisə edə bilirsiniz, çünki müqayisə ediləcək rəqəm var.',
      ru: 'Какое оборудование, сколько, где и почему — всё в документе. Вы можете сравнить с другим предложением, потому что есть что сравнивать.',
      en: 'What equipment, how many units, where and why — all in the document. You can compare it with another bid, because there is something to compare.',
    },
  },
  {
    icon: 'shield',
    title: { az: 'Parollar və sənədlər sizdə qalır', ru: 'Пароли и документы остаются у вас', en: 'Credentials and documents stay with you' },
    desc: {
      az: 'Təslimatda administrator parolları, sxemlər və təlimat sizə verilir. Sistemin açarını girov saxlamırıq — istənilən vaxt başqa şirkətə keçə bilərsiniz.',
      ru: 'При сдаче вам передаются администраторские пароли, схемы и инструкции. Мы не держим ключи от системы в залоге — вы в любой момент можете уйти к другой компании.',
      en: 'At handover you receive the administrator credentials, diagrams and instructions. We do not hold your system hostage — you can move to another company whenever you like.',
    },
  },
  {
    icon: 'wallet',
    title: { az: 'Mərhələli ödəniş', ru: 'Поэтапная оплата', en: 'Staged payment' },
    desc: {
      az: 'Ödəniş işin mərhələlərinə bağlanır: nə təslim olundu, ona görə ödənilir. Mərhələlər və məbləğlər müqavilədə açıq yazılır.',
      ru: 'Оплата привязана к этапам работ: оплачивается то, что сдано. Этапы и суммы прямо прописаны в договоре.',
      en: 'Payment is tied to stages: you pay for what has been delivered. The stages and amounts are written plainly into the contract.',
    },
  },
];

export const advantages = [
  {
    icon: 'layers',
    title: { az: 'Dörd istiqamət, bir cavabdeh', ru: 'Четыре направления, один ответственный', en: 'Four disciplines, one accountable party' },
    desc: {
      az: 'Avtomatlaşdırma, təhlükəsizlik, şəbəkə və proqram tərəfi ayrı podratçılara bölünəndə sistemlər bir-biri ilə danışmır və nasazlıq olanda hamı digərini göstərir. Bizdə dördü də bir layihədə birləşir — inteqrasiya problemi müştərinin problemi olmur.',
      ru: 'Когда автоматизация, безопасность, сеть и ПО расходятся по разным подрядчикам, системы не общаются между собой, а при сбое каждый указывает на другого. У нас все четыре направления сводятся в один проект — проблема интеграции перестаёт быть проблемой клиента.',
      en: 'When automation, security, networking and software are split across contractors, the systems do not talk to each other and every fault becomes somebody else\'s fault. Here all four meet in one project — integration stops being the client\'s problem.',
    },
  },
  {
    icon: 'doc',
    title: { az: 'Yazılı layihə, şifahi vəd deyil', ru: 'Письменный проект, а не обещания на словах', en: 'A written design, not verbal promises' },
    desc: {
      az: 'Hər obyekt üçün kamera yerləşmə planı, kabel marşrutu, avadanlıq spesifikasiyası, arxiv hesablaması və mərhələ cədvəli hazırlanır. Nəyin nə üçün seçildiyi sənəddə izah olunur — müqayisə etmək və başqa təklifə qarşı yoxlamaq imkanı qalır.',
      ru: 'Для каждого объекта готовится план размещения камер, кабельные трассы, спецификация оборудования, расчёт архива и график этапов. В документе объясняется, что и почему выбрано — остаётся возможность сравнить и проверить против другого предложения.',
      en: 'Every site gets a camera layout, cable routes, an equipment specification, archive sizing and a stage schedule. The document explains what was chosen and why — so you can compare it and check it against another bid.',
    },
  },
  {
    icon: 'shield',
    title: { az: 'Təslimatdan sonra da qalırıq', ru: 'Остаёмся и после сдачи', en: 'We stay after handover' },
    desc: {
      az: 'Sistemi quraşdırıb yoxa çıxmaq ən geniş yayılmış problemdir. Təslimatla birlikdə sənəd paketi, istifadəçi təlimi və servis şərtləri verilir: nə vaxt baxış olacaq, nasazlığa nə qədər müddətdə cavab verilir, ehtiyat avadanlıq varmı.',
      ru: 'Смонтировать систему и исчезнуть — самая частая проблема на рынке. Вместе со сдачей передаются пакет документов, обучение пользователей и условия сервиса: когда будет осмотр, за какой срок реагируем на сбой, есть ли подменное оборудование.',
      en: 'Installing a system and vanishing is the most common failure in this market. Handover includes the document pack, user training and service terms: when inspections happen, how fast faults are answered, whether spares are on hand.',
    },
  },
  {
    icon: 'wallet',
    title: { az: 'Lazım olmayanı satmırıq', ru: 'Не продаём лишнее', en: 'We do not sell what you do not need' },
    desc: {
      az: 'Audit mərhələsində tez-tez müştəriyə daha az avadanlıq təklif edirik: 24 kameranın yerinə düzgün yerləşdirilmiş 12 kamera, tam şəbəkə dəyişikliyinin yerinə iki kritik nöqtənin düzəldilməsi. Çünki işlədiyimiz obyektə bir dəfə deyil, illərlə baxırıq.',
      ru: 'На этапе аудита мы нередко предлагаем меньше оборудования: 12 правильно расположенных камер вместо 24, исправление двух критических точек вместо полной замены сети. Потому что мы смотрим на объект не один раз, а годами.',
      en: 'At the audit stage we often propose less equipment: twelve well-placed cameras instead of twenty-four, fixing two critical points instead of replacing the whole network. Because we look after these sites for years, not once.',
    },
  },
  {
    icon: 'clock',
    title: { az: 'Mərhələli ödəniş və real müddət', ru: 'Поэтапная оплата и реальные сроки', en: 'Staged payment and realistic timelines' },
    desc: {
      az: 'Müddəti optimist deyil, real yazırıq — avadanlıq gətirilmə vaxtı, tikinti qrafikinə uyğunlaşma və sınaq dövrü nəzərə alınmaqla. Ödəniş mərhələlərə bağlanır: nə təslim olundu, ona görə ödənildi.',
      ru: 'Сроки указываем не оптимистичные, а реальные — с учётом поставки оборудования, привязки к графику стройки и периода пусконаладки. Оплата привязана к этапам: оплачивается то, что сдано.',
      en: 'We quote realistic rather than optimistic timelines — allowing for equipment lead times, the construction schedule and commissioning. Payment is tied to stages: you pay for what has been delivered.',
    },
  },
  {
    icon: 'chart',
    title: { az: 'Rəqəmlə ölçülən nəticə', ru: 'Результат, измеряемый в цифрах', en: 'Results measured in numbers' },
    desc: {
      az: 'Avtomatlaşdırma layihələrində əvvəl və sonra göstəriciləri ölçürük: enerji istehlakı, nasazlıq sayı, cavab müddəti. Qənaət vədi şüar olaraq qalmır — sayğac göstəricisi ilə yoxlanılır.',
      ru: 'В проектах автоматизации мы измеряем показатели до и после: энергопотребление, число сбоев, время реакции. Обещание экономии не остаётся лозунгом — оно проверяется по счётчику.',
      en: 'On automation projects we measure before and after: energy consumption, fault counts, response times. A savings claim does not stay a slogan — it is checked against the meter.',
    },
  },
];

export const process = [
  {
    step: '01',
    title: { az: 'Zəng və ilk söhbət', ru: 'Звонок и первый разговор', en: 'Call and first conversation' },
    desc: {
      az: 'Obyektin tipini, sahəsini və əsas problemi anlayırıq. Bu mərhələdə qiymət deyilmir — yalnız işin bizim profilimizə uyğun olub-olmadığı müəyyənləşir.',
      ru: 'Выясняем тип объекта, площадь и основную задачу. На этом этапе цена не называется — определяется только, подходит ли работа под наш профиль.',
      en: 'We establish the type of site, its area and the core problem. No price is quoted yet — we only confirm the job fits what we do.',
    },
    duration: { az: '15-20 dəqiqə', ru: '15–20 минут', en: '15–20 minutes' },
  },
  {
    step: '02',
    title: { az: 'Obyektə baxış və audit', ru: 'Осмотр объекта и аудит', en: 'Site visit and audit' },
    desc: {
      az: 'Mühəndis obyektə gəlir: ölçü götürür, mövcud kabel və avadanlığı yoxlayır, kor zonaları və texniki məhdudiyyətləri qeyd edir. Ödənişsizdir.',
      ru: 'Инженер выезжает на объект: снимает замеры, проверяет существующую кабельную сеть и оборудование, фиксирует слепые зоны и технические ограничения. Бесплатно.',
      en: 'An engineer visits the site: takes measurements, inspects existing cabling and equipment, records blind spots and technical constraints. Free of charge.',
    },
    duration: { az: '1-2 saat', ru: '1–2 часа', en: '1–2 hours' },
  },
  {
    step: '03',
    title: { az: 'Texniki təklif və smeta', ru: 'Техническое предложение и смета', en: 'Technical proposal and quote' },
    desc: {
      az: 'Yazılı sənəd: avadanlıq planı, spesifikasiya, iş həcmi, mərhələlər, müddət və qiymət. Alternativ variantlar da göstərilir — baza və genişləndirilmiş.',
      ru: 'Письменный документ: план оборудования, спецификация, объём работ, этапы, срок и цена. Показываются и альтернативы — базовый и расширенный вариант.',
      en: 'A written document: equipment layout, specification, scope, stages, timeline and price. Alternatives are shown too — a base and an extended option.',
    },
    duration: { az: '2-5 iş günü', ru: '2–5 рабочих дней', en: '2–5 business days' },
  },
  {
    step: '04',
    title: { az: 'Müqavilə və quraşdırma', ru: 'Договор и монтаж', en: 'Contract and installation' },
    desc: {
      az: 'Müqavilədə iş həcmi, müddət, zəmanət və ödəniş mərhələləri yazılır. Quraşdırma qrafikə uyğun aparılır, gizli işlər fotoqrafiya ilə qeydə alınır.',
      ru: 'В договоре фиксируются объём, срок, гарантия и этапы оплаты. Монтаж идёт по графику, скрытые работы фиксируются фотоотчётом.',
      en: 'The contract records scope, timeline, warranty and payment stages. Installation follows the schedule, with concealed work documented photographically.',
    },
    duration: { az: 'Obyektə görə', ru: 'По объекту', en: 'Depends on the site' },
  },
  {
    step: '05',
    title: { az: 'Sınaq, təlim və təslimat', ru: 'Пусконаладка, обучение и сдача', en: 'Commissioning, training and handover' },
    desc: {
      az: 'Sistem yoxlanılır, ssenariler qurulur, istifadəçi təlimi keçirilir. Sənəd paketi təslim edilir: sxemlər, parollar, sertifikatlar, təlimat.',
      ru: 'Система тестируется, настраиваются сценарии, проводится обучение пользователей. Передаётся пакет документов: схемы, пароли, сертификаты, инструкции.',
      en: 'The system is tested, scenes are configured and users are trained. The document pack is handed over: diagrams, credentials, certificates and instructions.',
    },
    duration: { az: '1-3 gün', ru: '1–3 дня', en: '1–3 days' },
  },
  {
    step: '06',
    title: { az: 'Zəmanət və servis', ru: 'Гарантия и сервис', en: 'Warranty and service' },
    desc: {
      az: 'Zəmanət dövründə nasazlıqlar ödənişsiz aradan qaldırılır. Sonra servis müqaviləsi ilə dövri baxış və SLA cavab müddəti davam edir.',
      ru: 'В гарантийный период неисправности устраняются бесплатно. Далее по сервисному договору продолжаются регламентные проверки и реакция по SLA.',
      en: 'During the warranty period faults are fixed at no cost. After that a service contract continues with scheduled checks and SLA response times.',
    },
    duration: { az: 'Davamlı', ru: 'Постоянно', en: 'Ongoing' },
  },
];

export const aboutStory = {
  title: {
    az: 'Smart System haqqında',
    ru: 'О компании Smart System',
    en: 'About Smart System',
  },
  // ⚠️ DƏYİŞ: bu mətn şirkətin real tarixçəsi ilə əvəz olunmalıdır.
  paragraphs: [
    {
      az: 'Smart System Bakıda fəaliyyət göstərən mühəndislik şirkətidir. Dörd istiqamətdə işləyirik: bina və ev avtomatlaşdırması, təhlükəsizlik sistemləri, IT infrastruktur və proqram təminatı. Bu dördünü bir yerdə saxlamağımız təsadüf deyil — praktikada həmin sistemlər bir-birinə bağlıdır və ayrı podratçılara bölündükdə məsuliyyət itir.',
      ru: 'Smart System — инженерная компания, работающая в Баку. Мы работаем в четырёх направлениях: автоматизация зданий и домов, системы безопасности, ИТ-инфраструктура и разработка ПО. То, что все четыре направления собраны в одной компании, не случайность — на практике эти системы связаны между собой, и при разделении между подрядчиками ответственность размывается.',
      en: 'Smart System is an engineering company based in Baku. We work across four disciplines: building and home automation, security systems, IT infrastructure and software development. Keeping all four under one roof is deliberate — in practice these systems depend on each other, and splitting them between contractors dissolves accountability.',
    },
    {
      az: 'İşimizin əsas prinsipi sadədir: avadanlıq satmaq yox, işləyən sistem təslim etmək. Buna görə hər layihə obyektə baxışla və yazılı texniki təkliflə başlayır, quraşdırma ilə bitmir — sənədləşmə, istifadəçi təlimi və servis şərtləri də təslimatın hissəsidir.',
      ru: 'Основной принцип нашей работы прост: не продавать оборудование, а сдавать работающую систему. Поэтому каждый проект начинается с осмотра объекта и письменного технического предложения и не заканчивается монтажом — документация, обучение пользователей и условия сервиса тоже часть сдачи.',
      en: 'Our working principle is simple: deliver a working system rather than sell equipment. That is why every project begins with a site visit and a written technical proposal, and does not end at installation — documentation, user training and service terms are part of the handover too.',
    },
    {
      az: 'Həm fiziki şəxslərlə (mənzil, həyət evi, bağ evi), həm kommersiya obyektləri ilə (ofis, market, otel, anbar, klinika) işləyirik. Layihənin həcmi fərqli olsa da yanaşma dəyişmir: əvvəlcə problemi ölçürük, sonra həll təklif edirik.',
      ru: 'Мы работаем как с частными клиентами (квартира, дом, загородный дом), так и с коммерческими объектами (офис, супермаркет, отель, склад, клиника). Масштаб проектов разный, но подход не меняется: сначала измеряем проблему, затем предлагаем решение.',
      en: 'We work both with private clients (apartments, houses, country homes) and with commercial sites (offices, supermarkets, hotels, warehouses, clinics). The scale differs, but the approach does not: measure the problem first, then propose the solution.',
    },
  ],
  values: [
    {
      title: { az: 'Dürüst texniki rəy', ru: 'Честное техническое мнение', en: 'Honest technical opinion' },
      desc: {
        az: 'Lazım olmayan avadanlığı təklif etmirik, mümkün olmayan nəticəni vəd etmirik. Bəzən cavabımız "bu sizə lazım deyil" olur.',
        ru: 'Не предлагаем ненужное оборудование и не обещаем невозможного результата. Иногда наш ответ — «это вам не нужно».',
        en: 'We do not propose equipment you do not need or promise results that are not achievable. Sometimes the answer is "you do not need this".',
      },
    },
    {
      title: { az: 'Sənədləşdirilmiş iş', ru: 'Документированная работа', en: 'Documented work' },
      desc: {
        az: 'Hər layihədən sonra müştəridə sxem, spesifikasiya və parol sənədi qalır. Sistemin açarı bizdə qalmır.',
        ru: 'После каждого проекта у клиента остаются схемы, спецификация и документ с паролями. Ключи от системы не остаются у нас.',
        en: 'After every project the client keeps the diagrams, the specification and the credentials document. We do not hold the keys to your system.',
      },
    },
    {
      title: { az: 'Uzunmüddətli münasibət', ru: 'Долгосрочные отношения', en: 'Long-term relationships' },
      desc: {
        az: 'Obyektlərin çoxuna illərlə baxırıq. Bu, qısamüddətli satışdan daha dəyərlidir — ona görə də satış qərarlarını buna uyğun veririk.',
        ru: 'За большинством объектов мы следим годами. Это ценнее разовой продажи — поэтому и решения о продаже принимаем соответственно.',
        en: 'We look after most sites for years. That is worth more than a one-off sale — and our sales decisions follow from that.',
      },
    },
  ],
};

// KOMANDA — qəsdən boş. Uydurma ad və şəkil qoymaq ən tez tutulan yalandır.
// Real komanda üzvü əlavə etmək istəyəndə bu formatda yaz, bölmə avtomatik görünəcək:
//   { name: 'Elvin M.', role: { az: '...', ru: '...', en: '...' },
//     focus: { az: '...', ru: '...', en: '...' }, initials: 'EM' }
export const team = [];

// Bu siyahıda yalnız sözü verilən, yoxlanıla bilən öhdəliklər var — sertifikat
// iddiası yoxdur. Real sertifikat (KNX Partner, Hikvision Partner və s.) alınanda
// bura əlavə et.
export const certifications = [
  { az: 'Avadanlığa istehsalçı zəmanəti sənədlə verilir', ru: 'Гарантия производителя на оборудование предоставляется документально', en: 'The manufacturer warranty on equipment is provided in writing' },
  { az: 'Quraşdırma işlərinə müqavilə ilə zəmanət', ru: 'Гарантия на монтажные работы по договору', en: 'Installation work is covered by contractual warranty' },
  { az: 'Yanğın sistemləri normativ tələblərə uyğun layihələndirilir', ru: 'Пожарные системы проектируются по нормативным требованиям', en: 'Fire systems are designed to regulatory requirements' },
  { az: 'Gizli işlər fotoqrafiya ilə qeydə alınır və təhvil verilir', ru: 'Скрытые работы фиксируются фотоотчётом и передаются заказчику', en: 'Concealed work is photographed and handed over to the client' },
];
