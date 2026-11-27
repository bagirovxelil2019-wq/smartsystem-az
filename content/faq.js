// ============================================================================
//  FAQ — ümumi suallar (xidmət səhifələrindəki FAQ-lar ayrıca services.js-dədir)
//  Bu suallar həm FAQ səhifəsində, həm Google-un FAQ schema-sında istifadə olunur.
// ============================================================================

export const faqCategories = [
  { id: 'start', title: { az: 'Başlamaq', ru: 'Начало работы', en: 'Getting started' } },
  { id: 'price', title: { az: 'Qiymət və ödəniş', ru: 'Цена и оплата', en: 'Price and payment' } },
  { id: 'tech', title: { az: 'Texniki suallar', ru: 'Технические вопросы', en: 'Technical questions' } },
  { id: 'after', title: { az: 'Zəmanət və servis', ru: 'Гарантия и сервис', en: 'Warranty and service' } },
];

export const faq = [
  {
    cat: 'start',
    q: { az: 'İşə necə başlayırıq?', ru: 'С чего начинается работа?', en: 'How does the work begin?' },
    a: {
      az: 'Zəng və ya WhatsApp mesajı ilə. Qısa söhbətdə obyektin tipini, sahəsini və əsas problemi müəyyənləşdiririk. Sonra mühəndis obyektə gəlir, ölçü götürür və yazılı texniki təklif hazırlayır. Baxış və təklif mərhələsi ödənişsizdir və sizi heç nəyə məcbur etmir.',
      ru: 'Со звонка или сообщения в WhatsApp. В коротком разговоре определяем тип объекта, площадь и основную задачу. Затем инженер выезжает на объект, снимает замеры и готовит письменное техническое предложение. Осмотр и предложение бесплатны и ни к чему вас не обязывают.',
      en: 'With a call or a WhatsApp message. In a short conversation we establish the type of site, its area and the core problem. An engineer then visits, takes measurements and prepares a written technical proposal. The visit and the proposal are free and commit you to nothing.',
    },
  },
  {
    cat: 'start',
    q: { az: 'Təmir mərhələsindən əvvəl, yoxsa sonra müraciət etmək daha yaxşıdır?', ru: 'Обращаться до ремонта или после?', en: 'Should I get in touch before or after the renovation?' },
    a: {
      az: 'Əvvəl — birmənalı. Kabel marşrutları divar bağlanmadan çəkilsə, nəticə həm texniki cəhətdən güclü, həm ucuz olur. Təmir bitibsə də imkan var: simsiz protokollarla işləyirik, amma funksionallıq bir qədər məhdudlaşır və bəzi həllər (məsələn tam KNX sistemi) mümkün olmur.',
      ru: 'Безусловно до. Если кабельные трассы проложены до закрытия стен, результат и технически сильнее, и дешевле. Если ремонт закончен — вариант тоже есть: работаем беспроводными протоколами, но функциональность немного ограничивается, а часть решений (например полный KNX) становится невозможной.',
      en: 'Before, without question. Cable routes laid before the walls close give a technically stronger and cheaper result. If the renovation is finished there is still a path — we use wireless protocols — but functionality narrows slightly and some options (a full KNX system, for instance) are off the table.',
    },
  },
  {
    cat: 'start',
    q: { az: 'Kiçik obyektlərlə də işləyirsiniz?', ru: 'Работаете ли вы с небольшими объектами?', en: 'Do you work with small sites?' },
    a: {
      az: 'Bəli. Bir mənzilə 4 kamera, bir ofisə giriş nəzarəti, bir mağazaya alarm — bunlar normal işlərdir. Minimum layihə həcmi məhdudiyyəti qoymuruq, çünki kiçik obyektlər tez-tez böyüyür və uzunmüddətli münasibətə çevrilir.',
      ru: 'Да. Четыре камеры в квартиру, СКУД в один офис, сигнализация в магазин — это нормальные работы. Минимального объёма проекта мы не устанавливаем, потому что небольшие объекты часто вырастают и превращаются в долгие отношения.',
      en: 'Yes. Four cameras in an apartment, access control for a single office, an alarm for one shop — these are normal jobs. We set no minimum project size, because small sites often grow into long relationships.',
    },
  },
  {
    cat: 'price',
    q: { az: 'Qiymət nədən asılıdır?', ru: 'От чего зависит цена?', en: 'What determines the price?' },
    a: {
      az: 'Üç əsas amildən: avadanlığın sinfi (brend və model), iş həcmi (kabel uzunluğu, nöqtə sayı, obyektin çətinliyi) və inteqrasiya dərinliyi. Eyni 16 kameralı sistem baza və peşəkar avadanlıqla 2-3 dəfə fərqlənə bilər — ona görə təklifdə həmişə ən azı iki variant veririk ki, fərqi özünüz görüb seçim edəsiniz.',
      ru: 'От трёх основных факторов: класс оборудования (бренд и модель), объём работ (длина кабеля, число точек, сложность объекта) и глубина интеграции. Одна и та же система на 16 камер на базовом и профессиональном оборудовании может различаться в 2–3 раза — поэтому в предложении мы всегда даём минимум два варианта, чтобы вы видели разницу и выбирали сами.',
      en: 'Three main factors: the class of equipment (brand and model), the scope of work (cable runs, number of points, site complexity) and the depth of integration. The same sixteen-camera system can differ two- to threefold between budget and professional hardware — which is why every proposal carries at least two options so you can see the difference and choose.',
    },
  },
  {
    cat: 'price',
    q: { az: 'Ödəniş necə aparılır?', ru: 'Как производится оплата?', en: 'How does payment work?' },
    a: {
      az: 'Mərhələli: müqavilə bağlananda avans (avadanlığın alınması üçün), quraşdırma bitəndə əsas hissə, sınaq və təslimatdan sonra son hissə. Mərhələlər və məbləğlər müqavilədə yazılır. Nağd və köçürmə, fiziki və hüquqi şəxslər üçün sənədli ödəniş mümkündür.',
      ru: 'Поэтапно: аванс при подписании договора (на закупку оборудования), основная часть по завершении монтажа, остаток после пусконаладки и сдачи. Этапы и суммы фиксируются в договоре. Возможна оплата наличными и переводом, для физических и юридических лиц — с документами.',
      en: 'In stages: an advance on signing (to procure equipment), the main instalment on completion of installation, and the balance after commissioning and handover. Stages and amounts are written into the contract. Cash and bank transfer are both available, with full documentation for companies and individuals.',
    },
  },
  {
    cat: 'price',
    q: { az: 'Hissə-hissə, mərhələli layihə mümkündür?', ru: 'Можно ли делать проект поэтапно?', en: 'Can the project be done in phases?' },
    a: {
      az: 'Bəli və tez-tez bunu özümüz təklif edirik. Məsələn birinci mərhələdə kabel infrastrukturu və kritik nöqtələr, ikinci mərhələdə qalan kameralar və avtomatlaşdırma. Vacib şərt: birinci mərhələdə infrastruktur gələcək genişlənməyə hazır qoyulmalıdır — bunu layihədə nəzərə alırıq.',
      ru: 'Да, и часто мы сами это предлагаем. Например, на первом этапе — кабельная инфраструктура и критические точки, на втором — остальные камеры и автоматизация. Важное условие: на первом этапе инфраструктура должна закладываться с запасом под расширение — это мы учитываем в проекте.',
      en: 'Yes, and we often propose it ourselves. For instance: phase one covers the cabling and the critical points, phase two the remaining cameras and automation. One condition matters — phase one must leave the infrastructure ready to expand, and we design for that.',
    },
  },
  {
    cat: 'tech',
    q: { az: 'Hansı brendlərlə işləyirsiniz?', ru: 'С какими брендами вы работаете?', en: 'Which brands do you work with?' },
    a: {
      az: 'Təhlükəsizlikdə Hikvision, Dahua, Uniview, Axis; giriş nəzarətində ZKTeco, Suprema, BAS-IP; avtomatlaşdırmada KNX, Zigbee, Shelly, Home Assistant, Loxone; şəbəkədə Cisco, Ubiquiti, MikroTik, Fortinet. Brend seçimi büdcə və tələbə görə edilir — bir brendə bağlı deyilik və bu, obyekt üçün ən uyğun həlli seçməyə imkan verir.',
      ru: 'В безопасности — Hikvision, Dahua, Uniview, Axis; в СКУД — ZKTeco, Suprema, BAS-IP; в автоматизации — KNX, Zigbee, Shelly, Home Assistant, Loxone; в сети — Cisco, Ubiquiti, MikroTik, Fortinet. Бренд подбирается под бюджет и требования — мы не привязаны к одному вендору, и это позволяет выбирать решение под объект.',
      en: 'For security: Hikvision, Dahua, Uniview, Axis. For access control: ZKTeco, Suprema, BAS-IP. For automation: KNX, Zigbee, Shelly, Home Assistant, Loxone. For networking: Cisco, Ubiquiti, MikroTik, Fortinet. Brand choice follows budget and requirements — we are not tied to one vendor, which lets us pick what actually fits the site.',
    },
  },
  {
    cat: 'tech',
    q: { az: 'Mövcud sistemi genişləndirmək olar, yoxsa hər şey dəyişməlidir?', ru: 'Можно ли расширить существующую систему или нужно всё менять?', en: 'Can an existing system be extended, or does everything need replacing?' },
    a: {
      az: 'Əksər hallarda genişləndirmək mümkündür. Audit zamanı mövcud kabel, kamera və kontrollerin vəziyyətini yoxlayırıq. Köhnə analoq kameralar hibrid qeydedici ilə saxlanıla bilər, kabel infrastrukturu çox vaxt istifadəyə yararlı olur. "Hamısını dəyişmək lazımdır" cavabı yalnız texniki əsas olduqda verilir və səbəbi yazılı izah olunur.',
      ru: 'В большинстве случаев расширение возможно. При аудите мы проверяем состояние существующего кабеля, камер и контроллеров. Старые аналоговые камеры можно сохранить через гибридный регистратор, кабельная инфраструктура часто пригодна. Ответ «нужно менять всё» даётся только при технических основаниях, и причина объясняется письменно.',
      en: 'In most cases it can be extended. The audit checks the condition of existing cabling, cameras and controllers. Old analogue cameras can often be kept via a hybrid recorder, and the cabling is frequently reusable. We only say "everything must be replaced" when there is a technical reason, and we put that reason in writing.',
    },
  },
  {
    cat: 'tech',
    q: { az: 'Sistemi özüm telefondan idarə edə biləcəm?', ru: 'Смогу ли я сам управлять системой с телефона?', en: 'Will I be able to operate the system from my phone myself?' },
    a: {
      az: 'Bəli, və təslimat zamanı bunun təlimi keçirilir. Sadə izahla göstərilir: necə baxılır, arxivdən necə fraqment tapılır, ssenari necə dəyişdirilir, yeni istifadəçi necə əlavə olunur. Personal dəyişəndə təkrar brifinq servis müqaviləsinə daxildir.',
      ru: 'Да, и при сдаче проводится обучение. Простым языком показываем: как смотреть, как найти фрагмент в архиве, как изменить сценарий, как добавить пользователя. При смене персонала повторный брифинг входит в сервисный договор.',
      en: 'Yes, and we train you at handover. In plain terms we show how to view, how to find a clip in the archive, how to change a scene and how to add a user. If your staff change, a repeat briefing is included in the service contract.',
    },
  },
  {
    cat: 'tech',
    q: { az: 'Məlumatlar kimdə saxlanılır?', ru: 'Где и у кого хранятся данные?', en: 'Who holds the data?' },
    a: {
      az: 'Video arxiv və sistem məlumatları obyektdəki avadanlıqda — sizin mülkiyyətinizdə saxlanılır. Buluda yalnız siz istəsəniz kopyalanır. Təslimatdan sonra bütün administrator parolları sizə verilir; biz sistemə yalnız sizin icazənizlə və servis zərurəti olanda qoşuluruq.',
      ru: 'Видеоархив и данные системы хранятся на оборудовании объекта — в вашей собственности. В облако копируются только по вашему желанию. После сдачи все администраторские пароли передаются вам; мы подключаемся к системе только с вашего разрешения и при сервисной необходимости.',
      en: 'Footage and system data stay on equipment at your site, in your ownership. Cloud copies happen only if you ask for them. All administrator credentials are handed to you at the end; we connect only with your permission and only when service requires it.',
    },
  },
  {
    cat: 'after',
    q: { az: 'Zəmanət nə qədərdir?', ru: 'Какая гарантия?', en: 'What is the warranty?' },
    a: {
      az: 'Avadanlığa istehsalçı zəmanəti (modelə görə dəyişir, adətən 2-3 il), quraşdırma işlərinə öz zəmanətimiz verilir. Zəmanət şərtləri — nə daxildir, nə daxil deyil — müqavilədə açıq yazılır. Elektrik şəbəkəsindəki sıçrayışlar və üçüncü şəxs müdaxiləsi istisnalardır, bunu əvvəlcədən bildiririk.',
      ru: 'На оборудование — гарантия производителя (зависит от модели, обычно 2–3 года), на монтажные работы — наша собственная гарантия. Условия гарантии — что входит, что нет — прописываются в договоре прямо. Скачки в электросети и вмешательство третьих лиц являются исключениями, об этом мы сообщаем заранее.',
      en: 'Equipment carries the manufacturer warranty (typically two to three years, depending on the model); installation carries ours. What is and is not covered is stated plainly in the contract. Mains surges and third-party interference are exclusions, and we say so up front.',
    },
  },
  {
    cat: 'after',
    q: { az: 'Nasazlıq olanda nə qədər müddətdə gəlirsiniz?', ru: 'За какой срок вы приезжаете при неисправности?', en: 'How quickly do you respond to a fault?' },
    a: {
      az: 'Servis müqaviləsi varsa müddət sənəddə yazılır və kritiklik dərəcəsinə görə fərqlənir: tam dayanma, qismən nasazlıq, kiçik qüsur. Müqaviləsiz müraciətlərdə növbə qaydası ilə, imkan daxilində cavab verilir. Dürüst olmaq lazımdır: SLA olmadan konkret saat vəd etmək mümkün deyil.',
      ru: 'При наличии сервисного договора срок указан в документе и различается по степени критичности: полный простой, частичная неисправность, мелкий дефект. Без договора обращения обрабатываются в порядке очереди, по возможности. Нужно быть честным: без SLA обещать конкретные часы невозможно.',
      en: 'Under a service contract the window is written into the document and varies by severity: full outage, partial fault, minor defect. Without a contract, requests are handled in turn as capacity allows. To be straight about it: without an SLA no specific hour can be promised.',
    },
  },
  {
    cat: 'after',
    q: { az: 'Servis müqaviləsi məcburidir?', ru: 'Обязателен ли сервисный договор?', en: 'Is a service contract mandatory?' },
    a: {
      az: 'Xeyr. Amma yanğın sistemləri və 16+ kameralı obyektlər üçün ciddi tövsiyə edirik — çünki bu sistemlər baxılmadıqda səssizcə sıradan çıxır və bunu yalnız lazım olan anda bilirsiniz. Müqavilə olmadan da müraciət edə bilərsiniz, sadəcə cavab müddəti zəmanətli olmur.',
      ru: 'Нет. Но для пожарных систем и объектов с 16+ камерами мы настоятельно рекомендуем — такие системы без обслуживания выходят из строя незаметно, и узнаёте вы об этом в самый нужный момент. Обратиться можно и без договора, просто срок реакции не будет гарантированным.',
      en: 'No. But for fire systems and sites with sixteen or more cameras we strongly recommend one — unmaintained, these systems fail silently and you find out at the worst possible moment. You can still call without a contract; the response time simply is not guaranteed.',
    },
  },
];

export function faqByCategory(catId) {
  return faq.filter((f) => f.cat === catId);
}
