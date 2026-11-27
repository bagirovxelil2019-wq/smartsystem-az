// ============================================================================
//  BLOQ
//
//  Yeni yazı əlavə etmək: aşağıdakı massivin ƏN BAŞINA yeni obyekt yaz.
//  Struktur:
//    slug      — ünvanda görünən ad (yalnız kiçik hərf, rəqəm və tire)
//    date      — 'YYYY-MM-DD'
//    category  — aşağıdakı categories siyahısından id
//    title / excerpt — hər üç dildə
//    body      — bloklar massivi, hər dil üçün ayrı:
//                { h2: {az,ru,en} }  başlıq
//                { p:  {az,ru,en} }  abzas
//                { ul: {az:[], ru:[], en:[]} }  siyahı
//                { quote: {az,ru,en} }  vurğulanmış sitat
//
//  SEO qeydi: hər yazının title-ı 60, excerpt-i 155 simvoldan qısa olsun.
// ============================================================================

export const categories = [
  { id: 'smart', title: { az: 'Smart ev', ru: 'Умный дом', en: 'Smart home' } },
  { id: 'security', title: { az: 'Təhlükəsizlik', ru: 'Безопасность', en: 'Security' } },
  { id: 'it', title: { az: 'IT infrastruktur', ru: 'ИТ-инфраструктура', en: 'IT infrastructure' } },
  { id: 'business', title: { az: 'Biznes üçün', ru: 'Для бизнеса', en: 'For business' } },
];

export const posts = [
  // ------------------------------------------------------------------ POST 1
  {
    slug: 'smart-ev-neye-bashlamaq',
    date: '2026-11-20',
    category: 'smart',
    readingTime: 7,
    image: null,
    title: {
      az: 'Smart evə haradan başlamaq lazımdır: 5 addımlıq real plan',
      ru: 'С чего начать умный дом: реальный план из 5 шагов',
      en: 'Where to start with a smart home: a realistic five-step plan',
    },
    excerpt: {
      az: 'Smart ev alqı-satqısı adətən səhv yerdən başlayır — avadanlıqdan. Düzgün ardıcıllıq isə tam əksinədir.',
      ru: 'Покупка умного дома обычно начинается не с того — с оборудования. Правильная последовательность прямо противоположна.',
      en: 'Buying a smart home usually starts in the wrong place — with the hardware. The right order is the opposite.',
    },
    body: [
      {
        p: {
          az: 'Smart ev haqqında ən çox verilən sual belədir: "hansı brendi alım?". Bu sual gec verilməlidir. Çünki brend seçimi evin məntiqindən sonra gəlir, əvvəl yox. Aşağıda sıfırdan başlayan adam üçün real ardıcıllıq var.',
          ru: 'Самый частый вопрос об умном доме звучит так: «какой бренд купить?». Этот вопрос нужно задавать позже. Потому что выбор бренда идёт после логики дома, а не до неё. Ниже — реальная последовательность для того, кто начинает с нуля.',
          en: 'The most common question about smart homes is "which brand should I buy?". That question comes too early. Brand choice follows the logic of the house, not the other way round. Below is the order that actually works when you are starting from zero.',
        },
      },
      {
        h2: {
          az: '1. Əvvəlcə günlük problemi yaz, funksiyanı yox',
          ru: '1. Сначала запишите ежедневную проблему, а не функцию',
          en: '1. Write down the daily problem, not the feature',
        },
      },
      {
        p: {
          az: '"Mənə işıq idarəsi lazımdır" funksiyadır. "Gecə uşağın otağına gedəndə bütün dəhlizi yandırmaq istəmirəm" problemdir. İkincisi sistemi düzgün qurmağa imkan verir, birincisi isə sadəcə avadanlıq siyahısı yaradır. Bir həftə ərzində evdə sizi əsəbləşdirən hər şeyi yazın — siyahı 10-15 maddədən çox olmayacaq və layihənin əsasını o təşkil edəcək.',
          ru: '«Мне нужно управление светом» — это функция. «Ночью, идя в детскую, я не хочу включать весь коридор» — это проблема. Второе позволяет построить систему правильно, первое лишь порождает список оборудования. Запишите в течение недели всё, что раздражает вас дома — список не превысит 10–15 пунктов, и именно он станет основой проекта.',
          en: '"I need lighting control" is a feature. "When I walk to the nursery at night I do not want the whole hallway lit" is a problem. The second lets you engineer the system properly; the first only produces a shopping list. Spend a week writing down everything in the house that annoys you — the list will not exceed ten or fifteen items, and it becomes the basis of the design.',
        },
      },
      {
        h2: {
          az: '2. Təmir mərhələsini müəyyənləşdir — bu, hər şeyi həll edir',
          ru: '2. Определите стадию ремонта — она решает всё',
          en: '2. Establish the stage of your renovation — it decides everything',
        },
      },
      {
        p: {
          az: 'Divarlar açıqdırsa, kabelli sistem (məsələn KNX) mümkündür: daha etibarlı, daha genişlənə bilən, batareya dəyişdirmə problemi yoxdur. Təmir bitibsə, simsiz protokollar (Zigbee, Z-Wave, Wi-Fi relelər) qalır — funksiyaların böyük hissəsi işləyir, amma bəzi məhdudiyyətlər yaranır.',
          ru: 'Если стены открыты, возможна проводная система (например KNX): надёжнее, лучше расширяется, нет проблемы замены батареек. Если ремонт закончен, остаются беспроводные протоколы (Zigbee, Z-Wave, Wi-Fi реле) — большая часть функций работает, но появляются ограничения.',
          en: 'If the walls are open, a wired system such as KNX is on the table: more reliable, easier to extend, no batteries to replace. If the renovation is finished, wireless protocols remain — Zigbee, Z-Wave, Wi-Fi relays — and most functions still work, with some limitations.',
        },
      },
      {
        quote: {
          az: 'Ən bahalı səhv: təmiri bitirib sonra "smart edək" qərarı vermək. Bu, sistemi 2 dəfə bahalaşdırmır — sadəcə bəzi həlləri birdəfəlik bağlayır.',
          ru: 'Самая дорогая ошибка — закончить ремонт и только потом решить «давайте сделаем умный дом». Это не удваивает стоимость — это окончательно закрывает часть решений.',
          en: 'The most expensive mistake is finishing the renovation and only then deciding to "make it smart". It does not double the cost — it permanently closes off some options.',
        },
      },
      {
        h2: {
          az: '3. Hansı sistemlərin birləşəcəyini qərarlaşdır',
          ru: '3. Решите, какие системы будут связаны',
          en: '3. Decide which systems will be connected',
        },
      },
      {
        p: {
          az: 'Smart ev yalnız işıq deyil. Real dəyər sistemlər bir-biri ilə danışanda yaranır: alarm işə düşəndə bütün işıqlar yanır, su sızması aşkarlananda vana bağlanır və telefona bildiriş gedir, kimsə evə girəndə kamera yazmağa başlayır. Ayrı-ayrı alınan cihazlar bunu etmir — bunun üçün vahid kontroller lazımdır.',
          ru: 'Умный дом — это не только свет. Реальная ценность появляется, когда системы общаются между собой: при тревоге включается весь свет, при протечке перекрывается вода и уходит уведомление, при входе человека камера начинает запись. Устройства, купленные по отдельности, так не работают — для этого нужен единый контроллер.',
          en: 'A smart home is not just lighting. The real value appears when systems talk to each other: the alarm triggers and every light comes on, a leak closes the valve and sends a notification, someone enters and the camera starts recording. Devices bought separately do not do this — it takes one controller tying them together.',
        },
      },
      {
        h2: {
          az: '4. Buluddan asılılığı yoxla',
          ru: '4. Проверьте зависимость от облака',
          en: '4. Check the cloud dependency',
        },
      },
      {
        p: {
          az: 'Bu, bazarda ən az danışılan, amma ən vacib məsələdir. Əgər sistemin məntiqi istehsalçının serverindədir, internet kəsiləndə evin açarları işləməyə bilər. Soruşulası sual sadədir: "internet kəsiləndə divar açarı işləyəcək?" Cavab "xeyr"dirsə, bu sistemi yaşayış evində qurmaq risklidir.',
          ru: 'Об этом на рынке говорят меньше всего, а вопрос важнейший. Если логика системы живёт на сервере производителя, при потере интернета выключатели в доме могут перестать работать. Вопрос простой: «при отключении интернета настенный выключатель будет работать?» Если ответ «нет», ставить такую систему в жилом доме рискованно.',
          en: 'This is the least discussed and most important point in the market. If the system logic lives on the manufacturer\'s server, your wall switches may stop working when the internet drops. The question is simple: "with no internet, does the wall switch still work?" If the answer is no, installing that system in a home is a risk.',
        },
      },
      {
        h2: {
          az: '5. Genişlənmə üçün yer saxla',
          ru: '5. Оставьте запас на расширение',
          en: '5. Leave room to expand',
        },
      },
      {
        ul: {
          az: [
            'Paylayıcı paneldə 20-30% boş yer',
            'Kabel marşrutunda ən azı bir ehtiyat boru',
            'Kontrollerdə istifadə olunmamış kanallar',
            'Şəbəkədə ehtiyat portlar və düzgün ünvanlama',
          ],
          ru: [
            '20–30% свободного места в распределительном щите',
            'Минимум одна запасная труба в кабельной трассе',
            'Неиспользованные каналы в контроллере',
            'Резервные порты в сети и корректная адресация',
          ],
          en: [
            '20–30% spare space in the distribution panel',
            'At least one spare conduit along the cable route',
            'Unused channels on the controller',
            'Spare network ports and sensible addressing',
          ],
        },
      },
      {
        p: {
          az: 'Birinci ildə hər şeyi etmək məcburi deyil. Vacib olan infrastrukturun ikinci mərhələyə hazır olmasıdır — əks halda iki il sonra yenidən divar sökmək lazım gələcək.',
          ru: 'Делать всё в первый год необязательно. Важно, чтобы инфраструктура была готова ко второму этапу — иначе через два года снова придётся вскрывать стены.',
          en: 'You do not have to do everything in year one. What matters is that the infrastructure is ready for phase two — otherwise in two years the walls come open again.',
        },
      },
    ],
  },

  // ------------------------------------------------------------------ POST 2
  {
    slug: 'kamera-secimi-sehvler',
    date: '2026-11-12',
    category: 'security',
    readingTime: 8,
    image: null,
    title: {
      az: 'Kamera seçərkən edilən 6 səhv və onların real qiyməti',
      ru: '6 ошибок при выборе камер и во что они обходятся',
      en: 'Six mistakes when choosing cameras and what they really cost',
    },
    excerpt: {
      az: 'Megapiksel sayı ən az əhəmiyyətli göstəricidir. Sistemin dəyəri lazım olan anda görüntünün istifadəyə yararlı olması ilə ölçülür.',
      ru: 'Число мегапикселей — наименее важный показатель. Ценность системы измеряется тем, пригодна ли запись в нужный момент.',
      en: 'Megapixels are the least important number. A system is worth what its footage is worth at the moment you need it.',
    },
    body: [
      {
        p: {
          az: 'Video nəzarət sistemlərində müştərinin ödədiyi pulun böyük hissəsi tez-tez səhv yerə gedir. Aşağıdakı altı səhv Bakıda demək olar ki, hər ikinci obyektdə təkrarlanır.',
          ru: 'В системах видеонаблюдения большая часть денег клиента нередко уходит не туда. Шесть ошибок ниже повторяются почти на каждом втором объекте в Баку.',
          en: 'In surveillance projects a large share of the client\'s money routinely goes to the wrong place. The six mistakes below repeat on roughly every second site in Baku.',
        },
      },
      {
        h2: { az: 'Səhv 1: megapikselə görə seçmək', ru: 'Ошибка 1: выбирать по мегапикселям', en: 'Mistake 1: choosing by megapixels' },
      },
      {
        p: {
          az: '8MP kamera pis işıqlandırılmış yerdə 2MP kameradan daha pis görüntü verə bilər. Səbəb: eyni ölçülü sensorda piksel sayı artdıqca hər pikselin tutduğu işıq azalır. Gecə şəraitində sensor ölçüsü və obyektiv parlaqlığı (f dəyəri) megapikseldən vacibdir.',
          ru: 'Камера 8MP в плохо освещённом месте может давать картинку хуже, чем 2MP. Причина: при том же размере сенсора с ростом числа пикселей каждый пиксель собирает меньше света. Ночью размер сенсора и светосила объектива (значение f) важнее мегапикселей.',
          en: 'An 8MP camera can produce a worse image in poor light than a 2MP one. The reason: on a sensor of the same size, more pixels means each pixel collects less light. At night, sensor size and lens speed (the f-number) matter more than megapixels.',
        },
      },
      {
        h2: { az: 'Səhv 2: arxiv müddətini hesablamamaq', ru: 'Ошибка 2: не считать глубину архива', en: 'Mistake 2: not calculating retention' },
      },
      {
        p: {
          az: 'Ən çox təkrarlanan hal budur: hadisə baş verir, arxivə baxılır — görüntü artıq silinib. Çünki disk 16 kamera üçün hesablanmayıb. Arxiv müddəti kamera sayı, çözünürlük, kadr sürəti və kodlaşdırmadan asılı olaraq hesablanmalı və təklifdə yazılı göstərilməlidir.',
          ru: 'Самый частый сценарий: происходит инцидент, смотрят архив — запись уже стёрта. Потому что диск не рассчитывали под 16 камер. Глубину архива нужно считать по числу камер, разрешению, частоте кадров и кодеку и письменно указывать в предложении.',
          en: 'The most common scenario: an incident happens, someone opens the archive, and the footage is already overwritten — because the disk was never sized for sixteen cameras. Retention has to be calculated from camera count, resolution, frame rate and codec, and written into the proposal.',
        },
      },
      {
        h2: { az: 'Səhv 3: kameranı səhv hündürlükdə quraşdırmaq', ru: 'Ошибка 3: ставить камеру не на той высоте', en: 'Mistake 3: mounting at the wrong height' },
      },
      {
        p: {
          az: 'Çox hündürə qoyulan kamera yalnız papağın üstünü görür — üz tanınmır. Giriş nöqtələrində kamera 2.2-2.5 metr hündürlükdə və üz səviyyəsinə yönəldilmiş olmalıdır. "Oğurlanmasın deyə yuxarı qoyduq" məntiqi sistemi sübut vasitəsi olmaqdan çıxarır.',
          ru: 'Камера, поднятая слишком высоко, видит только макушку — лицо не распознаётся. На входах камера должна быть на высоте 2,2–2,5 м и направлена на уровень лица. Логика «повесили повыше, чтобы не украли» лишает систему доказательной ценности.',
          en: 'A camera mounted too high sees only the top of a head — no face. At entry points the camera belongs at 2.2–2.5 metres, aimed at face level. The "we put it high so nobody steals it" logic strips the system of its evidential value.',
        },
      },
      {
        h2: { az: 'Səhv 4: gecə işıqlandırmasını nəzərə almamaq', ru: 'Ошибка 4: не учитывать ночное освещение', en: 'Mistake 4: ignoring night lighting' },
      },
      {
        p: {
          az: 'IR işıqlandırma ağ-qara görüntü verir və paltarın, avtomobilin rəngini itirir. Rəng lazımdırsa, ya ərazidə ağ işıq olmalıdır, ya da aşağı işıqda rəngli görən kamera seçilməlidir. Bu qərar layihə mərhələsində verilir — quraşdırmadan sonra dəyişmək kamera dəyişmək deməkdir.',
          ru: 'ИК-подсветка даёт чёрно-белую картинку и теряет цвет одежды и автомобиля. Если цвет нужен, либо на территории должен быть белый свет, либо выбирается камера, видящая в цвете при низкой освещённости. Это решается на этапе проекта — после монтажа изменить значит поменять камеру.',
          en: 'Infrared illumination gives a monochrome image and loses the colour of clothing and vehicles. If colour matters, either the area needs white light or you pick a camera that sees in colour at low light. That decision belongs in the design — changing it after installation means changing the camera.',
        },
      },
      {
        h2: { az: 'Səhv 5: şəbəkəni unutmaq', ru: 'Ошибка 5: забыть про сеть', en: 'Mistake 5: forgetting the network' },
      },
      {
        p: {
          az: '16 kamera ciddi trafik yaradır. Ucuz kommutator, kifayət etməyən PoE büdcəsi və ya zəif kabel sistemi bütün layihəni korlayır: görüntü donur, kameralar yenidən başlayır, arxivdə boşluqlar qalır. Avadanlığa qənaət edib şəbəkədə kəsmək ən bahalı qənaətdir.',
          ru: 'Шестнадцать камер создают серьёзный трафик. Дешёвый коммутатор, нехватка бюджета PoE или слабая кабельная система портят весь проект: картинка подвисает, камеры перезагружаются, в архиве появляются пробелы. Экономия на сети — самая дорогая экономия.',
          en: 'Sixteen cameras generate serious traffic. A cheap switch, an inadequate PoE budget or poor cabling ruins the whole project: the image freezes, cameras reboot, and gaps appear in the archive. Saving money on the network is the most expensive saving there is.',
        },
      },
      {
        h2: { az: 'Səhv 6: sistemə heç kimin baxmaması', ru: 'Ошибка 6: за системой никто не следит', en: 'Mistake 6: nobody ever looks at the system' },
      },
      {
        p: {
          az: 'Quraşdırmadan sonra sistem unudulur. Bir kamera sıradan çıxır, disk dolur, qeydiyyat dayanır — və bu, yalnız hadisə baş verəndə bilinir. Ən azı ayda bir dəfə yoxlama (və ya uzaqdan monitorinq) sistemin dəyərini qoruyan tək şeydir.',
          ru: 'После монтажа про систему забывают. Одна камера выходит из строя, диск заполняется, запись останавливается — и узнают об этом только при инциденте. Проверка хотя бы раз в месяц (или удалённый мониторинг) — единственное, что сохраняет ценность системы.',
          en: 'After installation the system is forgotten. A camera dies, a disk fills, recording stops — and it only comes to light during an incident. A monthly check, or remote monitoring, is the only thing that preserves the value of the system.',
        },
      },
    ],
  },

  // ------------------------------------------------------------------ POST 3
  {
    slug: 'ofis-sebeke-auditi',
    date: '2026-11-05',
    category: 'it',
    readingTime: 6,
    image: null,
    title: {
      az: 'Ofis şəbəkəsi niyə dayanır: auditdə ən çox tapılan 5 problem',
      ru: 'Почему падает офисная сеть: 5 самых частых находок аудита',
      en: 'Why office networks go down: the five most common audit findings',
    },
    excerpt: {
      az: 'Dayanmanın səbəbi adətən dünən deyil, iki il əvvəl qoyulur. Audit zamanı eyni beş problem təkrarlanır.',
      ru: 'Причина простоя закладывается не вчера, а два года назад. При аудите повторяются одни и те же пять проблем.',
      en: 'The cause of an outage is laid two years earlier, not yesterday. Audits keep turning up the same five problems.',
    },
    body: [
      {
        p: {
          az: 'Şirkət IT infrastrukturuna adətən dayananda baxır. Halbuki problem bir gündə yaranmır. Aşağıda audit zamanı ən çox rast gəldiyimiz beş hal var — hamısı əvvəlcədən həll oluna bilən şeylərdir.',
          ru: 'На ИТ-инфраструктуру компания смотрит обычно тогда, когда она встала. Но проблема не возникает за один день. Ниже — пять ситуаций, которые мы чаще всего встречаем при аудите; все они решаемы заранее.',
          en: 'Companies look at their IT infrastructure when it stops. But the problem did not appear in a day. Below are the five situations we meet most often during audits — every one of them preventable.',
        },
      },
      {
        h2: { az: '1. Sənədləşdirilməmiş kabel sistemi', ru: '1. Недокументированная кабельная сеть', en: '1. Undocumented cabling' },
      },
      {
        p: {
          az: 'Şkafda 40 kabel var, heç biri işarələnməyib, sxem yoxdur. Nəticə: kiçik bir nasazlığı tapmaq saatlar aparır və hər dəyişiklik risklidir. Bu, bir günlük işlə düzələn, amma illərlə pul yandıran problemdir.',
          ru: 'В шкафу 40 кабелей, ни один не промаркирован, схемы нет. Результат: поиск мелкой неисправности занимает часы, а любое изменение становится риском. Это проблема, которая решается за день, но годами сжигает деньги.',
          en: 'Forty cables in the rack, none labelled, no diagram. The result: tracing a small fault takes hours and every change is a risk. It is a problem fixable in a day that burns money for years.',
        },
      },
      {
        h2: { az: '2. Bir nöqtədə toplanan şəbəkə', ru: '2. Единая точка отказа', en: '2. A single point of failure' },
      },
      {
        p: {
          az: 'Bütün trafik bir kommutatordan keçir, onun da ehtiyatı yoxdur. Həmin cihaz sıradan çıxanda bütün ofis dayanır. Kritik qovşaqlarda ehtiyatlama (redundancy) bahalı deyil — sadəcə layihə mərhələsində düşünülməlidir.',
          ru: 'Весь трафик идёт через один коммутатор, резерва нет. При его отказе встаёт весь офис. Резервирование критических узлов стоит недорого — просто о нём нужно подумать на этапе проекта.',
          en: 'All traffic passes through one switch with no standby. When it fails the whole office stops. Redundancy at critical nodes is not expensive — it simply has to be considered at design time.',
        },
      },
      {
        h2: { az: '3. Yoxlanılmamış ehtiyat nüsxə', ru: '3. Непроверенный бэкап', en: '3. An untested backup' },
      },
      {
        p: {
          az: 'Ehtiyat nüsxə var, amma heç vaxt bərpa edilməyib. Praktikada bu, ehtiyat nüsxənin olmaması deməkdir. 3-2-1 qaydası (3 nüsxə, 2 fərqli mühit, 1 obyektdən kənarda) və ildə ən azı bir dəfə real bərpa testi minimum tələbdir.',
          ru: 'Резервная копия есть, но восстановление никогда не проверялось. На практике это означает, что бэкапа нет. Правило 3-2-1 (3 копии, 2 разных носителя, 1 вне объекта) и реальный тест восстановления хотя бы раз в год — минимум.',
          en: 'The backup exists but has never been restored. In practice that means there is no backup. The 3-2-1 rule — three copies, two media types, one off-site — plus a real restore test at least annually is the minimum.',
        },
      },
      {
        h2: { az: '4. Düz (seqmentlənməmiş) şəbəkə', ru: '4. Плоская (несегментированная) сеть', en: '4. A flat, unsegmented network' },
      },
      {
        p: {
          az: 'Kameralar, qonaq Wi-Fi, mühasibat kompüteri və server eyni şəbəkədə. Bir nöqtədə problem yaranan kimi hamısı təsirlənir. VLAN seqmentasiyası əlavə avadanlıq tələb etmir — mövcud idarə olunan kommutatorda konfiqurasiya məsələsidir.',
          ru: 'Камеры, гостевой Wi-Fi, бухгалтерский компьютер и сервер в одной сети. Проблема в одной точке затрагивает всё. Сегментация VLAN не требует нового оборудования — это вопрос настройки на уже имеющемся управляемом коммутаторе.',
          en: 'Cameras, guest Wi-Fi, the accounting PC and the server all share one network. A problem at one point touches everything. VLAN segmentation needs no new hardware — it is a configuration task on the managed switch already in place.',
        },
      },
      {
        h2: { az: '5. Parolu bir nəfərin bildiyi sistem', ru: '5. Система, пароль от которой знает один человек', en: '5. A system only one person has the password to' },
      },
      {
        p: {
          az: 'Bu, texniki yox, təşkilati risqdir, amma nəticəsi ən ağırdır. Həmin adam işdən çıxanda və ya əlaqə qurulmayanda sistemə giriş itir. Parol seyfi və sənədləşdirilmiş inventar bu riski sıfıra endirir.',
          ru: 'Это не технический, а организационный риск, но последствия самые тяжёлые. Когда человек уходит или с ним не удаётся связаться, доступ к системе теряется. Парольный сейф и документированная инвентаризация сводят риск к нулю.',
          en: 'This is an organisational rather than a technical risk, but the consequences are the worst. When that person leaves, or simply cannot be reached, access to the system is gone. A password vault and a documented inventory reduce the risk to zero.',
        },
      },
    ],
  },

  // ------------------------------------------------------------------ POST 4
  {
    slug: 'magaza-itki-nezaret',
    date: '2026-10-28',
    category: 'business',
    readingTime: 6,
    image: null,
    title: {
      az: 'Mağazada itki: kamera qoymaq niyə özü kifayət etmir',
      ru: 'Потери в магазине: почему одних камер недостаточно',
      en: 'Retail shrinkage: why cameras alone are not enough',
    },
    excerpt: {
      az: 'Kamera hadisəni qeydə alır, amma itkini dayandırmır. Fərqi yaradan üç element var.',
      ru: 'Камера фиксирует событие, но не останавливает потери. Разницу создают три элемента.',
      en: 'A camera records the event but does not stop the loss. Three elements make the difference.',
    },
    body: [
      {
        p: {
          az: 'Mağaza sahibləri kamera quraşdırandan sonra itkinin dayanmadığını görəndə təəccüblənir. Səbəb sadədir: kamera sübut vasitəsidir, qarşısını alma vasitəsi deyil. İtkini azaltmaq üçün üç şey birlikdə işləməlidir.',
          ru: 'Владельцы магазинов удивляются, когда после установки камер потери не прекращаются. Причина проста: камера — средство доказательства, а не предотвращения. Чтобы сократить потери, три вещи должны работать вместе.',
          en: 'Shop owners are surprised when losses continue after cameras go in. The reason is simple: a camera is a tool of proof, not of prevention. To cut shrinkage, three things have to work together.',
        },
      },
      {
        h2: { az: '1. Kassa ilə görüntünün birləşdirilməsi', ru: '1. Связка кассы и видео', en: '1. Tying the till to the footage' },
      },
      {
        p: {
          az: 'Kassa sistemi ilə inteqrasiya olunan nəzarətdə hər çek görüntünün üstünə düşür. "Satış ləğv edildi" əməliyyatını axtarıb o anın videosunu saniyələr içində açmaq mümkün olur. Bu funksiya olmadan 30 günlük arxivdə lazımi anı tapmaq praktik olaraq mümkün deyil.',
          ru: 'При интеграции с кассой каждый чек накладывается на видео. Можно найти операцию «отмена продажи» и за секунды открыть видео того момента. Без этой функции найти нужный момент в архиве за 30 дней практически невозможно.',
          en: 'With POS integration every receipt overlays the footage. You can search for a "sale voided" operation and open the video of that moment in seconds. Without it, finding the right moment in a 30-day archive is practically impossible.',
        },
      },
      {
        h2: { az: '2. Görünən nəzarət', ru: '2. Видимый контроль', en: '2. Visible deterrence' },
      },
      {
        p: {
          az: 'Gizli kamera sübut üçün yaxşıdır, amma qarşısını almır. Kassa zonasında görünən monitor — müştərinin və işçinin özünü ekranda görməsi — ən ucuz və ən təsirli elementlərdən biridir. İkisini birlikdə istifadə etmək düzgündür: görünən kameralar + bir neçə gizli nöqtə.',
          ru: 'Скрытая камера хороша для доказательства, но не предотвращает. Видимый монитор в кассовой зоне — когда покупатель и сотрудник видят себя на экране — один из самых дешёвых и действенных элементов. Правильно использовать оба: видимые камеры плюс несколько скрытых точек.',
          en: 'A hidden camera is good for proof but prevents nothing. A visible monitor at the till — where the customer and the staff member see themselves on screen — is one of the cheapest and most effective elements. Use both: visible cameras plus a few discreet points.',
        },
      },
      {
        h2: { az: '3. Prosesin özü', ru: '3. Сам процесс', en: '3. The process itself' },
      },
      {
        p: {
          az: 'Texnologiya zəif prosesi düzəltmir. Anbara girişin qeydiyyatı, ləğv əməliyyatlarının rəhbər təsdiqi, növbə təhvili zamanı inventar yoxlaması — bunlar kameradan daha çox təsir edir. Nəzarət sistemi bu prosesləri gücləndirir, onları əvəz etmir.',
          ru: 'Технология не исправляет слабый процесс. Учёт входа на склад, подтверждение отмен руководителем, инвентаризация при передаче смены влияют сильнее камер. Система наблюдения усиливает эти процессы, а не заменяет их.',
          en: 'Technology does not fix a weak process. Logging entry to the stockroom, requiring manager approval for voids, counting stock at shift handover — these move the needle more than cameras do. A surveillance system reinforces those processes; it does not replace them.',
        },
      },
      {
        quote: {
          az: 'Praktik qayda: əgər bir hadisəni 5 dəqiqə ərzində tapıb sübut edə bilmirsinizsə, sistem itki idarəsi üçün işləmir.',
          ru: 'Практическое правило: если вы не можете найти и доказать инцидент за 5 минут, система не работает как инструмент контроля потерь.',
          en: 'A practical rule: if you cannot find and prove an incident within five minutes, the system is not working as a loss-control tool.',
        },
      },
    ],
  },

  // ------------------------------------------------------------------ POST 5
  {
    slug: 'smart-ofis-enerji',
    date: '2026-10-18',
    category: 'business',
    readingTime: 5,
    image: null,
    title: {
      az: 'Smart ofis enerjiyə nə qədər qənaət edir — və bu rəqəmə niyə inanmaq olmaz',
      ru: 'Сколько экономит умный офис — и почему этой цифре нельзя верить',
      en: 'How much a smart office saves — and why you should not trust that number',
    },
    excerpt: {
      az: 'Bazarda "40% qənaət" vədi çox eşidilir. Həqiqət isə mövcud vəziyyətdən asılıdır və bunu ölçmədən bilmək mümkün deyil.',
      ru: 'На рынке часто обещают «экономию 40%». На деле всё зависит от текущего состояния, и без замеров это неизвестно.',
      en: 'The market loves promising "40% savings". In reality it depends on your baseline, and without measuring nobody knows.',
    },
    body: [
      {
        p: {
          az: 'Avtomatlaşdırma satışında ən çox istifadə olunan rəqəm qənaət faizidir. Problem ondadır ki, bu rəqəm obyektdən asılı olaraq 5%-dən 40%-ə qədər dəyişir — və əvvəlcədən bilmək üçün ölçmək lazımdır.',
          ru: 'Самая ходовая цифра в продаже автоматизации — процент экономии. Проблема в том, что в зависимости от объекта он колеблется от 5% до 40%, и чтобы знать заранее, нужно измерять.',
          en: 'The most-quoted number in automation sales is the savings percentage. The problem is that depending on the building it ranges from 5% to 40% — and knowing in advance requires measurement.',
        },
      },
      {
        h2: { az: 'Qənaət haradan gəlir', ru: 'Откуда берётся экономия', en: 'Where the savings come from' },
      },
      {
        ul: {
          az: [
            'İş saatından sonra işıq və kondisionerin avtomatik sönməsi',
            'Boş zonaların iştirak sensoru ilə idarə olunması',
            'HVAC-ın cədvəl və zona üzrə işləməsi',
            'Nasazlığın erkən aşkarlanması (sızan sistem aylarla pul yandırır)',
          ],
          ru: [
            'Автоматическое отключение света и кондиционеров после рабочего дня',
            'Управление пустыми зонами по датчикам присутствия',
            'Работа HVAC по расписанию и зонам',
            'Раннее обнаружение неисправностей (протекающая система месяцами жжёт деньги)',
          ],
          en: [
            'Lights and AC switching off automatically after hours',
            'Unoccupied zones managed by presence sensors',
            'HVAC running to a schedule and by zone',
            'Early fault detection — a leaking system burns money for months',
          ],
        },
      },
      {
        h2: { az: 'Niyə faiz vermək dürüst deyil', ru: 'Почему называть процент нечестно', en: 'Why quoting a percentage is dishonest' },
      },
      {
        p: {
          az: 'Qənaət mövcud israfdan gəlir. Əgər bina artıq gecə söndürülürsə və cədvəllə idarə olunursa, avtomatlaşdırmadan gələn effekt kiçik olacaq. Əgər bina 24 saat tam yüklə işləyirsə, effekt böyük olacaq. Yəni "40%" vədi əslində obyektin indi nə qədər israf etdiyi haqqında iddiadır — satıcı isə bunu bilmir.',
          ru: 'Экономия берётся из текущих потерь. Если здание уже выключается на ночь и работает по расписанию, эффект от автоматизации будет небольшим. Если оно работает круглосуточно на полной нагрузке — эффект будет большим. То есть обещание «40%» — это, по сути, утверждение о том, сколько объект тратит впустую сейчас, а продавец этого не знает.',
          en: 'Savings come out of current waste. If the building already shuts down at night and runs to a schedule, automation will add little. If it runs at full load around the clock, the effect is large. So a promise of "40%" is really a claim about how much the building wastes today — something the salesperson does not know.',
        },
      },
      {
        h2: { az: 'Düzgün yanaşma', ru: 'Правильный подход', en: 'The right approach' },
      },
      {
        p: {
          az: 'Audit mərhələsində mövcud istehlak sayğac göstəriciləri ilə ölçülür, sonra hesablama real baza üzərində aparılır. Tətbiqdən sonra eyni sayğac yenidən oxunur. Bu yanaşmada qənaət vəd deyil, ölçülən nəticə olur — və layihənin özünü nə vaxt ödəyəcəyi dəqiq hesablanır.',
          ru: 'На этапе аудита текущее потребление измеряется по счётчикам, затем расчёт строится на реальной базе. После внедрения тот же счётчик снимается повторно. При таком подходе экономия — не обещание, а измеренный результат, и срок окупаемости считается точно.',
          en: 'During the audit, current consumption is measured from the meters and the business case is built on that real baseline. After implementation the same meter is read again. In this approach savings are a measured result rather than a promise, and the payback period can be calculated properly.',
        },
      },
    ],
  },
];

export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}

export function sortedPosts() {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function relatedPosts(slug, category, limit = 3) {
  return sortedPosts()
    .filter((p) => p.slug !== slug)
    .sort((a, b) => (a.category === category ? -1 : 0) - (b.category === category ? -1 : 0))
    .slice(0, limit);
}
