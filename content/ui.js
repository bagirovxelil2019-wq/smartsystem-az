// ============================================================================
//  İNTERFEYS MƏTNLƏRİ — menyu, düymələr, başlıqlar (AZ / RU / EN)
//  Yeni mətn əlavə edəndə hər üç dili yazmağı unutma.
// ============================================================================

export const ui = {
  nav: {
    home: { az: 'Ana səhifə', ru: 'Главная', en: 'Home' },
    about: { az: 'Haqqımızda', ru: 'О нас', en: 'About' },
    services: { az: 'Xidmətlər', ru: 'Услуги', en: 'Services' },
    solutions: { az: 'Sektoral həllər', ru: 'Отраслевые решения', en: 'Solutions' },
    projects: { az: 'Ssenarilər', ru: 'Сценарии', en: 'Scenarios' },
    blog: { az: 'Bloq', ru: 'Блог', en: 'Blog' },
    pricing: { az: 'Paketlər', ru: 'Пакеты', en: 'Packages' },
    calculator: { az: 'Kalkulyator', ru: 'Калькулятор', en: 'Calculator' },
    faq: { az: 'FAQ', ru: 'FAQ', en: 'FAQ' },
    careers: { az: 'Karyera', ru: 'Карьера', en: 'Careers' },
    contact: { az: 'Əlaqə', ru: 'Контакты', en: 'Contact' },
    support: { az: 'Dəstək', ru: 'Поддержка', en: 'Support' },
  },

  cta: {
    primary: { az: 'Pulsuz audit sifariş et', ru: 'Заказать бесплатный аудит', en: 'Request a free audit' },
    secondary: { az: 'Xidmətlərə bax', ru: 'Смотреть услуги', en: 'Explore services' },
    call: { az: 'Zəng et', ru: 'Позвонить', en: 'Call us' },
    whatsapp: { az: 'WhatsApp-dan yaz', ru: 'Написать в WhatsApp', en: 'Message on WhatsApp' },
    more: { az: 'Ətraflı', ru: 'Подробнее', en: 'Learn more' },
    allServices: { az: 'Bütün xidmətlər', ru: 'Все услуги', en: 'All services' },
    allProjects: { az: 'Bütün layihələr', ru: 'Все проекты', en: 'All projects' },
    allPosts: { az: 'Bütün yazılar', ru: 'Все статьи', en: 'All articles' },
    getQuote: { az: 'Qiymət təklifi al', ru: 'Получить предложение', en: 'Get a quote' },
    back: { az: 'Geri', ru: 'Назад', en: 'Back' },
    send: { az: 'Göndər', ru: 'Отправить', en: 'Send' },
    calculate: { az: 'Hesabla', ru: 'Рассчитать', en: 'Calculate' },
    apply: { az: 'Müraciət et', ru: 'Откликнуться', en: 'Apply' },
  },

  common: {
    readingTime: { az: 'dəq oxu', ru: 'мин чтения', en: 'min read' },
    published: { az: 'Dərc olunub', ru: 'Опубликовано', en: 'Published' },
    category: { az: 'Kateqoriya', ru: 'Категория', en: 'Category' },
    related: { az: 'Oxşar yazılar', ru: 'Похожие статьи', en: 'Related articles' },
    includes: { az: 'Daxildir', ru: 'Включено', en: 'What is included' },
    process: { az: 'İş prosesi', ru: 'Процесс работы', en: 'How we work' },
    useCases: { az: 'Harada istifadə olunur', ru: 'Где применяется', en: 'Where it is used' },
    equipment: { az: 'İşlədiyimiz avadanlıq', ru: 'Оборудование', en: 'Equipment we work with' },
    faqShort: { az: 'Tez-tez verilən suallar', ru: 'Частые вопросы', en: 'Frequently asked questions' },
    noResults: { az: 'Nəticə tapılmadı', ru: 'Ничего не найдено', en: 'No results found' },
    all: { az: 'Hamısı', ru: 'Все', en: 'All' },
    scope: { az: 'İşin həcmi', ru: 'Объём работ', en: 'Scope' },
    client: { az: 'Müştəri', ru: 'Клиент', en: 'Client' },
    year: { az: 'İl', ru: 'Год', en: 'Year' },
    result: { az: 'Nəticədə nə alırsınız', ru: 'Что вы получаете', en: 'What you get' },
    sector: { az: 'Obyekt tipi', ru: 'Тип объекта', en: 'Property type' },
    size: { az: 'Tipik sahə', ru: 'Типичная площадь', en: 'Typical area' },
    challenge: { az: 'Tipik çətinlik', ru: 'Типичная сложность', en: 'The typical difficulty' },
    usedServices: { az: 'İstifadə olunan xidmətlər', ru: 'Задействованные услуги', en: 'Services involved' },
    promisesTitle: { az: 'Sizə verdiyimiz söz', ru: 'Что мы обещаем', en: 'What we commit to' },
    openPositions: { az: 'Açıq vakansiyalar', ru: 'Открытые вакансии', en: 'Open positions' },
    requirements: { az: 'Tələblər', ru: 'Требования', en: 'Requirements' },
    weOffer: { az: 'Biz təklif edirik', ru: 'Мы предлагаем', en: 'What we offer' },
  },

  sections: {
    servicesTitle: {
      az: 'Bir şirkət, dörd mühəndislik istiqaməti',
      ru: 'Одна компания, четыре инженерных направления',
      en: 'One company, four engineering disciplines',
    },
    servicesLead: {
      az: 'Smart ev avtomatlaşdırması, təhlükəsizlik sistemləri, IT infrastruktur və proqram təminatı — hamısı bir komanda tərəfindən, bir məsuliyyət altında.',
      ru: 'Автоматизация умного дома, системы безопасности, ИТ-инфраструктура и разработка ПО — одной командой и под одной ответственностью.',
      en: 'Smart home automation, security systems, IT infrastructure and software development — delivered by one team under one accountability.',
    },
    whyTitle: {
      az: 'Niyə Smart System?',
      ru: 'Почему Smart System?',
      en: 'Why Smart System?',
    },
    whyLead: {
      az: 'Avadanlıq satmırıq — işləyən sistem təslim edirik və illər sonra da ona cavabdeh qalırıq.',
      ru: 'Мы не продаём оборудование — мы сдаём работающую систему и отвечаем за неё годами.',
      en: 'We do not sell boxes — we hand over a working system and stay accountable for it for years.',
    },
    processTitle: {
      az: 'Layihə necə gedir',
      ru: 'Как идёт проект',
      en: 'How a project runs',
    },
    processLead: {
      az: 'İlk zəngdən zəmanət dövrünə qədər altı mərhələ. Hər mərhələdə nə alacağını əvvəlcədən bilirsən.',
      ru: 'Шесть этапов от первого звонка до гарантийного периода. На каждом этапе вы заранее знаете результат.',
      en: 'Six stages from the first call to the warranty period. At every stage you know the deliverable in advance.',
    },
    solutionsTitle: {
      az: 'Sektorunuza uyğun həll',
      ru: 'Решение под вашу отрасль',
      en: 'A solution built for your sector',
    },
    solutionsLead: {
      az: 'Evin, otelin və zavodun ehtiyacı eyni deyil. Hər sektor üçün ayrı layihə məntiqi qururuq.',
      ru: 'Потребности дома, отеля и завода различаются. Для каждой отрасли мы строим отдельную проектную логику.',
      en: 'A home, a hotel and a plant do not need the same thing. We design a separate project logic for each sector.',
    },
    projectsTitle: {
      az: 'Obyektinizdə sistem necə qurulur',
      ru: 'Как система строится на вашем объекте',
      en: 'How the system is built on your site',
    },
    projectsLead: {
      az: 'Aşağıdakılar keçmiş layihələrin siyahısı deyil — hər obyekt tipində işin necə aparıldığını göstərən ssenarilərdir. Öz obyektinizə ən yaxın olanı seçin və nə alacağınızı əvvəlcədən görün.',
      ru: 'Ниже не список прошлых проектов, а сценарии того, как ведётся работа на каждом типе объекта. Выберите ближайший к вашему и заранее увидите, что получите.',
      en: 'Below is not a list of past projects but scenarios showing how the work runs on each type of site. Pick the one closest to yours and see in advance what you would get.',
    },
    blogTitle: {
      az: 'Bilik bazası',
      ru: 'База знаний',
      en: 'Knowledge base',
    },
    blogLead: {
      az: 'Satış mətni deyil — mühəndis təcrübəsi. Seçim etməzdən əvvəl oxumalı olduğun şeylər.',
      ru: 'Не рекламный текст, а инженерный опыт. То, что стоит прочитать до выбора.',
      en: 'Not marketing copy — engineering experience. What to read before you choose.',
    },
    ctaTitle: {
      az: 'Obyektinizi birlikdə nəzərdən keçirək',
      ru: 'Давайте вместе осмотрим ваш объект',
      en: 'Let us review your site together',
    },
    ctaLead: {
      az: 'Mühəndisimiz obyektə gəlir, ölçü götürür, mövcud sistemi yoxlayır və yazılı texniki təklif hazırlayır. Bu mərhələ ödənişsizdir.',
      ru: 'Наш инженер приезжает на объект, снимает замеры, проверяет существующую систему и готовит письменное техническое предложение. Этот этап бесплатный.',
      en: 'Our engineer visits the site, takes measurements, inspects the existing setup and prepares a written technical proposal. This stage is free of charge.',
    },
  },

  form: {
    name: { az: 'Ad, soyad', ru: 'Имя и фамилия', en: 'Full name' },
    phone: { az: 'Telefon', ru: 'Телефон', en: 'Phone' },
    email: { az: 'E-poçt', ru: 'E-mail', en: 'Email' },
    subject: { az: 'Mövzu', ru: 'Тема', en: 'Subject' },
    serviceSelect: { az: 'Hansı xidmət maraqlıdır?', ru: 'Какая услуга интересует?', en: 'Which service are you interested in?' },
    message: { az: 'Qısa məlumat', ru: 'Кратко о задаче', en: 'Tell us briefly' },
    messagePlaceholder: {
      az: 'Obyektin növü, sahəsi, nə etmək istəyirsiniz...',
      ru: 'Тип объекта, площадь, что нужно сделать...',
      en: 'Type of property, area, what you need...',
    },
    consent: {
      az: 'Məlumatlarımın müraciətimə cavab verilməsi üçün işlənməsinə razıyam.',
      ru: 'Я согласен на обработку моих данных для ответа на обращение.',
      en: 'I agree to my data being processed in order to answer my request.',
    },
    success: {
      az: 'Müraciətiniz göndərildi. 1 iş günü ərzində sizinlə əlaqə saxlayacağıq.',
      ru: 'Ваша заявка отправлена. Мы свяжемся с вами в течение 1 рабочего дня.',
      en: 'Your request has been sent. We will contact you within 1 business day.',
    },
    error: {
      az: 'Göndərilmədi. Zəhmət olmasa birbaşa zəng edin və ya WhatsApp yazın.',
      ru: 'Не отправлено. Пожалуйста, позвоните нам или напишите в WhatsApp.',
      en: 'Could not send. Please call us or write on WhatsApp instead.',
    },
    sending: { az: 'Göndərilir...', ru: 'Отправляется...', en: 'Sending...' },
    required: { az: 'Bu sahə mütləqdir', ru: 'Обязательное поле', en: 'This field is required' },
  },

  footer: {
    tagline: {
      az: 'Smart ev, təhlükəsizlik, IT infrastruktur və proqram təminatı — Bakıda bir mühəndislik komandası altında.',
      ru: 'Умный дом, безопасность, ИТ-инфраструктура и разработка ПО — одна инженерная команда в Баку.',
      en: 'Smart home, security, IT infrastructure and software — one engineering team in Baku.',
    },
    navTitle: { az: 'Naviqasiya', ru: 'Навигация', en: 'Navigation' },
    servicesTitle: { az: 'Xidmətlər', ru: 'Услуги', en: 'Services' },
    contactTitle: { az: 'Əlaqə', ru: 'Контакты', en: 'Contact' },
    rights: { az: 'Bütün hüquqlar qorunur.', ru: 'Все права защищены.', en: 'All rights reserved.' },
    workHours: { az: 'İş saatları', ru: 'Часы работы', en: 'Working hours' },
    emergency: {
      az: 'Təcili texniki dəstək 24/7',
      ru: 'Срочная техподдержка 24/7',
      en: 'Emergency support 24/7',
    },
  },

  calculator: {
    title: {
      az: 'Təxmini büdcə kalkulyatoru',
      ru: 'Калькулятор примерного бюджета',
      en: 'Indicative budget calculator',
    },
    lead: {
      az: 'Obyektin tipini, sahəsini və istədiyin sistemləri seç — təxmini aralığı dərhal gör. Bu dəqiq qiymət deyil, planlama üçün istiqamətdir; dəqiq qiymət obyektə baxışdan sonra verilir.',
      ru: 'Выберите тип объекта, площадь и нужные системы — сразу увидите примерный диапазон. Это не точная смета, а ориентир для планирования; точная цена даётся после осмотра объекта.',
      en: 'Pick your property type, area and the systems you want — see an indicative range instantly. This is not a fixed quote but a planning guide; the exact price follows a site visit.',
    },
    propertyType: { az: 'Obyektin tipi', ru: 'Тип объекта', en: 'Property type' },
    area: { az: 'Sahə (m²)', ru: 'Площадь (м²)', en: 'Area (m²)' },
    systems: { az: 'Sistemlər', ru: 'Системы', en: 'Systems' },
    tier: { az: 'Səviyyə', ru: 'Уровень', en: 'Tier' },
    estimate: { az: 'Təxmini aralıq', ru: 'Примерный диапазон', en: 'Indicative range' },
    pickSystem: {
      az: 'Hesablamaq üçün ən azı bir sistem seç.',
      ru: 'Выберите хотя бы одну систему для расчёта.',
      en: 'Select at least one system to calculate.',
    },
    disclaimer: {
      az: 'Rəqəmlər bazar aralığına əsaslanan təxmindir və öhdəlik yaratmır. Dəqiq smeta obyektə baxış və texniki tapşırıqdan sonra hazırlanır.',
      ru: 'Цифры — оценка на основе рыночного диапазона и не являются обязательством. Точная смета готовится после осмотра объекта и ТЗ.',
      en: 'The figures are an estimate based on market ranges and are not binding. A precise quote follows the site visit and technical brief.',
    },
    sendEstimate: {
      az: 'Bu hesablama ilə müraciət göndər',
      ru: 'Отправить заявку с этим расчётом',
      en: 'Send a request with this estimate',
    },
  },
};
