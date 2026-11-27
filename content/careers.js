// ============================================================================
//  KARYERA / VAKANSİYALAR
//  ⚠️ DƏYİŞ: real vakansiyalarla əvəz et. Vakansiya yoxdursa `vacancies`
//  massivini boş qoy ([]) — səhifə avtomatik "hazırda açıq vakansiya yoxdur,
//  CV göndərə bilərsiniz" mətnini göstərir.
// ============================================================================

export const careersIntro = {
  title: { az: 'Komandaya qoşul', ru: 'Присоединяйся к команде', en: 'Join the team' },
  lead: {
    az: 'Bizdə iş obyektdə başlayır: ölçü götürmək, kabel çəkmək, sistemi işə salmaq və onu illərlə yaşatmaq. Sənədləşməyə, dürüst texniki rəyə və işi yarımçıq qoymamağa önəm veririk. Təcrübəsi az olan, amma öyrənməyə hazır adamlara da baxırıq.',
    ru: 'У нас работа начинается на объекте: снять замеры, протянуть кабель, запустить систему и поддерживать её годами. Мы ценим документирование, честное техническое мнение и привычку не оставлять работу недоделанной. Рассматриваем и тех, у кого мало опыта, но есть готовность учиться.',
    en: 'Here the work starts on site: taking measurements, pulling cable, commissioning a system and keeping it alive for years. We value documentation, honest technical opinion and the habit of not leaving a job half-done. We also consider people with little experience who are ready to learn.',
  },
  perks: [
    { az: 'Rəsmi əmək müqaviləsi', ru: 'Официальный трудовой договор', en: 'Formal employment contract' },
    { az: 'Avadanlıq istehsalçılarının təlimləri və sertifikatlaşma', ru: 'Обучение и сертификация от производителей оборудования', en: 'Manufacturer training and certification' },
    { az: 'Fərqli obyekt tipləri — iş monoton olmur', ru: 'Разные типы объектов — работа не монотонная', en: 'Varied site types — the work is not monotonous' },
    { az: 'Nəticəyə görə artım imkanı', ru: 'Возможность роста по результатам', en: 'Growth based on results' },
  ],
};

export const vacancies = [
  {
    id: 'cctv-engineer',
    title: {
      az: 'Təhlükəsizlik sistemləri mühəndisi (CCTV / SKUD)',
      ru: 'Инженер систем безопасности (CCTV / СКУД)',
      en: 'Security systems engineer (CCTV / access control)',
    },
    type: { az: 'Tam iş günü · Bakı', ru: 'Полный день · Баку', en: 'Full time · Baku' },
    desc: {
      az: 'Video nəzarət və giriş nəzarəti sistemlərinin layihələndirilməsi, quraşdırılması və işə salınması. Obyektə baxış, kamera yerləşmə planının hazırlanması, konfiqurasiya və müştəri təlimi.',
      ru: 'Проектирование, монтаж и пусконаладка систем видеонаблюдения и СКУД. Осмотр объекта, подготовка плана размещения камер, настройка и обучение клиента.',
      en: 'Designing, installing and commissioning surveillance and access control systems. Site visits, camera layout planning, configuration and client training.',
    },
    requirements: [
      { az: 'IP kameralar, NVR və şəbəkə əsasları üzrə praktik təcrübə', ru: 'Практический опыт с IP-камерами, NVR и основами сети', en: 'Hands-on experience with IP cameras, NVRs and networking basics' },
      { az: 'Hikvision / Dahua konfiqurasiyası', ru: 'Настройка Hikvision / Dahua', en: 'Hikvision / Dahua configuration' },
      { az: 'Sürücülük vəsiqəsi (üstünlükdür)', ru: 'Водительские права (преимущество)', en: 'Driving licence (an advantage)' },
      { az: 'Azərbaycan dili, texniki rus və ya ingilis dili', ru: 'Азербайджанский язык, технический русский или английский', en: 'Azerbaijani, plus technical Russian or English' },
    ],
  },
  {
    id: 'automation-engineer',
    title: {
      az: 'Avtomatlaşdırma mühəndisi (KNX / smart ev)',
      ru: 'Инженер автоматизации (KNX / умный дом)',
      en: 'Automation engineer (KNX / smart home)',
    },
    type: { az: 'Tam iş günü · Bakı', ru: 'Полный день · Баку', en: 'Full time · Baku' },
    desc: {
      az: 'Smart ev və bina avtomatlaşdırma layihələrinin icrası: paylayıcı panelin yığılması, kontroller proqramlaşdırması, ssenarilərin qurulması və obyektin təslimi.',
      ru: 'Реализация проектов умного дома и автоматизации зданий: сборка щита, программирование контроллеров, настройка сценариев и сдача объекта.',
      en: 'Delivering smart home and building automation projects: panel assembly, controller programming, scene configuration and site handover.',
    },
    requirements: [
      { az: 'KNX, Zigbee və ya Home Assistant ilə iş təcrübəsi', ru: 'Опыт работы с KNX, Zigbee или Home Assistant', en: 'Experience with KNX, Zigbee or Home Assistant' },
      { az: 'Elektrik sxemlərini oxumaq bacarığı', ru: 'Умение читать электрические схемы', en: 'Ability to read electrical drawings' },
      { az: 'Zəif cərəyan sistemləri üzrə təhsil və ya təcrübə', ru: 'Образование или опыт в слаботочных системах', en: 'Education or experience in low-voltage systems' },
    ],
  },
  {
    id: 'frontend-dev',
    title: {
      az: 'Veb developer (Next.js / React)',
      ru: 'Веб-разработчик (Next.js / React)',
      en: 'Web developer (Next.js / React)',
    },
    type: { az: 'Tam iş günü / hibrid · Bakı', ru: 'Полный день / гибрид · Баку', en: 'Full time / hybrid · Baku' },
    desc: {
      az: 'Müştəri saytları, daxili idarəetmə panelləri və nəzarət sistemlərinin verilənlərini göstərən hesabat interfeyslərinin hazırlanması.',
      ru: 'Разработка клиентских сайтов, внутренних панелей управления и интерфейсов отчётности по данным систем контроля.',
      en: 'Building client websites, internal admin panels and reporting interfaces over data from control systems.',
    },
    requirements: [
      { az: 'React və Next.js ilə real layihə təcrübəsi', ru: 'Опыт реальных проектов на React и Next.js', en: 'Real project experience with React and Next.js' },
      { az: 'REST API inteqrasiyası', ru: 'Интеграция REST API', en: 'REST API integration' },
      { az: 'Git ilə komanda işi', ru: 'Командная работа с Git', en: 'Team workflow with Git' },
      { az: 'Portfolio və ya GitHub profili', ru: 'Портфолио или профиль GitHub', en: 'A portfolio or GitHub profile' },
    ],
  },
];
