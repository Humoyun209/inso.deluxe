import type { Language } from '@/lib/insopharm-data';

export interface NewsExternalLink {
  label: Record<Language, string>;
  url: string;
}

export interface NewsTag {
  key: string;
  label: Record<Language, string>;
}

export interface NewsHighlight {
  label: Record<Language, string>;
  value: Record<Language, string>;
}

export interface NewsItem {
  id: string;
  category: Record<Language, string>;
  date: Record<Language, string>;
  readTime: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  paragraphs: Record<Language, string[]>;
  image: string;
  imageAlt: Record<Language, string>;
  tags: NewsTag[];
  highlights?: NewsHighlight[];
  gallery?: string[];
  externalLinks?: NewsExternalLink[];
}

export const NEWS_TAGS: Record<string, NewsTag> = {
  eurouz: {
    key: 'eurouz',
    label: { ru: 'EUROUZ', uz: 'EUROUZ', en: 'EUROUZ', zh: 'EUROUZ' },
  },
  partnership: {
    key: 'partnership',
    label: { ru: 'Партнёрство', uz: 'Hamkorlik', en: 'Partnership', zh: '合作伙伴' },
  },
  tashkent: {
    key: 'tashkent',
    label: { ru: 'Ташкент', uz: 'Toshkent', en: 'Tashkent', zh: '塔什干' },
  },
  events: {
    key: 'events',
    label: { ru: 'События', uz: 'Tadbirlar', en: 'Events', zh: '活动动态' },
  },
  gdp: {
    key: 'gdp',
    label: { ru: 'Стандарт GDP', uz: 'GDP standarti', en: 'WHO GDP', zh: 'GDP 标准' },
  },
  logistics: {
    key: 'logistics',
    label: { ru: 'Логистика', uz: 'Logistika', en: 'Logistics', zh: '医药物流' },
  },
  infrastructure: {
    key: 'infrastructure',
    label: { ru: 'Инфраструктура', uz: 'Infratuzilma', en: 'Infrastructure', zh: '基础设施' },
  },
  europe: {
    key: 'europe',
    label: { ru: 'Европа', uz: 'Yevropa', en: 'Europe', zh: '欧洲合作' },
  },
  quality: {
    key: 'quality',
    label: { ru: 'Контроль качества', uz: 'Sifat nazorati', en: 'Quality Audit', zh: '质量审计' },
  },
};

export const INSO_NEWS: NewsItem[] = [
  {
    id: 'eurouz-winter-soiree-2026',
    category: {
      ru: 'Партнёрство · EUROUZ',
      uz: 'Hamkorlik · EUROUZ',
      en: 'Partnership · EUROUZ',
      zh: '合作伙伴 · EUROUZ',
    },
    date: {
      ru: '11 декабря 2026',
      uz: '2026-yil 11-dekabr',
      en: 'December 11, 2026',
      zh: '2026年12月11日',
    },
    readTime: {
      ru: '3 мин чтения',
      uz: '3 daqiqa o‘qish',
      en: '3 min read',
      zh: '阅读需3分钟',
    },
    title: {
      ru: 'EUROUZ European Winter Night Soirée 2026 в Ташкенте',
      uz: 'Toshkentda EUROUZ European Winter Night Soirée 2026 oqshomi',
      en: 'EUROUZ European Winter Night Soirée 2026 in Tashkent',
      zh: '2026年塔什干 EUROUZ 欧洲冬夜盛会',
    },
    summary: {
      ru: 'Более 200 участников, партнёров и гостей EUROUZ собрались в JW Marriott Tashkent City под живой джаз, чтобы подвести итоги года и укрепить деловые связи между Европой и Узбекистаном.',
      uz: 'JW Marriott Tashkent City mehmonxonasida 200 dan ortiq EUROUZ a’zolari va hamkorlari jonli jaz sadolari ostida yil yakunlarini sarhisob qilib, Yevropa va O‘zbekiston aloqalarini mustahkamlashdi.',
      en: 'Over 200 EUROUZ members, partners and distinguished guests gathered at JW Marriott Hotel Tashkent City with live jazz to celebrate 2026 partnerships and strengthen Europe–Uzbekistan economic ties.',
      zh: '超过200位 EUROUZ 会员、合作伙伴及嘉宾齐聚塔什干 JW 万豪酒店，在现场爵士乐中回顾2026年合作成果，进一步巩固欧洲与乌兹别克斯坦的经贸联系。',
    },
    paragraphs: {
      ru: [
        '11 декабря Ассоциация по экономическому сотрудничеству Европы и Узбекистана (EUROUZ) объединила более 200 членов ассоциации, деловых партнёров и почётных гостей на ежегодном торжественном вечере European Winter Night Soirée 2026 в отеле JW Marriott Hotel Tashkent City.',
        'Вечер под аккомпанемент живого джаза стал тёплой площадкой для подведения итогов продуктивного года, обновления деловых контактов и открытых диалогов о будущих инициативах, укрепляющих экономическое взаимодействие между Европой и Узбекистаном.',
        'Благодарим всех гостей, участников и партнёров за вовлечённость и созидательное сотрудничество в 2026 году. Особая признательность спонсорам мероприятия: BMCA, EY, Legalmax Law Firm, SCHNEIDER GROUP и SIAD Group. С уверенностью смотрим в 2027 год и к новым совместным проектам.',
      ],
      uz: [
        '11-dekabr kuni Yevropa–O‘zbekiston Iqtisodiy Hamkorlik Assotsiatsiyasi (EUROUZ) JW Marriott Hotel Tashkent City mehmonxonasida an’anaviy European Winter Night Soirée 2026 oqshomida 200 dan ortiq a’zolar, hamkorlar va faxriy mehmonlarni birlashtirdi.',
        'Jonli jaz musiqasi ostida o‘tgan tadbir samarali yil yakunlarini sarhisob qilish, qadrli hamkorlik aloqalarini yangilash hamda Yevropa va O‘zbekiston o‘rtasidagi iqtisodiy ko‘priklarni yanada mustahkamlash uchun samimiy muloqot maydoniga aylandi.',
        '2026-yilda faol ishtirok etgan barcha mehmonlar va hamkorlarga, shuningdek tadbir homiylari — BMCA, EY, Legalmax Law Firm, SCHNEIDER GROUP va SIAD Group kompaniyalariga alohida minnatdorchilik bildiramiz. 2027-yilda yangi qo‘shma loyihalar va hamkorliklarni intiqlik bilan kutamiz.',
      ],
      en: [
        'On 11 December, EUROUZ had the pleasure of welcoming more than 200 members, partners and distinguished guests to the JW Marriott Hotel Tashkent City for its annual European Winter Night Soirée.',
        'Set to live jazz, the evening offered a warm occasion to reflect on a productive year, renew valued connections and open new dialogues celebrating the partnerships that defined 2026 and strengthened economic ties between Europe and Uzbekistan.',
        'Sincere gratitude is extended to all guests, members and partners for their continued collaboration, with special thanks to the event sponsors: BMCA, EY, Legalmax Law Firm, SCHNEIDER GROUP and SIAD Group. We look forward to building on this momentum and forging new partnerships in 2027.',
      ],
      zh: [
        '12月11日，欧洲—乌兹别克斯坦经济合作协会（EUROUZ）在塔什干 JW 万豪酒店成功举办年度“欧洲冬夜盛会”（European Winter Night Soirée 2026），热烈欢迎逾200位会员代表、合作伙伴及特邀嘉宾出席。',
        '在悠扬的现场爵士乐氛围中，与会嘉宾共同回顾了硕果累累的2026年，巩固珍贵友谊并开启全新对话，庆祝推动欧洲与乌兹别克斯坦经贸合作不断深化的重要伙伴关系。',
        '衷心感谢所有嘉宾、会员与合作伙伴一年来的支持与协作，并特别鸣谢本届活动赞助商：BMCA、EY、Legalmax Law Firm、SCHNEIDER GROUP 及 SIAD Group。期待2027年携手迈向合作新征程。',
      ],
    },
    image: '/assets/news/eurouz-2026-1.jpg',
    imageAlt: {
      ru: 'EUROUZ European Winter Night Soirée 2026 в отеле JW Marriott Tashkent City',
      uz: 'JW Marriott Tashkent City mehmonxonasidagi EUROUZ European Winter Night Soirée 2026 tadbiri',
      en: 'EUROUZ European Winter Night Soirée 2026 at JW Marriott Hotel Tashkent City',
      zh: '塔什干 JW 万豪酒店 EUROUZ 2026 欧洲冬夜盛会现场',
    },
    tags: [NEWS_TAGS.eurouz, NEWS_TAGS.partnership, NEWS_TAGS.europe, NEWS_TAGS.tashkent, NEWS_TAGS.events],
    highlights: [
      {
        label: { ru: 'Площадка', uz: 'Manzil', en: 'Venue', zh: '地点' },
        value: {
          ru: 'JW Marriott Tashkent City',
          uz: 'JW Marriott Tashkent City',
          en: 'JW Marriott Tashkent City',
          zh: '塔什干 JW 万豪酒店',
        },
      },
      {
        label: { ru: 'Участники', uz: 'Ishtirokchilar', en: 'Attendance', zh: '出席规模' },
        value: {
          ru: '200+ гостей и членов EUROUZ',
          uz: '200+ a’zo va mehmonlar',
          en: '200+ members & guests',
          zh: '200+ 会员及特邀嘉宾',
        },
      },
      {
        label: { ru: 'Спонсоры', uz: 'Homiylar', en: 'Sponsors', zh: '赞助伙伴' },
        value: {
          ru: 'BMCA, EY, Legalmax, SCHNEIDER GROUP, SIAD',
          uz: 'BMCA, EY, Legalmax, SCHNEIDER GROUP, SIAD',
          en: 'BMCA, EY, Legalmax, SCHNEIDER GROUP, SIAD',
          zh: 'BMCA、EY、Legalmax、SCHNEIDER GROUP、SIAD',
        },
      },
    ],
    gallery: [
      '/assets/news/eurouz-2026-1.jpg',
      '/assets/news/eurouz-2026-2.jpg',
      '/assets/news/eurouz-2026-3.jpg',
      '/assets/news/eurouz-2026-4.jpg',
      '/assets/news/eurouz-2026-5.jpg',
      '/assets/news/eurouz-2026-6.jpg',
      '/assets/news/eurouz-2026-7.jpg',
      '/assets/news/eurouz-2026-8.jpg',
      '/assets/news/eurouz-2026-9.jpg',
      '/assets/news/eurouz-2026-10.jpg',
    ],
    externalLinks: [
      {
        label: {
          ru: 'Все фото на Flickr',
          uz: 'Flickr’dagi barcha suratlar',
          en: 'All Photos on Flickr',
          zh: '查看 Flickr 完整相册',
        },
        url: 'https://flic.kr/s/aHBqjDdMme',
      },
      {
        label: {
          ru: 'Сайт EUROUZ',
          uz: 'EUROUZ veb-sayti',
          en: 'EUROUZ Website',
          zh: 'EUROUZ 官网',
        },
        url: 'https://eurouz.com/',
      },
    ],
  },
  {
    id: 'gdp-hub-expansion',
    category: {
      ru: 'Инфраструктура и логистика',
      uz: 'Infratuzilma va logistika',
      en: 'Infrastructure & Logistics',
      zh: '仓储基础设施与物流',
    },
    date: {
      ru: '18 ноября 2026',
      uz: '18-noyabr, 2026',
      en: 'November 18, 2026',
      zh: '2026年11月18日',
    },
    readTime: {
      ru: '3 мин чтения',
      uz: '3 daqiqa o‘qish',
      en: '3 min read',
      zh: '阅读需3分钟',
    },
    image: '/assets/pharma/sklad2.webp',
    imageAlt: {
      ru: 'Вторая очередь центрального GDP-комплекса INSO Group',
      uz: 'INSO Group markaziy GDP majmuasining ikkinchi navbati',
      en: 'Phase II of INSO Group Central GDP Logistics Complex',
      zh: 'INSO Group 塔什干中央 GDP 仓储综合体二期工程',
    },
    title: {
      ru: 'INSO Group завершил ввод второй очереди центрального GDP-комплекса в Ташкенте',
      uz: 'INSO Group Toshkentdagi markaziy GDP majmuasining ikkinchi navbatini ishga tushirdi',
      en: 'INSO Group Commissions Phase II of Central GDP Logistics Complex in Tashkent',
      zh: 'INSO Group 完成塔什干中央 GDP 医药仓储物流综合体二期工程扩建投产',
    },
    summary: {
      ru: 'В эксплуатацию введены дополнительные 3 500 м² кондиционируемых зон с автоматическим контролем холодовой цепи (+2…+8 °C) и партионным учётом WMS.',
      uz: 'Uzluksiz sovuqlik zanjiri (+2…+8 °C) va avtomatlashtirilgan WMS partiya nazoratiga ega qoʻshimcha 3 500 m² ombor maydoni foydalanishga topshirildi.',
      en: 'An additional 3,500 m² of climate-controlled warehouse capacity featuring continuous cold-chain monitoring (+2…+8 °C) and full WMS batch tracking is now operational.',
      zh: '新增3,500平方米温控仓储区正式投入运营，全面配备全自动冷链监控系统（+2…+8 °C）及现代化WMS批次数字化追溯系统。',
    },
    paragraphs: {
      ru: [
        'В рамках долгосрочной программы развития фармацевтической инфраструктуры Узбекистана холдинг INSO Group завершил строительство и комплексное тестирование второй очереди центрального складского комплекса в Ташкенте.',
        'Новый корпус оснащён немецкими энергоэффективными холодильными установками с тройным резервированием питания и сертифицированными термодатчиками, непрерывно транслирующими телеметрию в диспетчерский контур.',
        'Все технологические операции на комплексе на 100% интегрированы с национальной системой цифровой маркировки Asl Belgisi и международными регламентами Good Distribution Practice (GDP WHO), гарантируя надёжное хранение вакцин, биопрепаратов и термолабильных лекарств.',
      ],
      uz: [
        'Oʻzbekiston farmatsevtika infratuzilmasini rivojlantirish boʻyicha uzoq muddatli investitsiya dasturi doirasida INSO Group Toshkentdagi markaziy ombor majmuasining ikkinchi navbatini toʻliq foydalanishga topshirdi.',
        'Yangi bino uch bosqichli elektr zaxirasiga ega nemis sovitish uskunalari va harorat parametrlarini (+2…+8 °C hamda +15…+25 °C) uzluksiz uzatuvchi sertifikatlangan datchiklar bilan jihozlangan.',
        'Majmuadagi barcha texnologik jarayonlar «Asl Belgisi» milliy raqamli markirovkalash tizimi va Jahon sogʻliqni saqlash tashkilotining GDP standartlariga toʻliq moslashtirilgan.',
      ],
      en: [
        'As part of its multi-year logistics infrastructure program, INSO Group has commissioned Phase II of its central pharmaceutical warehouse complex in Tashkent.',
        'The newly built facility features high-efficiency German refrigeration systems with triple-redundant power backup and calibrated thermal sensors transmitting real-time telemetry to dispatchers.',
        'All receiving, storing, and shipping operations are fully integrated with the national Asl Belgisi serialization database and WHO Good Distribution Practice requirements, ensuring safe handling of vaccines and biologicals.',
      ],
      zh: [
        '作为乌兹别克斯坦国家级医药供应链长期投资基础设施规划的重要组成部分，INSO Group已圆满完成塔什干中央现代化物流综合体二期的施工建设与全面系统联调。',
        '新扩建的库区全面引进德国高效节能制冷机组，配备三回路不间断备用供电系统以及经过高精度校验的无线温湿度传感器，所有环境参数7×24小时实时传输至中央调度大厅。',
        '园区内所有药品收发与养护操作流程均100%无缝对接乌兹别克斯坦Asl Belgisi国家数字追溯系统，严格执行世界卫生组织《药品优良分销规范》（WHO GDP），为疫苗、生物制剂及温敏药品的安全储存提供坚实保障。',
      ],
    },
    tags: [NEWS_TAGS.gdp, NEWS_TAGS.logistics, NEWS_TAGS.infrastructure, NEWS_TAGS.tashkent],
    highlights: [
      {
        label: { ru: 'Площадь новой очереди', uz: 'Yangi navbat maydoni', en: 'New Capacity', zh: '新增库容' },
        value: { ru: '3 500 м² класса «А»', uz: '3 500 m² «A» toifasi', en: '3,500 m² Class A', zh: '3,500 m² A级库区' },
      },
      {
        label: { ru: 'Температурный режим', uz: 'Harorat rejimi', en: 'Cold Chain', zh: '冷链温控' },
        value: { ru: '+2…+8 °C и +15…+25 °C', uz: '+2…+8 °C va +15…+25 °C', en: '+2…+8 °C & +15…+25 °C', zh: '+2…+8 °C / +15…+25 °C' },
      },
      {
        label: { ru: 'Интеграция', uz: 'Integratsiya', en: 'Compliance', zh: '合规体系' },
        value: { ru: 'WHO GDP & Asl Belgisi', uz: 'WHO GDP va Asl Belgisi', en: 'WHO GDP & Asl Belgisi', zh: 'WHO GDP & Asl Belgisi' },
      },
    ],
  },
  {
    id: 'european-partnerships',
    category: {
      ru: 'Международные соглашения',
      uz: 'Xalqaro shartnomalar',
      en: 'Global Partnerships',
      zh: '国际合作与协议',
    },
    date: {
      ru: '4 ноября 2026',
      uz: '4-noyabr, 2026',
      en: 'November 4, 2026',
      zh: '2026年11月4日',
    },
    readTime: {
      ru: '2 мин чтения',
      uz: '2 daqiqa o‘qish',
      en: '2 min read',
      zh: '阅读需2分钟',
    },
    image: '/assets/pharma/sklad-1.png',
    imageAlt: {
      ru: 'Логистический и дистрибьюторский контур INSO Group для европейских производителей',
      uz: 'Yevropa ishlab chiqaruvchilari uchun INSO Group logistika va distribyutsiya tizimi',
      en: 'INSO Group distribution contour for European pharmaceutical partners',
      zh: '面向欧洲制药合作伙伴的 INSO Group 医药分销枢纽',
    },
    title: {
      ru: 'Подписаны прямые дистрибьюторские контракты с 12 европейскими производителями',
      uz: 'Yevropaning 12 ta ishlab chiqaruvchisi bilan toʻgʻridan-toʻgʻri shartnomalar imzolandi',
      en: 'Direct Distribution Agreements Signed with 12 European Pharma Manufacturers',
      zh: '与12家欧洲知名制药厂商正式签署独家直接分销战略合作协议',
    },
    summary: {
      ru: 'Холдинг расширяет терапевтический портфель в направлениях кардиологии, онкологии и неврологии с поставками в 14 регионов страны.',
      uz: 'Xolding kardiologiya, onkologiya va nevrologiya yoʻnalishlaridagi dori portfelini kengaytirib, 14 ta hududga taʼminotni boshlaydi.',
      en: 'The holding expands its therapeutic portfolio across cardiology, oncology, and neurology, establishing supply lines across all 14 regions of Uzbekistan.',
      zh: '集团进一步扩充心血管、肿瘤及神经内科领域优质药品管线，覆盖乌兹别克斯坦全境14个大区的终端供应。',
    },
    paragraphs: {
      ru: [
        'INSO Group заключил серию долгосрочных эксклюзивных соглашений о представлении интересов и дистрибуции лекарственных средств ведущих производителей из Германии, Италии и Швейцарии.',
        'Контракты охватывают регистрационное сопровождение, продвижение этических препаратов, работу с медицинским сообществом и гарантированные регулярные поставки в клинические центры и аптечные сети.',
        'Первые партии сертифицированных европейских препаратов поступят в дистрибьюторскую сеть холдинга в первом квартале 2027 года.',
      ],
      uz: [
        'INSO Group Germaniya, Italiya va Shveysariyaning yetakchi farmatsevtika korxonalari bilan uzoq muddatli eksklyuziv hamkorlik shartnomalarini imzoladi.',
        'Bitimlar davlat roʻyxatidan oʻtkazish, tibbiy targʻibot, soha mutaxassislari bilan hamkorlik hamda klinika va dorixonalarga uzluksiz yetkazib berishni oʻz ichiga oladi.',
        'Sertifikatlangan dori vositalarining dastlabki partiyalari 2027-yilning birinchi choragida Oʻzbekiston bozoriga yetkaziladi.',
      ],
      en: [
        'INSO Group has concluded multi-year exclusive distribution agreements with respected pharmaceutical manufacturers from Germany, Italy, and Switzerland.',
        'The scope covers regulatory filings, ethical medical marketing, scientific engagement, and verified logistics into hospitals and community pharmacies.',
        'Initial commercial shipments of certified European medicines are scheduled for release across Uzbekistan in Q1 2027.',
      ],
      zh: [
        'INSO Group与来自德国、意大利及瑞士的众多领先制药企业达成多项长期排他性独家代理与分销合作协议。',
        '合作范围覆盖药品在乌兹别克斯坦的国家注册法规支持、伦理化学术推广、专业医师科研协作，以及向全国重点三甲临床医学中心和连锁药房的定期直供。',
        '首批获得乌兹别克斯坦官方认证的欧洲原研药及高质量品牌药将于2027年第一季度全面进入集团分销管网。',
      ],
    },
    tags: [NEWS_TAGS.partnership, NEWS_TAGS.europe, NEWS_TAGS.logistics],
    highlights: [
      {
        label: { ru: 'География партнёров', uz: 'Hamkor davlatlar', en: 'Partner Regions', zh: '合作国家' },
        value: { ru: 'Германия, Италия, Швейцария', uz: 'Germaniya, Italiya, Shveysariya', en: 'Germany, Italy, Switzerland', zh: '德国、意大利、瑞士' },
      },
      {
        label: { ru: 'Охват поставок', uz: 'Yetkazib berish', en: 'Coverage', zh: '覆盖范围' },
        value: { ru: '14 регионов Узбекистана', uz: 'O‘zbekistonning 14 hududi', en: '14 regions of Uzbekistan', zh: '乌兹别克斯坦全境14区' },
      },
      {
        label: { ru: 'Старт отгрузок', uz: 'Boshlanish muddati', en: 'Rollout', zh: '供货计划' },
        value: { ru: 'I квартал 2027 года', uz: '2027-yil I chorak', en: 'Q1 2027', zh: '2027年第一季度' },
      },
    ],
  },
  {
    id: 'who-gdp-recertification',
    category: {
      ru: 'Стандарты качества',
      uz: 'Sifat standartlari',
      en: 'Quality Standards',
      zh: '质量标准与认证',
    },
    date: {
      ru: '22 октября 2026',
      uz: '22-oktyabr, 2026',
      en: 'October 22, 2026',
      zh: '2026年10月22日',
    },
    readTime: {
      ru: '4 мин чтения',
      uz: '4 daqiqa o‘qish',
      en: '4 min read',
      zh: '阅读需4分钟',
    },
    image: '/assets/photos/gdp-pallet-amgv.jpg',
    imageAlt: {
      ru: 'Фармацевтические паллеты с температурным контролем GDP',
      uz: 'GDP harorat nazoratiga ega farmatsevtika partiyalari',
      en: 'Pharmaceutical pallets with GDP validated thermal logging',
      zh: '具备GDP全程温控验证的医药托盘仓储',
    },
    title: {
      ru: 'Холдинг успешно прошёл ежегодный аудит соответствия стандартам GDP WHO',
      uz: 'Xolding JSSTning GDP sifat standartlariga muvofiqlik boʻyicha yillik auditidan muvaffaqiyatli oʻtdi',
      en: 'INSO Group Successfully Passes Annual WHO GDP Re-certification Audit',
      zh: '集团顺利通过世界卫生组织WHO GDP标准年度复审认证',
    },
    summary: {
      ru: 'Независимая инспекция подтвердила нулевой уровень отклонений в процедурах хранения вакцин, термовалидации и электронного трекинга партий.',
      uz: 'Mustaqil nazorat vaksinalarni saqlash, harorat validatsiyasi va partiyalarni elektron kuzatish boʻyicha nol tafovutni tasdiqladi.',
      en: 'Independent inspection verified zero critical deviations across cold-chain validation, biopharmaceutical storage, and electronic batch tracing.',
      zh: '第三方专业权威审计机构确认集团在生物制剂仓储、冷链全程温湿度验证及电子批次追溯流程中实现“零缺陷”记录。',
    },
    paragraphs: {
      ru: [
        'Фармацевтическая логистическая инфраструктура INSO Group успешно подтвердила соответствие требованиям надлежащей дистрибьюторской практики (Good Distribution Practice WHO).',
        'В ходе всестороннего аудита инспекторы провели детальную проверку температурных карт складских помещений, процедур калибровки датчиков и регламентов экстренного реагирования при сбоях внешней энергосети.',
        'Подтверждённый статус гарантирует партнерам абсолютную сохранность терапевтической эффективности препаратов на всём пути от завода-производителя до конечного пациента.',
      ],
      uz: [
        'INSO Group farmatsevtika logistika tizimi Jahon sogʻliqni saqlash tashkilotining Good Distribution Practice (GDP) qoidalariga toʻliq muvofiqligini yana bir bor isbotladi.',
        'Keng qamrovli audit davomida omborxonalar harorat xaritalari, datchiklarni kalibrlash tartibi va favqulodda vaziyatlarda zaxira quvvat tizimlarining ishlashi sinchiklab tekshirildi.',
        'Tasdiqlangan sertifikat barcha ishlab chiqaruvchilarga dori vositalarining zavoddan to bemorgacha boʻlgan yoʻlida sifat va samaradorlik toʻliq saqlanishini kafolatlaydi.',
      ],
      en: [
        'INSO Group’s pharmaceutical distribution network has re-confirmed full compliance with World Health Organization Good Distribution Practice (GDP) standards.',
        'During the comprehensive inspection, evaluators verified thermal mapping consistency, sensor calibration logs, and emergency protocol response times.',
        'This reaffirmation provides global manufacturing partners with absolute assurance regarding drug efficacy and patient safety across the supply chain.',
      ],
      zh: [
        'INSO Group现代化医药供应链基础设施再次成功通过世界卫生组织《药品优良分销规范》（WHO Good Distribution Practice）严格年度审核认证。',
        '在为期数周的系统性审计中，国际独立检验专家对集团各大冷库的立体温度场动态分布、传感器检定周期及外电突发故障下的应急响应切换进行了深度核查。',
        '持续保持的国际认证等级，为全球制药合作伙伴提供了最高标准的药品品质与疗效保障，确保药品从出厂直到最终患者手中的全程高品质。',
      ],
    },
    tags: [NEWS_TAGS.gdp, NEWS_TAGS.quality, NEWS_TAGS.logistics, NEWS_TAGS.infrastructure],
    highlights: [
      {
        label: { ru: 'Стандарт аудита', uz: 'Audit standarti', en: 'Audit Standard', zh: '认证标准' },
        value: { ru: 'Good Distribution Practice WHO', uz: 'Good Distribution Practice WHO', en: 'WHO Good Distribution Practice', zh: 'WHO GDP 国际规范' },
      },
      {
        label: { ru: 'Отклонения', uz: 'Tafovutlar', en: 'Deviations', zh: '审计结果' },
        value: { ru: '0 критических замечаний', uz: '0 ta jiddiy kamchilik', en: 'Zero critical deviations', zh: '零关键缺陷通过' },
      },
    ],
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return INSO_NEWS.find((item) => item.id === slug);
}

/**
 * Returns up to `limit` related news articles prioritized by shared tags.
 */
export function getRelatedNews(current: NewsItem, limit = 3): NewsItem[] {
  const currentTagKeys = new Set(current.tags.map((tag) => tag.key));
  return INSO_NEWS.filter((item) => item.id !== current.id)
    .map((item) => {
      const sharedCount = item.tags.reduce(
        (acc, tag) => acc + (currentTagKeys.has(tag.key) ? 1 : 0),
        0
      );
      return { item, sharedCount };
    })
    .sort((a, b) => b.sharedCount - a.sharedCount)
    .slice(0, limit)
    .map((entry) => entry.item);
}
