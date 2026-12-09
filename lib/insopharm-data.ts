export type Language = 'ru' | 'uz' | 'en' | 'zh';

export type SubbrandId = 'inom' | 'hb' | 'lps' | 'greenwell' | 'nl' | 'service';

export interface SubbrandItem {
  id: SubbrandId;
  name: string;
  shortCode: string;
  badge: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  skuCountLabel: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  directionType: 'distribution' | 'promotion' | 'services';
  description: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  therapeuticAreas: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  flagshipProducts: {
    ru: string[];
    uz: string[];
    en: string[];
    zh?: string[];
  };
  accentColor: 'indigo' | 'teal' | 'sky' | 'emerald' | 'cobalt' | 'amber';
}

export interface CoreValueItem {
  id: string;
  number: string;
  isFoundation?: boolean;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  keywords: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  description: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  weDo: {
    ru: string[];
    uz: string[];
    en: string[];
    zh?: string[];
  };
  weDont: {
    ru: string[];
    uz: string[];
    en: string[];
    zh?: string[];
  };
}

export type OrganFocusId =
  | 'heart'
  | 'stomach'
  | 'brain'
  | 'antibiotic'
  | 'vessels'
  | 'metabolism'
  | 'blood'
  | 'muscles'
  | 'kidney';

export interface ProductItem {
  id: string;
  subbrandId?: SubbrandId;
  subbrandLabel?: string;
  image?: string;
  organTag?: {
    id: OrganFocusId;
    label: Record<Language, string>;
  };
  manufacturer?: Record<Language, string>;
  basePrice?: string;
  markupPercent?: string;
  priceNet?: string;
  priceWithVat?: string;
  expiryDate?: string;
  packQty?: number;
  comingSoon?: boolean;
  name: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  inn: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  categoryId: 'cardiology' | 'neurology' | 'gastro' | 'antibiotics' | 'infusion' | 'vitamins';
  categoryLabel: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  dispenseType: 'Rx' | 'OTC';
  dosageForm: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  dosageStrength: string;
  packSize: string;
  country: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  standard: 'EU GMP' | 'WHO GMP' | 'ISO 13485';
  regNumber: string;
  storageTemp: string;
  indications: {
    ru: string;
    uz: string;
    en: string;
    zh?: string;
  };
  packageColor: 'cobalt' | 'teal' | 'emerald' | 'indigo' | 'rose' | 'amber';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: {
    ru: string;
    uz: string;
    en: string;
  };
  description: {
    ru: string;
    uz: string;
    en: string;
  };
  deliverables: {
    ru: string[];
    uz: string[];
    en: string[];
  };
  metric: {
    ru: string;
    uz: string;
    en: string;
  };
}

export interface ResearchItem {
  id: string;
  type: 'research' | 'clinical' | 'education';
  title: {
    ru: string;
    uz: string;
    en: string;
  };
  subtitle: {
    ru: string;
    uz: string;
    en: string;
  };
  articlesCount: number;
  latestTopic: {
    ru: string;
    uz: string;
    en: string;
  };
  date: string;
  summary: {
    ru: string;
    uz: string;
    en: string;
  };
}

export const SUBBRANDS: SubbrandItem[] = [
  {
    id: 'inom',
    name: 'INSO Inom',
    shortCode: 'INOM',
    badge: {
      ru: '21 позиция · Rx / OTC и БАД',
      uz: '21 pozitsiya · Rx / OTC va BFQ',
      en: '21 SKUs · Hospital, Retail & Supplements',
    },
    skuCountLabel: {
      ru: '21 позиция',
      uz: '21 pozitsiya',
      en: '21 products',
    },
    directionType: 'promotion',
    description: {
      ru: 'Препараты для стационаров и аптек — антибиотики, гепатопротекторы, гемостатики и обезболивающие — и линейка БАДов для женского здоровья, урологии и пищеварения.',
      uz: 'Shifoxonalar va dorixonalar uchun preparatlar — antibiotiklar, gepatoprotektorlar, gemostatiklar va ogʻriq qoldiruvchi vositalar — hamda ayollar salomatligi, urologiya va hazm qilish uchun biofaol qoʻshimchalar.',
      en: 'Medicines for hospitals and pharmacies — antibiotics, hepatoprotectors, haemostatics and analgesics — plus a line of supplements for women’s health, urology and digestion.',
    },
    therapeuticAreas: {
      ru: 'Антибиотики, гепатология, гемостаз, обезболивание; БАД — женское здоровье, урология, пищеварение',
      uz: 'Antibiotiklar, gepatologiya, gemostaz, ogʻriq qoldirish; BFQ — ayollar salomatligi, urologiya, hazm qilish',
      en: 'Antibiotics, hepatology, haemostasis, analgesia; Supplements — women’s health, urology, digestion',
    },
    flagshipProducts: {
      ru: ['Прометей', 'Dopoksel', 'Траксаден', 'Инокейр', 'Метифол'],
      uz: ['Prometey', 'Dopoksel', 'Traksaden', 'Inokeyr', 'Metifol'],
      en: ['Prometey', 'Dopoksel', 'Traksaden', 'Inocare', 'Metifol'],
    },
    accentColor: 'indigo',
  },
  {
    id: 'hb',
    name: 'INSO Health Care Business',
    shortCode: 'HB',
    badge: {
      ru: '19 препаратов · Стационары',
      uz: '19 preparat · Shifoxonalar',
      en: '19 SKUs · Hospital Care',
    },
    skuCountLabel: {
      ru: '19 препаратов',
      uz: '19 preparat',
      en: '19 medicines',
    },
    directionType: 'promotion',
    description: {
      ru: 'Кардионеврология и парентеральное питание: аминокислоты, инфузии, антибиотики и анестезия для стационаров.',
      uz: 'Kardionevrologiya va parenteral oziqlantirish: shifoxonalar uchun aminokislotalar, infuziyalar, antibiotiklar va anesteziya vositalari.',
      en: 'Cardio-neurology and parenteral nutrition: amino acids, infusions, antibiotics and anaesthesia for hospitals.',
    },
    therapeuticAreas: {
      ru: 'Кардионеврология, парентеральное питание, антибиотики, анестезиология',
      uz: 'Kardionevrologiya, parenteral oziqlantirish, antibiotiklar, anesteziologiya',
      en: 'Cardio-neurology, parenteral nutrition, antibiotics, anaesthesiology',
    },
    flagshipProducts: {
      ru: ['Крефос', 'Ламонил', 'Нирфол', 'Нирмин 10 Плюс', 'Перобакт'],
      uz: ['Krefos', 'Lamonil', 'Nirfol', 'Nirmin 10 Plyus', 'Perobakt'],
      en: ['Krefos', 'Lamonil', 'Nirfol', 'Nirmin 10 Plus', 'Perobact'],
    },
    accentColor: 'teal',
  },
  {
    id: 'lps',
    name: 'Life Pharm Systems',
    shortCode: 'LPS',
    badge: {
      ru: '10 препаратов · +1 скоро · Госпитальный сегмент',
      uz: '10 preparat · +1 tez kunda · Gospital segment',
      en: '10 SKUs · +1 Coming Soon · Hospital Care',
      zh: '10款住院核心品种 · +1即将上市',
    },
    skuCountLabel: {
      ru: '10 + 1 скоро',
      uz: '10 + 1 tez kunda',
      en: '10 + 1 soon',
      zh: '10 + 1即将',
    },
    directionType: 'promotion',
    description: {
      ru: 'Госпитальные препараты для кардиологии, неврологии, гастроэнтерологии, сосудистой терапии, антибиотико- и инфузионной терапии.',
      uz: 'Kardiologiya, nevrologiya, gastroenterologiya, qon-tomir, antibakterial va infuzion terapiya uchun shifoxona preparatlari.',
      en: 'Hospital formulations for cardiology, neurology, gastroenterology, vascular, antibacterial, and infusion therapy.',
      zh: '面向心血管、神经科、消化科、血管、抗菌及静脉输液临床的医院核心制剂。',
    },
    therapeuticAreas: {
      ru: 'Сердце, ЖКТ, мозг/ЦНС, сосуды, кровь, мышцы, антибиотики',
      uz: 'Yurak, oshqozon, bosh miya, qon-tomir, qon, muskullar, antibiotiklar',
      en: 'Heart, GI, brain/CNS, vessels, blood, muscles, antibacterials',
      zh: '心脏、消化、脑神经、血管、造血、肌肉及抗感染',
    },
    flagshipProducts: {
      ru: ['Креатон-Био', 'Контрисел', 'Зинцинат', 'Цефтрибактам', 'Ларгивит', 'Сидера'],
      uz: ['Kreaton-Bio', 'Kontrisel', 'Zinsinat', 'Seftribaktam', 'Largivit', 'Sidera'],
      en: ['Kreaton-Bio', 'Kontrisel', 'Zinsinat', 'Ceftribactam', 'Largivit', 'Sidera'],
      zh: ['Kreaton-Bio', 'Kontrisel', 'Zinsinat', 'Ceftribactam', 'Largivit', 'Sidera'],
    },
    accentColor: 'sky',
  },
  {
    id: 'greenwell',
    name: 'Greenwell',
    shortCode: 'GREENWELL',
    badge: {
      ru: '13 БАДов · Vitaprotein® США',
      uz: '13 BFQ · Vitaprotein® AQSh',
      en: '13 Supplements · US Vitaprotein®',
    },
    skuCountLabel: {
      ru: '13 БАДов',
      uz: '13 ta BFQ',
      en: '13 supplements',
    },
    directionType: 'distribution',
    description: {
      ru: 'Дистрибуция американского бренда Greenwell: 13 биоактивных добавок нового поколения с технологией целевой доставки Vitaprotein® для поддержки энергии, иммунитета, сердца, суставов, сна и красоты.',
      uz: 'Amerika brendi Greenwell distribyutsiyasi: energiya, immunitet, yurak, boʻgʻimlar, uyqu va goʻzallikni qoʻllab-quvvatlash uchun Vitaprotein® maqsadli yetkazish texnologiyasiga ega 13 ta yangi avlod biofaol qoʻshimchasi.',
      en: 'Distribution of the US brand Greenwell: 13 new-generation supplements with Vitaprotein® targeted-delivery technology to support energy, immunity, heart, joints, sleep and beauty.',
    },
    therapeuticAreas: {
      ru: 'Энергия, иммунитет, сердце и сосуды, суставы, сон и антистресс, кожа и волосы',
      uz: 'Energiya, immunitet, yurak va qon tomirlar, boʻgʻimlar, uyqu va antistress, teri va sochlar',
      en: 'Energy, immunity, heart & vessels, joints, sleep & anti-stress, skin & hair',
    },
    flagshipProducts: {
      ru: [
        'Coenzyme Q10',
        'Omega 3',
        'Magnesium + B',
        'Vitamin D3',
        'Relax & Sleep VP',
      ],
      uz: [
        'Coenzyme Q10',
        'Omega 3',
        'Magnesium + B',
        'Vitamin D3',
        'Relax & Sleep VP',
      ],
      en: [
        'Coenzyme Q10',
        'Omega 3',
        'Magnesium + B',
        'Vitamin D3',
        'Relax & Sleep VP',
      ],
    },
    accentColor: 'emerald',
  },
  {
    id: 'nl',
    name: 'Neues Leben',
    shortCode: 'NL',
    badge: {
      ru: '12 препаратов · Склад 10 000 м² GDP',
      uz: '12 preparat · 10 000 m² GDP ombor',
      en: '12 SKUs · 10,000 m² GDP Hub',
    },
    skuCountLabel: {
      ru: '12 препаратов',
      uz: '12 preparat',
      en: '12 medicines',
    },
    directionType: 'distribution',
    description: {
      ru: 'Дистрибуция по прямым контрактам с зарубежными производителями: склад 10 000 м² по стандартам GDP, рефрижераторный автопарк, 13 региональных офисов и регистрация препаратов под ключ.',
      uz: 'Xorijiy ishlab chiqaruvchilar bilan toʻgʻridan-toʻgʻri shartnomalar asosida distribyutsiya: GDP standartlariga mos 10 000 m² ombor, refrijerator avtoparki, 13 ta hududiy ofis va preparatlarni roʻyxatdan oʻtkazish xizmati.',
      en: 'Distribution under direct contracts with foreign manufacturers: a 10,000 m² GDP-compliant warehouse, a refrigerated fleet, 13 regional offices and turnkey product registration.',
    },
    therapeuticAreas: {
      ru: 'Кардиология, неврология и вестибулярные расстройства, антибиотики, обезболивание, офтальмология; БАД — сон и стресс',
      uz: 'Kardiologiya, nevrologiya va vestibulyar buzilishlar, antibiotiklar, ogʻriq qoldirish, oftalmologiya; BFQ — uyqu va stress',
      en: 'Cardiology, neurology & vestibular care, antibiotics, analgesia, ophthalmology; Supplements — sleep & stress',
    },
    flagshipProducts: {
      ru: ['Вазолизин', 'Дифоскор', 'Бетокар', 'Квадрамокс', 'КМА-SEEM'],
      uz: ['Vazolizin', 'Difoskor', 'Betokar', 'Kvadramoks', 'KMA-SEEM'],
      en: ['Vazolizin', 'Difoscor', 'Betocar', 'Quadramox', 'KMA-SEEM'],
    },
    accentColor: 'cobalt',
  },
  {
    id: 'service',
    name: 'INSO Service',
    shortCode: 'SERVICE',
    badge: {
      ru: 'Сервис и консалтинг под ключ',
      uz: 'Servis va konsalting',
      en: 'Turnkey Services & Consulting',
    },
    skuCountLabel: {
      ru: 'Сервис · Консалтинг',
      uz: 'Servis · Konsalting',
      en: 'Services · Consulting',
    },
    directionType: 'services',
    description: {
      ru: 'Сервис и консалтинг: находит молекулы, сам оформляет все документы и регистрацию и передаёт партнёрам готовый продукт.',
      uz: 'Servis va konsalting: molekulalarni topadi, barcha hujjatlar va roʻyxatdan oʻtkazishni oʻzi rasmiylashtiradi hamda hamkorlarga tayyor mahsulotni taqdim etadi.',
      en: 'Services and consulting: sources molecules, handles all paperwork and registration itself and delivers a ready product to partners.',
    },
    therapeuticAreas: {
      ru: 'Поиск молекул, регистрация ЛС / ИМН / БАД, сопровождение выхода на рынок ЦА',
      uz: 'Molekulalarni izlash, roʻyxatdan oʻtkazish, bozorga chiqishni toʻliq kuzatib borish',
      en: 'Molecule scouting, CTD registration, turnkey market entry in Central Asia',
    },
    flagshipProducts: {
      ru: ['Поиск молекул', 'CTD-Регистрация', 'Вывод на рынок под ключ'],
      uz: ['Molekulalarni izlash', 'CTD roʻyxatdan oʻtkazish', 'Bozorga olib chiqish'],
      en: ['Molecule Scouting', 'CTD Registration', 'Turnkey Market Entry'],
    },
    accentColor: 'amber',
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'people',
    number: '01',
    title: {
      ru: 'Ценим людей',
      uz: 'Insonlarni qadrlaymiz',
      en: 'We value people',
      zh: '以人为本',
    },
    summary: {
      ru: 'Прислушиваемся к коллегам, доверяем им и даём возможность расти и влиять на решения.',
      uz: 'Hamkasblarimizga quloq solamiz, ishonamiz hamda rivojlanish va qarorlarga taʼsir koʻrsatish imkonini beramiz.',
      en: 'We listen to colleagues, trust them, and empower them to grow and shape decisions.',
      zh: '倾听同事心声，给予充分信任，并为团队提供成长与参与决策的空间。',
    },
    keywords: {
      ru: 'УВАЖЕНИЕ · ДОВЕРИЕ · РОСТ',
      uz: 'HURMAT · ISHONCH · OʻSISH',
      en: 'RESPECT · TRUST · GROWTH',
      zh: '尊重 · 信任 · 成长',
    },
    description: {
      ru: 'Прислушиваемся к коллегам, доверяем им и даём возможность расти и влиять на решения.',
      uz: 'Hamkasblarimizga quloq solamiz, ularga ishonamiz hamda oʻsish va qarorlarga taʼsir koʻrsatish imkoniyatini beramiz.',
      en: 'We listen to our colleagues, trust them, and give them room to grow and influence decisions.',
      zh: '真诚倾听同事意见，充分信任团队伙伴，并赋予每个人成长和参与关键决策的机会。',
    },
    weDo: {
      ru: [
        'Открыто обсуждаем идеи и прислушиваемся к аргументам каждого специалиста',
        'Доверяем коллегам самостоятельность и поддерживаем профессиональное развитие',
        'Даём возможность напрямую влиять на решения и улучшать процессы компании',
      ],
      uz: [
        'Gʻoyalarni ochiq muhokama qilamiz va har bir mutaxassisning fikriga quloq solamiz',
        'Hamkasblarga mustaqillik berib, kasbiy rivojlanishni qoʻllab-quvvatlaymiz',
        'Qarorlar qabul qilish va jarayonlarni yaxshilashga bevosita taʼsir oʻtkazish imkonini yaratamiz',
      ],
      en: [
        'Discuss ideas openly and genuinely listen to every specialist’s perspective',
        'Trust colleagues with ownership and actively invest in their professional growth',
        'Empower team members to shape company decisions and improve everyday workflows',
      ],
      zh: [
        '坦诚交流创意，认真倾听每一位专业人员的意见与建议',
        '给予团队成员充分自主权，并持续支持其职业能力进阶',
        '鼓励员工直接参与业务决策与流程优化，共同塑造公司发展',
      ],
    },
    weDont: {
      ru: [
        'Не игнорируем обратную связь и инициативы команды',
        'Не относимся к сотрудникам как к заменимому ресурсу',
      ],
      uz: [
        'Jamoa fikr-mulohazasi va tashabbuslarini eʼtiborsiz qoldirmaymiz',
        'Xodimlarga almashtiriladigan resurs sifatida qaramaymiz',
      ],
      en: [
        'Never ignore team feedback or constructive initiatives',
        'Never treat colleagues as replaceable resources',
      ],
    },
  },
  {
    id: 'course',
    number: '02',
    title: {
      ru: 'Держим курс',
      uz: 'Yoʻnalishni aniq tutamiz',
      en: 'We stay on course',
      zh: '锚定航向',
    },
    summary: {
      ru: 'Опираемся на многолетний опыт и выбираем решения, которые приближают нас к долгосрочным целям.',
      uz: 'Koʻp yillik tajribaga tayanamiz va bizni uzoq muddatli maqsadlarga yaqinlashtiradigan qarorlarni tanlaymiz.',
      en: 'We build on years of experience and choose decisions that move us closer to long-term goals.',
      zh: '依托多年深耕经验，坚定选择推动集团迈向长期战略目标的稳健决策。',
    },
    keywords: {
      ru: 'СТРАТЕГИЯ · ОПЫТ · ГОРИЗОНТ 2029',
      uz: 'STRATEGIYA · TAJRIBA · 2029 UFUQI',
      en: 'STRATEGY · EXPERIENCE · HORIZON 2029',
      zh: '战略定力 · 深耕经验 · 远景目标',
    },
    description: {
      ru: 'Опираемся на многолетний опыт и выбираем решения, которые приближают нас к долгосрочным целям.',
      uz: 'Koʻp yillik tajribamizga tayanib, uzoq muddatli maqsadlarimizga yaqinlashtiradigan qarorlarni tanlaymiz.',
      en: 'We draw on years of market experience and choose decisions that advance our long-term goals.',
      zh: '立足多年行业积淀，审慎做出真正服务于企业长期目标与可持续发展的战略抉择。',
    },
    weDo: {
      ru: [
        'Соотносим ежедневные решения со стратегией развития холдинга до 2029 года',
        'Опираемся на накопленный с 2017 года опыт при выходе в новые направления',
        'Выбираем устойчивые партнёрства и решения на годы вперёд, а не ради сиюминутной выгоды',
      ],
      uz: [
        'Kundalik qarorlarni xoldingning 2029-yilgacha boʻlgan rivojlanish strategiyasi bilan muvofiqlashtiramiz',
        'Yangi yoʻnalishlarga chiqishda 2017-yildan beri toʻplangan tajribaga tayanamiz',
        'Bir lahzalik foyda emas, yillar davomida ishlaydigan barqaror hamkorlikni tanlaymiz',
      ],
      en: [
        'Align day-to-day choices with INSO Group’s 2029 strategic roadmap',
        'Draw on institutional experience built since 2017 when scaling into new verticals',
        'Prioritize enduring partnerships and multi-year value over short-term wins',
      ],
      zh: [
        '将日常业务决策与集团2029年长期战略规划保持高度协同',
        '在拓展新业务领域时充分运用自2017年以来积累的深厚行业经验',
        '着眼长远价值与稳固合作，而不为短期利益偏离战略方向',
      ],
    },
    weDont: {
      ru: [
        'Не распыляем ресурсы на случайные проекты вне стратегии',
        'Не жертвуем долгосрочной репутацией ради краткосрочной выгоды',
      ],
      uz: [
        'Strategiyadan tashqari tasodifiy loyihalarga resurs sochmaymiz',
        'Qisqa muddatli manfaat uchun uzoq muddatli obroʻni xavf ostiga qoʻymaymiz',
      ],
      en: [
        'Never scatter focus on ad-hoc initiatives outside our long-term strategy',
        'Never trade long-term reputation for short-term gain',
      ],
    },
  },
  {
    id: 'trust',
    number: '03',
    isFoundation: true,
    title: {
      ru: 'Оправдываем доверие',
      uz: 'Ishonchni oqlaymiz',
      en: 'We earn and keep trust',
      zh: '不负信任',
    },
    summary: {
      ru: 'Держим слово перед коллегами, партнёрами и пациентами. Отвечаем за качество и безопасность препаратов.',
      uz: 'Hamkasblar, hamkorlar va bemorlar oldida soʻzimizda turamiz. Preparatlar sifati va xavfsizligi uchun javob beramiz.',
      en: 'We keep our word to colleagues, partners, and patients—and stand behind the quality and safety of every medicine.',
      zh: '信守对同事、合作伙伴及患者的承诺，全面担负起药品质量与用药安全责任。',
    },
    keywords: {
      ru: 'ЧЕСТНОСТЬ · КАЧЕСТВО · БЕЗОПАСНОСТЬ',
      uz: 'HALOLLIK · SIFAT · XAVFSIZLIK',
      en: 'INTEGRITY · QUALITY · SAFETY',
      zh: '诚信履约 · 质量 · 安全',
    },
    description: {
      ru: 'Держим слово перед коллегами, партнёрами и пациентами. Отвечаем за качество и безопасность препаратов.',
      uz: 'Hamkasblar, hamkorlar va bemorlar oldida soʻzimizda turamiz. Dori vositalarining sifati va xavfsizligi uchun masʼulmiz.',
      en: 'We keep our word to colleagues, partners, and patients, taking full accountability for medicine quality and safety.',
      zh: '对同事、合作伙伴与患者一诺千金，严守每一款药品的质量关与临床安全底线。',
    },
    weDo: {
      ru: [
        'Соблюдаем стандарты GDP, холодовой цепи и фармаконадзора на каждом этапе поставки',
        'Держим слово по срокам, обязательствам и клинической достоверности информации',
        'Немедленно сообщаем о любых рисках — качество и безопасность важнее прибыли',
      ],
      uz: [
        'Yetkazib berishning har bir bosqichida GDP, sovuq zanjir va farmakonazorat standartlariga amal qilamiz',
        'Muddatlar, majburiyatlar va klinik maʼlumotlarning ishonchliligi boʻyicha soʻzimizda turamiz',
        'Har qanday xatar haqida darhol xabar beramiz — sifat va xavfsizlik foydadan ustun',
      ],
      en: [
        'Enforce GDP, cold-chain, and pharmacovigilance compliance across every delivery stage',
        'Honor timelines, commitments, and strictly verified clinical product information',
        'Flag any quality risk immediately — patient safety always outweighs commercial speed',
      ],
      zh: [
        '在仓储与配送全链条严格执行GDP、冷链及药物警戒标准',
        '严格兑现交付时限与商业承诺，提供科学严谨的医学临床信息',
        '发现任何隐患立即主动上报，始终把患者安全与品质置于利润之上',
      ],
    },
    weDont: {
      ru: [
        'Не обещаем партнёрам того, что не сможем гарантированно выполнить',
        'Не обходим требования качества ради скорости или плана продаж',
      ],
      uz: [
        'Hamkorlarga kafolatli bajara olmaydigan narsani vaʼda qilmaymiz',
        'Tezlik yoki savdo rejasi deb sifat talablarini chetlab oʻtmaymiz',
      ],
      en: [
        'Never promise a partner what we cannot reliably fulfill',
        'Never bypass quality compliance for speed or sales quotas',
      ],
    },
  },
  {
    id: 'facts',
    number: '04',
    title: {
      ru: 'Опираемся на факты',
      uz: 'Dalillarga tayanamiz',
      en: 'We rely on facts',
      zh: '以事实为据',
    },
    summary: {
      ru: 'Принимаем решения на основе проверенных данных и профессионального опыта.',
      uz: 'Qarorlarni tekshirilgan maʼlumotlar va kasbiy tajriba asosida qabul qilamiz.',
      en: 'We make decisions grounded in verified data and professional expertise.',
      zh: '以经核查的数据与专业行业经验为基石做出科学决策。',
    },
    keywords: {
      ru: 'ДАННЫЕ · ЭКСПЕРТИЗА · АРГУМЕНТЫ',
      uz: 'DALILLAR · EKSPERTIZA · ASOS',
      en: 'VERIFIED DATA · EXPERTISE',
      zh: '实证数据 · 专业研判',
    },
    description: {
      ru: 'Принимаем решения на основе проверенных данных и профессионального опыта.',
      uz: 'Tekshirilgan maʼlumotlar va kasbiy tajribaga tayangan holda qaror qabul qilamiz.',
      en: 'We make decisions based on verified data and seasoned professional judgment.',
      zh: '坚持基于严谨核验的数据与资深专业经验开展研判和决策。',
    },
    weDo: {
      ru: [
        'Приходим на обсуждения с проверенной аналитикой, цифрами и фактами',
        'Оцениваем предложения по силе аргументов и экспертизы, а не по должности',
        'Своевременно корректируем решения, если новые данные меняют картину',
      ],
      uz: [
        'Muhokamalarga tekshirilgan tahlil, raqam va aniq dalillar bilan kelamiz',
        'Takliflarni lavozim bilan emas, dalil kuchi va kasbiy tajriba asosida baholaymiz',
        'Yangi maʼlumotlar manzarani oʻzgartirsa, qarorlarni oʻz vaqtida yangilaymiz',
      ],
      en: [
        'Enter every discussion with verified analytics, figures, and clinical evidence',
        'Judge proposals by the strength of evidence and expertise rather than title',
        'Update decisions promptly whenever new verified data changes the picture',
      ],
      zh: [
        '携经核验的分析报告、精确数据与临床证据参与各项研讨',
        '以论据和专业深度而非职级来评判方案优劣',
        '当最新实证数据表明需要调整时，及时果断优化决策',
      ],
    },
    weDont: {
      ru: [
        'Не продавливаем решения догадками или формальным статусом',
        'Не полагаемся на непроверенные данные в клинических и бизнес-вопросах',
      ],
      uz: [
        'Taxminlar yoki rasmiy maqom bilan qarorlarni oʻtkazmaymiz',
        'Klinik va biznes masalalarida tekshirilmagan maʼlumotlarga tayanmaymiz',
      ],
      en: [
        'Never push through decisions on guesswork or formal seniority',
        'Never rely on unverified figures in clinical or operational matters',
      ],
    },
  },
  {
    id: 'result',
    number: '05',
    title: {
      ru: 'Доводим до результата',
      uz: 'Natijagacha yetkazamiz',
      en: 'We deliver results',
      zh: '善始善终',
    },
    summary: {
      ru: 'Ставим ясную цель, доводим дело до конца и проверяем, что изменилось для людей.',
      uz: 'Aniq maqsad qoʻyamiz, ishni oxirigacha yetkazamiz va odamlar uchun nima oʻzgarganini tekshiramiz.',
      en: 'We set a clear goal, see every task through to completion, and measure the real impact for people.',
      zh: '明确清晰目标，一抓到底落实闭环，并持续检验为人们带来的实际改变。',
    },
    keywords: {
      ru: 'ЦЕЛЬ · ИСПОЛНЕНИЕ · ЭФФЕКТ ДЛЯ ЛЮДЕЙ',
      uz: 'MAQSAD · IJRO · REAL TAʼSIR',
      en: 'CLARITY · EXECUTION · REAL IMPACT',
      zh: '明确目标 · 闭环执行 · 实效反馈',
    },
    description: {
      ru: 'Ставим ясную цель, доводим дело до конца и проверяем, что изменилось для людей.',
      uz: 'Aniq maqsad belgilaymiz, boshlagan ishni oxiriga yetkazamiz va odamlar uchun qanday ijobiy oʻzgarish boʻlganini tekshiramiz.',
      en: 'We set clear objectives, follow through to completion, and verify the real difference made for people.',
      zh: '设定清晰目标、全力以赴推进到底，并核验项目究竟为团队、合作伙伴与患者带来了哪些切实改善。',
    },
    weDo: {
      ru: [
        'Ставим ясную измеримую цель и конкретный срок к каждой задаче',
        'Сопровождаем проекты до реального завершения, а не до формального отчёта',
        'Проверяем итоговый эффект для пациентов, врачей, партнёров и коллег',
      ],
      uz: [
        'Har bir vazifaga aniq oʻlchanadigan maqsad va muddat belgilaymiz',
        'Loyihalarni shunchaki hisobot uchun emas, amaliy yakunigacha kuzatib boramiz',
        'Bemorlar, shifokorlar, hamkorlar va jamoa uchun yakuniy natijani tekshiramiz',
      ],
      en: [
        'Define a clear, measurable goal and realistic timeline for every task',
        'See initiatives through to real-world execution rather than paperwork sign-off',
        'Verify the tangible impact achieved for patients, clinicians, partners, and staff',
      ],
      zh: [
        '为每项任务设定清晰可衡量的目标与明确时间节点',
        '确保项目推进至真正落地见效，而非止步于书面汇报',
        '复盘并检验成果对患者、医生、合作伙伴及员工带来的真实变化',
      ],
    },
    weDont: {
      ru: [
        'Не бросаем начатое на полпути и не ограничиваемся планами на бумаге',
        'Не считаем задачу закрытой, пока не проверили практический результат',
      ],
      uz: [
        'Boshlagan ishni yarim yoʻlda tashlamaymiz va qogʻozdagi reja bilan cheklanmaymiz',
        'Amaliy natija tekshirilmaguncha vazifani yopilgan deb hisoblamaymiz',
      ],
      en: [
        'Never leave initiatives half-finished or confuse plans with outcomes',
        'Never mark a task complete without checking its real-world impact',
      ],
    },
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prometey-inom',
    subbrandId: 'inom',
    subbrandLabel: 'INSO Inom',
    name: {
      ru: 'Прометей',
      uz: 'Prometey',
      en: 'Prometey',
    },
    inn: {
      ru: 'Адеметионин (гепатопротектор)',
      uz: 'Ademetionin (gepatoprotektor)',
      en: 'Ademetionine (Hepatoprotector)',
    },
    categoryId: 'gastro',
    categoryLabel: {
      ru: 'Гастроэнтерология',
      uz: 'Gastroenterologiya',
      en: 'Gastroenterology',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Лиофилизат для раствора для в/в и в/м введения',
      uz: 'Vena va mushak ichiga yuborish uchun liofilizat',
      en: 'Lyophilisate for IV/IM injection solution',
    },
    dosageStrength: '400 мг / 5 мл',
    packSize: '№5 флаконов + растворитель',
    country: {
      ru: 'Индия / Италия',
      uz: 'Hindiston / Italiya',
      en: 'India / Italy',
    },
    standard: 'EU GMP',
    regNumber: 'DV/X 09412/03/25',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Внутрипеченочный холестаз при прецирротических и цирротических состояниях, токсические и лекарственные поражения печени (флагман INSO Inom).',
      uz: 'Jigar ichidagi xolestaz, surunkali gepatit va toksik jigar shikastlanishlarida gepatoprotektor vosita (INSO Inom flagmani).',
      en: 'Intrahepatic cholestasis, chronic hepatitis, and toxic liver injury support (INSO Inom flagship product).',
    },
    packageColor: 'indigo',
  },
  {
    id: 'krefos-hb',
    subbrandId: 'hb',
    subbrandLabel: 'INSO HB',
    name: {
      ru: 'Крефос',
      uz: 'Krefos',
      en: 'Krefos',
    },
    inn: {
      ru: 'Фосфокреатин натрия',
      uz: 'Fosfokreatin natriy',
      en: 'Creatine Phosphate Sodium',
    },
    categoryId: 'cardiology',
    categoryLabel: {
      ru: 'Кардиология',
      uz: 'Kardiologiya',
      en: 'Cardiology',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Порошок для приготовления раствора для инфузий',
      uz: 'Infuziya uchun eritma tayyorlash kukuni',
      en: 'Powder for solution for infusion',
    },
    dosageStrength: '1.0 г',
    packSize: '№1 флакон',
    country: {
      ru: 'Китай / ЕС',
      uz: 'Xitoy / YI',
      en: 'China / EU',
    },
    standard: 'WHO GMP',
    regNumber: 'DV/X 08920/07/25',
    storageTemp: '+2°C ... +25°C',
    indications: {
      ru: 'Кардиопротектор и метаболическая защита миокарда при остром инфаркте миокарда, хронической сердечной недостаточности и ишемии (флагман INSO HB).',
      uz: 'Oʻtkir miokard infarkti va surunkali yurak yetishmovchiligida miokardni metabolik himoya qilish (INSO HB flagmani).',
      en: 'Cardioprotective metabolic support in acute myocardial infarction, chronic heart failure, and intraoperative ischemia (INSO HB flagship).',
    },
    packageColor: 'teal',
  },
  {
    id: 'kreaton-bio-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/kreaton.webp',
    organTag: {
      id: 'heart',
      label: { ru: 'Сердце', uz: 'Yurak', en: 'Heart', zh: '心脏保护' },
    },
    manufacturer: {
      ru: 'Chongqing Shenghuaxi Pharmaceutical Co., LTD, Китай',
      uz: 'Chongqing Shenghuaxi Pharmaceutical Co., LTD, Xitoy',
      en: 'Chongqing Shenghuaxi Pharmaceutical Co., LTD, China',
      zh: '重庆圣华曦药业股份有限公司（中国）',
    },
    packQty: 240,
    basePrice: '114 512,82',
    markupPercent: '14%',
    priceNet: '130 239',
    priceWithVat: '145 867,53',
    expiryDate: '01.05.2027',
    name: {
      ru: 'Креатон-Био',
      uz: 'Kreaton-Bio',
      en: 'Kreaton-Bio',
      zh: 'Kreaton-Bio (磷酸肌酸钠)',
    },
    inn: {
      ru: 'Creatine phosphate (Креатинфосфат натрия)',
      uz: 'Creatine phosphate (Kreatinfosfat natriy)',
      en: 'Creatine phosphate',
      zh: 'Creatine phosphate（磷酸肌酸）',
    },
    categoryId: 'cardiology',
    categoryLabel: {
      ru: 'Кардиология',
      uz: 'Kardiologiya',
      en: 'Cardiology',
      zh: '心血管科',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Порошок для приготовления раствора для инфузий',
      uz: 'Infuziya uchun eritma tayyorlash kukuni',
      en: 'Powder for solution for infusion',
      zh: '注射用静脉输液无菌冻干粉',
    },
    dosageStrength: '1,0 г',
    packSize: 'флаконы (ориг. уп. 240)',
    country: {
      ru: 'Китай',
      uz: 'Xitoy',
      en: 'China',
      zh: '中国',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-01 · Кардио',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Кардиопротекция и метаболическая защита миокарда при остром инфаркте миокарда, хронической сердечной недостаточности и интраоперационной ишемии.',
      uz: 'Oʻtkir miokard infarkti, surunkali yurak yetishmovchiligi va yurak jarrohligida miokardni metabolik himoya qilish.',
      en: 'Cardioprotective metabolic support in acute myocardial infarction, chronic heart failure, and intraoperative ischemia.',
      zh: '用于急性心肌梗死、慢性心力衰竭及围术期心肌缺血的心肌能量代谢保护。',
    },
    packageColor: 'emerald',
  },
  {
    id: 'kontrisel-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/kontrisel.webp',
    organTag: {
      id: 'stomach',
      label: { ru: 'Желудок · ЖКТ', uz: 'Oshqozon', en: 'Stomach · GI', zh: '胃肠道·胰腺' },
    },
    manufacturer: {
      ru: 'UNITED BIOTECH (P) LIMITED, Индия',
      uz: 'UNITED BIOTECH (P) LIMITED, Hindiston',
      en: 'UNITED BIOTECH (P) LIMITED, India',
      zh: 'UNITED BIOTECH (P) LIMITED（印度）',
    },
    packQty: 75,
    basePrice: '266 691,56',
    markupPercent: '14%',
    priceNet: '304 880',
    priceWithVat: '341 465,52',
    expiryDate: '01.02.2028',
    name: {
      ru: 'Контрисел',
      uz: 'Kontrisel',
      en: 'Kontrisel',
      zh: 'Kontrisel (抑肽酶)',
    },
    inn: {
      ru: 'Aprotinin (Апротинин)',
      uz: 'Aprotinin',
      en: 'Aprotinin',
      zh: 'Aprotinin（抑肽酶）',
    },
    categoryId: 'gastro',
    categoryLabel: {
      ru: 'Гастроэнтерология',
      uz: 'Gastroenterologiya',
      en: 'Gastroenterology',
      zh: '消化科·重症',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Порошок лиофилизированный для р-ра инъекций с рас-м 2 мл',
      uz: 'Inyeksiya eritmasi uchun liofilizatsiyalangan kukun + erituvchi 2 ml',
      en: 'Lyophilized powder for injection with solvent 2 ml',
      zh: '注射用冻干粉及2ml专用溶剂',
    },
    dosageStrength: '10 000 КИЕ',
    packSize: '№10 + рас-ль 2 мл (ориг. уп. 75)',
    country: {
      ru: 'Индия',
      uz: 'Hindiston',
      en: 'India',
      zh: '印度',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-02 · ЖКТ',
    storageTemp: '+2°C ... +25°C',
    indications: {
      ru: 'Острый и хронический рецидивирующий панкреатит, панкреонекроз, гастроэнтерологические операции и профилактика ферментативного самопереваривания.',
      uz: 'Oʻtkir va surunkali pankreatit, pankreonekroz hamda oshqozon-ichak tizimi jarrohligida proteolitik fermentlarni bloklash.',
      en: 'Acute and chronic relapsing pancreatitis, pancreatic necrosis, and GI surgical protease inhibition.',
      zh: '用于急慢性胰腺炎、胰腺坏死及胃肠外科手术中的蛋白酶抑制。',
    },
    packageColor: 'teal',
  },
  {
    id: 'zinsinat-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/zinsinat.webp',
    organTag: {
      id: 'brain',
      label: { ru: 'Головной мозг · ЦНС', uz: 'Bosh miya · MNS', en: 'Brain · CNS', zh: '脑神经·CNS' },
    },
    manufacturer: {
      ru: 'ООО «BAYAN MEDICAL», Узбекистан',
      uz: '«BAYAN MEDICAL» MChJ, Oʻzbekiston',
      en: 'BAYAN MEDICAL LLC, Uzbekistan',
      zh: 'BAYAN MEDICAL 有限责任公司（乌兹别克斯坦）',
    },
    packQty: 60,
    basePrice: '72 033,90',
    markupPercent: '10%',
    priceNet: '79 200',
    priceWithVat: '88 704,00',
    expiryDate: '01.01.2027',
    name: {
      ru: 'Зинцинат',
      uz: 'Zinsinat',
      en: 'Zinsinat',
      zh: 'Zinsinat (七叶皂苷钠赖氨酸)',
    },
    inn: {
      ru: 'L-lysine-aescinat (L-лизина эсцинат)',
      uz: 'L-lysine-aescinat (L-lizin essinat)',
      en: 'L-lysine aescinate',
      zh: 'L-lysine-aescinat',
    },
    categoryId: 'neurology',
    categoryLabel: {
      ru: 'Неврология',
      uz: 'Nevrologiya',
      en: 'Neurology',
      zh: '神经内科',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Концентрат для приготовления раствора для инфузий',
      uz: 'Infuziya uchun eritma tayyorlash konsentrati',
      en: 'Concentrate for solution for infusion',
      zh: '静脉输液浓缩液',
    },
    dosageStrength: '1 мг/мл · 5 мл',
    packSize: '№10 (ориг. уп. 60)',
    country: {
      ru: 'Узбекистан',
      uz: 'Oʻzbekiston',
      en: 'Uzbekistan',
      zh: '乌兹别克斯坦',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-03 · ЦНС',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Купирование отёка головного мозга, нейропротекция при ЧМТ, нарушениях мозгового кровообращения и неврологических болевых синдромах.',
      uz: 'Bosh miya shishini bartaraf etish, BMT va bosh miya qon aylanishi buzilishlarida neyroprotektiv terapiya.',
      en: 'Cerebral edema relief, neuroprotection in TBI, cerebrovascular disorders, and radicular syndromes.',
      zh: '用于脑水肿消退、颅脑外伤及脑血管意外引起的神经功能保护。',
    },
    packageColor: 'indigo',
  },
  {
    id: 'ceftribaktam-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/seftrobaktam.webp',
    organTag: {
      id: 'antibiotic',
      label: { ru: 'Антибиотик', uz: 'Antibiotik', en: 'Antibiotic', zh: '广谱抗菌' },
    },
    manufacturer: {
      ru: 'SHAMSHREE LIFESCIENCES LTD, Индия',
      uz: 'SHAMSHREE LIFESCIENCES LTD, Hindiston',
      en: 'SHAMSHREE LIFESCIENCES LTD, India',
      zh: 'SHAMSHREE LIFESCIENCES LTD（印度）',
    },
    packQty: 300,
    basePrice: '21 341,45',
    markupPercent: '1%',
    priceNet: '22 151',
    priceWithVat: '24 808,82',
    expiryDate: '01.12.2027',
    name: {
      ru: 'Цефтрибактам',
      uz: 'Seftribaktam',
      en: 'Ceftribactam',
      zh: 'Ceftribactam (头孢曲松/舒巴坦)',
    },
    inn: {
      ru: 'Ceftriaxone sulbactam (Цефтриаксон + Сульбактам)',
      uz: 'Ceftriaxone sulbactam (Seftriakson + Sulbaktam)',
      en: 'Ceftriaxone + Sulbactam',
      zh: 'Ceftriaxone + Sulbactam',
    },
    categoryId: 'antibiotics',
    categoryLabel: {
      ru: 'Антибактериальные',
      uz: 'Antibakterial vositalar',
      en: 'Antibacterials',
      zh: '抗感染药物',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Порошок для приготовления раствора для инъекций',
      uz: 'Inyeksiya uchun eritma tayyorlash kukuni',
      en: 'Powder for solution for injection',
      zh: '注射用无菌粉末',
    },
    dosageStrength: '1000 мг + 500 мг',
    packSize: '№1 (ориг. уп. 300)',
    country: {
      ru: 'Индия',
      uz: 'Hindiston',
      en: 'India',
      zh: '印度',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-04 · Антибиотик',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Тяжёлые госпитальные инфекции дыхательных и мочевыводящих путей, абдоминальные и послеоперационные инфекции, вызванные бета-лактамазопродуцирующими штаммами.',
      uz: 'Nafas yoʻllari, siydik chiqarish tizimi hamda jarrohlikdan keyingi ogʻir bakterial infeksiyalarda antibakterial terapiya.',
      en: 'Severe hospital respiratory, urinary, abdominal, and post-operative bacterial infections.',
      zh: '用于产β-内酰胺酶菌株引起的重症院内呼吸道、泌尿及术后感染。',
    },
    packageColor: 'cobalt',
  },
  {
    id: 'largivit-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/largivit.webp',
    organTag: {
      id: 'vessels',
      label: { ru: 'Сосуды', uz: 'Qon-tomir', en: 'Vascular', zh: '血管循环' },
    },
    manufacturer: {
      ru: 'СП ООО «SAMARKAND ENGLAND ECO-MEDICAL», Узбекистан',
      uz: '«SAMARKAND ENGLAND ECO-MEDICAL» QK MChJ, Oʻzbekiston',
      en: 'SAMARKAND ENGLAND ECO-MEDICAL JV LLC, Uzbekistan',
      zh: '撒马尔罕英格兰生态医药合资公司（乌兹别克斯坦）',
    },
    packQty: 40,
    basePrice: '53 570,00',
    markupPercent: '8%',
    priceNet: '57 856',
    priceWithVat: '64 798,27',
    expiryDate: '01.01.2027',
    name: {
      ru: 'Ларгивит',
      uz: 'Largivit',
      en: 'Largivit',
      zh: 'Largivit (L-精氨酸注射液)',
    },
    inn: {
      ru: 'L-Arginine (L-аргинин)',
      uz: 'L-Arginine (L-arginin)',
      en: 'L-Arginine',
      zh: 'L-Arginine（L-精氨酸）',
    },
    categoryId: 'infusion',
    categoryLabel: {
      ru: 'Инфузионная терапия',
      uz: 'Infuzion terapiya',
      en: 'Infusion Therapy',
      zh: '静脉输液',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Раствор для инфузий',
      uz: 'Infuziya uchun eritma',
      en: 'Solution for infusion',
      zh: '静脉输液溶液',
    },
    dosageStrength: '42 мг/мл · 100 мл',
    packSize: '№1 (ориг. уп. 40)',
    country: {
      ru: 'Узбекистан',
      uz: 'Oʻzbekiston',
      en: 'Uzbekistan',
      zh: '乌兹别克斯坦',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-05 · Сосуды',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Сосудистая и ангиопротекторная инфузионная терапия: атеросклероз сосудов сердца и мозга, периферическая ангиопатия, преэклампсия и эндотелиальная дисфункция.',
      uz: 'Qon-tomirlarni kengaytirish va himoya qilish: yurak-miya aterosklerozi, periferik angiopatiya va endotelial disfunksiyada.',
      en: 'Vascular infusion support for coronary/cerebral atherosclerosis, peripheral angiopathy, and endothelial dysfunction.',
      zh: '用于心脑血管动脉硬化、外周血管病变及血管内皮功能改善。',
    },
    packageColor: 'teal',
  },
  {
    id: 'a-lizin-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/a-lizin.webp',
    organTag: {
      id: 'brain',
      label: { ru: 'Мозг · Сосуды', uz: 'Bosh miya · Qon-tomir', en: 'Brain · Vascular', zh: '脑部·血管' },
    },
    manufacturer: {
      ru: 'ООО «BAYAN MEDICAL», Узбекистан',
      uz: '«BAYAN MEDICAL» MChJ, Oʻzbekiston',
      en: 'BAYAN MEDICAL LLC, Uzbekistan',
      zh: 'BAYAN MEDICAL 有限责任公司（乌兹别克斯坦）',
    },
    packQty: 60,
    basePrice: '109 090,91',
    markupPercent: '10%',
    priceNet: '120 000',
    priceWithVat: '134 400,00',
    expiryDate: '01.03.2028',
    name: {
      ru: 'А-Лизин',
      uz: 'A-Lizin',
      en: 'A-Lysine',
      zh: 'A-Lizin (L-赖氨酸七叶皂苷)',
    },
    inn: {
      ru: 'L-лизин + Эсцин',
      uz: 'L-lizin + Essin',
      en: 'L-lysine + Aescin',
      zh: 'L-lysine + Aescin',
    },
    categoryId: 'neurology',
    categoryLabel: {
      ru: 'Неврология',
      uz: 'Nevrologiya',
      en: 'Neurology',
      zh: '神经内科',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Концентрат для приготовления раствора для инфузий',
      uz: 'Infuziya uchun eritma tayyorlash konsentrati',
      en: 'Concentrate for solution for infusion',
      zh: '静脉输液浓缩液',
    },
    dosageStrength: '1 мг/мл · 5 мл',
    packSize: '№10 (ориг. уп. 60)',
    country: {
      ru: 'Узбекистан',
      uz: 'Oʻzbekiston',
      en: 'Uzbekistan',
      zh: '乌兹别克斯坦',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-06 · Мозг/Сосуды',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Выраженное противоотёчное, венотонизирующее и нейрососудистое действие при посттравматическом и послеоперационном отёке головного мозга и мягких тканей.',
      uz: 'Bosh va orqa miya jarohatidan keyingi shishlarni bartaraf etish hamda venotonik va neyrotomir himoya terapiyasi.',
      en: 'Anti-edematous and venotonic therapy for post-traumatic cerebral edema and neurovascular decompression.',
      zh: '用于创伤后及术后脑水肿、脊髓水肿的抗渗出与静脉张力改善。',
    },
    packageColor: 'indigo',
  },
  {
    id: 'reovelin-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/reovelin.webp',
    organTag: {
      id: 'metabolism',
      label: { ru: 'Обмен веществ', uz: 'Modda almashinuvi', en: 'Metabolism', zh: '代谢·体液' },
    },
    manufacturer: {
      ru: 'СП ООО «SAMARKAND ENGLAND ECO-MEDICAL», Узбекистан',
      uz: '«SAMARKAND ENGLAND ECO-MEDICAL» QK MChJ, Oʻzbekiston',
      en: 'SAMARKAND ENGLAND ECO-MEDICAL JV LLC, Uzbekistan',
      zh: '撒马尔罕英格兰生态医药合资公司（乌兹别克斯坦）',
    },
    packQty: 28,
    basePrice: '40 179,00',
    markupPercent: '11%',
    priceNet: '44 196',
    priceWithVat: '49 500,00',
    expiryDate: '01.07.2028',
    name: {
      ru: 'Реовелин',
      uz: 'Reovelin',
      en: 'Reovelin',
      zh: 'Reovelin (山梨醇输液)',
    },
    inn: {
      ru: 'Sorbitol (Сорбитол)',
      uz: 'Sorbitol',
      en: 'Sorbitol',
      zh: 'Sorbitol（山梨醇）',
    },
    categoryId: 'infusion',
    categoryLabel: {
      ru: 'Инфузионная терапия',
      uz: 'Infuzion terapiya',
      en: 'Infusion Therapy',
      zh: '静脉输液',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Раствор для инфузий',
      uz: 'Infuziya uchun eritma',
      en: 'Solution for infusion',
      zh: '静脉输液溶液',
    },
    dosageStrength: '200 мл',
    packSize: '№1 (ориг. уп. 28)',
    country: {
      ru: 'Узбекистан',
      uz: 'Oʻzbekiston',
      en: 'Uzbekistan',
      zh: '乌兹别克斯坦',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-07 · Метаболизм',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Реологический и дезинтоксикационный инфузионный раствор: коррекция обмена веществ, микроциркуляции и кислотно-щелочного равновесия при интоксикациях и шоке.',
      uz: 'Modda almashinuvi, mikrosirkulyatsiya va detoksikatsiyani yaxshilovchi reologik infuzion eritma.',
      en: 'Rheological, detoxifying infusion supporting metabolic balance, microcirculation, and acid-base correction.',
      zh: '用于改善机体代谢、微循环障碍及重症解毒扩容输液。',
    },
    packageColor: 'cobalt',
  },
  {
    id: 'sidera-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/sidera.jpg',
    organTag: {
      id: 'blood',
      label: { ru: 'Кроветворение', uz: 'Qon koʻpaytirish', en: 'Hematology · Blood', zh: '造血·补铁' },
    },
    manufacturer: {
      ru: 'ООО «BAYAN MEDICAL», Узбекистан',
      uz: '«BAYAN MEDICAL» MChJ, Oʻzbekiston',
      en: 'BAYAN MEDICAL LLC, Uzbekistan',
      zh: 'BAYAN MEDICAL 有限责任公司（乌兹别克斯坦）',
    },
    packQty: 102,
    basePrice: '150 000,00',
    markupPercent: '15%',
    priceNet: '172 500',
    priceWithVat: '193 200,00',
    expiryDate: '01.02.2028',
    name: {
      ru: 'Сидера Fe 2%',
      uz: 'Sidera Fe 2%',
      en: 'Sidera Fe 2%',
      zh: 'Sidera Fe 2% (蔗糖铁注射液)',
    },
    inn: {
      ru: 'Железа (III) валентный (Железа сахарат)',
      uz: 'Temir (III) gidroksid saxarozali majmuasi',
      en: 'Iron (III)-hydroxide sucrose complex',
      zh: 'Iron (III) Hydroxide Sucrose（蔗糖铁）',
    },
    categoryId: 'vitamins',
    categoryLabel: {
      ru: 'Гематология и железо',
      uz: 'Gematologiya va temir',
      en: 'Hematology & Iron',
      zh: '血液与补铁制剂',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Раствор для внутривенного введения',
      uz: 'Vena ichiga yuborish uchun eritma',
      en: 'Solution for IV injection',
      zh: '静脉注射液',
    },
    dosageStrength: '2% · 5 мл',
    packSize: '№5 (ориг. уп. 102)',
    country: {
      ru: 'Узбекистан',
      uz: 'Oʻzbekiston',
      en: 'Uzbekistan',
      zh: '乌兹别克斯坦',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-08 · Кровь',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Быстрое восполнение дефицита железа и повышение гемоглобина при железодефицитной анемии, кровопотере и при неэффективности пероральных форм железа.',
      uz: 'Temir tanqisligi anemiyasi va qon yoʻqotishda gemoglobin darajasini tez tiklash va qon koʻpaytirish.',
      en: 'Rapid hemoglobin recovery and iron replenishment in iron-deficiency anemia and post-hemorrhagic states.',
      zh: '用于缺铁性贫血、失血后快速补铁及提升血红蛋白水平。',
    },
    packageColor: 'rose',
  },
  {
    id: 'vivanarin-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/vivanarin.webp',
    organTag: {
      id: 'vessels',
      label: { ru: 'Сосуды · Сердце', uz: 'Qon-tomir · Yurak', en: 'Vascular · Cardiac', zh: '血管·心脏' },
    },
    manufacturer: {
      ru: 'СП ООО «SAMARKAND ENGLAND ECO-MEDICAL», Узбекистан',
      uz: '«SAMARKAND ENGLAND ECO-MEDICAL» QK MChJ, Oʻzbekiston',
      en: 'SAMARKAND ENGLAND ECO-MEDICAL JV LLC, Uzbekistan',
      zh: '撒马尔罕英格兰生态医药合资公司（乌兹别克斯坦）',
    },
    packQty: 40,
    basePrice: '55 800,00',
    markupPercent: '10%',
    priceNet: '62 000',
    priceWithVat: '69 440,00',
    expiryDate: '01.04.2028',
    name: {
      ru: 'Виванарин',
      uz: 'Vivanarin',
      en: 'Vivanarin',
      zh: 'Vivanarin (精氨酸+左卡尼汀)',
    },
    inn: {
      ru: 'Arginin + levokarnitin (Аргинин + Левокарнитин)',
      uz: 'Arginin + levokarnitin',
      en: 'Arginine + Levocarnitine',
      zh: 'Arginine + Levocarnitine',
    },
    categoryId: 'cardiology',
    categoryLabel: {
      ru: 'Кардиология',
      uz: 'Kardiologiya',
      en: 'Cardiology',
      zh: '心血管科',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Раствор для инфузий',
      uz: 'Infuziya uchun eritma',
      en: 'Solution for infusion',
      zh: '静脉输液溶液',
    },
    dosageStrength: '100 мл',
    packSize: 'флаконы (ориг. уп. 40)',
    country: {
      ru: 'Узбекистан',
      uz: 'Oʻzbekiston',
      en: 'Uzbekistan',
      zh: '乌兹别克斯坦',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-09 · Сосуды',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Комбинированная сосудистая и кардиометаболическая поддержка: улучшение кровотока и энергетического обмена при хронических сердечно-сосудистых и сосудистых нарушениях.',
      uz: 'Qon-tomir va yurak metabolizmini qoʻllab-quvvatlash: qon aylanishini yaxshilash va hujayra energiyasini tiklash.',
      en: 'Combined vascular perfusion and myocardial energy metabolism support.',
      zh: '协同改善血管微循环与心肌能量代谢。',
    },
    packageColor: 'teal',
  },
  {
    id: 'midokazon-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    image: '/photos/lps/midokazon.webp',
    organTag: {
      id: 'muscles',
      label: { ru: 'Мышцы', uz: 'Muskullar', en: 'Muscles', zh: '肌肉舒缓' },
    },
    manufacturer: {
      ru: 'ООО «BAYAN MEDICAL», Узбекистан',
      uz: '«BAYAN MEDICAL» MChJ, Oʻzbekiston',
      en: 'BAYAN MEDICAL LLC, Uzbekistan',
      zh: 'BAYAN MEDICAL 有限责任公司（乌兹别克斯坦）',
    },
    packQty: 132,
    basePrice: '65 994,00',
    markupPercent: '4%',
    priceNet: '69 197',
    priceWithVat: '77 500,64',
    expiryDate: '01.07.2028',
    name: {
      ru: 'Мидоказон',
      uz: 'Midokazon',
      en: 'Midocazon',
      zh: 'Midokazon (托哌酮+利多卡因)',
    },
    inn: {
      ru: 'Tolperisone + Lidocaine (Толперизон + Лидокаин)',
      uz: 'Tolperisone + Lidocaine (Tolperizon + Lidokain)',
      en: 'Tolperisone + Lidocaine',
      zh: 'Tolperisone + Lidocaine',
    },
    categoryId: 'neurology',
    categoryLabel: {
      ru: 'Неврология',
      uz: 'Nevrologiya',
      en: 'Neurology',
      zh: '神经·骨科',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Раствор для инъекций',
      uz: 'Inyeksiya uchun eritma',
      en: 'Solution for injection',
      zh: '注射液',
    },
    dosageStrength: '1 мл',
    packSize: '№5 ампул (ориг. уп. 132)',
    country: {
      ru: 'Узбекистан',
      uz: 'Oʻzbekiston',
      en: 'Uzbekistan',
      zh: '乌兹别克斯坦',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-10 · Мышцы',
    storageTemp: '+8°C ... +15°C',
    indications: {
      ru: 'Центральный миорелаксант с местноанестезирующим компонентом для снятия патологического мышечного спазма, гипертонуса и болевого синдрома при вертеброгенной патологии.',
      uz: 'Patologik muskul spazmi, gipertonus va umurtqa ogʻriqlarini bartaraf etish uchun markaziy miorelaksant.',
      en: 'Central muscle relaxant with lidocaine for spasticity, muscular hypertonus, and vertebrogenic pain.',
      zh: '中枢性肌肉松弛剂，用于缓解病理性肌痉挛及脊柱相关性疼痛。',
    },
    packageColor: 'cobalt',
  },
  {
    id: 'finero-lps',
    subbrandId: 'lps',
    subbrandLabel: 'LPS',
    comingSoon: true,
    organTag: {
      id: 'kidney',
      label: { ru: 'Почки · Сердце', uz: 'Buyrak · Yurak', en: 'Kidney · Heart', zh: '肾脏·心脏' },
    },
    name: {
      ru: 'Финеро (Finero)',
      uz: 'Finero',
      en: 'Finero (Finerenone)',
      zh: 'Finero（非奈利酮）',
    },
    inn: {
      ru: 'Finerenone (Финеренон)',
      uz: 'Finerenone (Finerenon)',
      en: 'Finerenone',
      zh: 'Finerenone（非奈利酮）',
    },
    categoryId: 'cardiology',
    categoryLabel: {
      ru: 'Кардиология',
      uz: 'Kardiologiya',
      en: 'Cardiology',
      zh: '心肾内科',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Готовится к вводу в портфель',
      uz: 'Portfelga kiritilmoqda',
      en: 'Pipeline registration',
      zh: '即将纳入产品线',
    },
    dosageStrength: 'Скоро в портфеле',
    packSize: 'Госпитальная линия LPS',
    country: {
      ru: 'Регистрация / ввод',
      uz: 'Roʻyxatdan oʻtkazilmoqda',
      en: 'Pipeline · Upcoming',
      zh: '即将上市',
    },
    standard: 'WHO GMP',
    regNumber: 'LPS-11 · Скоро',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Нестероидный селективный антагонист минералокортикоидных рецепторов для нефро- и кардиопротекции (скоро в портфеле Life Pharm Systems).',
      uz: 'Buyrak va yurakni himoya qilish uchun selektiv mineralokortikoid retseptor antagonisti (tez kunda LPS portfelida).',
      en: 'Non-steroidal selective MRA for chronic kidney and cardiovascular protection (coming soon to LPS portfolio).',
      zh: '非甾体高选择性盐皮质激素受体拮抗剂，提供心肾双重保护（即将上市）。',
    },
    packageColor: 'amber',
  },
  {
    id: 'coenzyme-q10-greenwell',
    subbrandId: 'greenwell',
    subbrandLabel: 'Greenwell',
    name: {
      ru: 'Greenwell Coenzyme Q10 Vitaprotein®',
      uz: 'Greenwell Coenzyme Q10 Vitaprotein®',
      en: 'Greenwell Coenzyme Q10 Vitaprotein®',
    },
    inn: {
      ru: 'Коэнзим Q10 (Убихинон) + технология Vitaprotein®',
      uz: 'Koenzim Q10 (Ubixinon) + Vitaprotein® texnologiyasi',
      en: 'Coenzyme Q10 + Vitaprotein® Targeted Delivery',
    },
    categoryId: 'vitamins',
    categoryLabel: {
      ru: 'Витамины и метаболизм',
      uz: 'Vitaminlar va metabolizm',
      en: 'Vitamins & Metabolism',
    },
    dispenseType: 'OTC',
    dosageForm: {
      ru: 'Капсулы нового поколения с целевой доставкой',
      uz: 'Maqsadli yetkazish texnologiyasiga ega kapsulalar',
      en: 'Targeted-delivery bio-active capsules',
    },
    dosageStrength: '100 мг VP',
    packSize: '№60 капсул',
    country: {
      ru: 'США / Польша',
      uz: 'AQSh / Polsha',
      en: 'USA / Poland',
    },
    standard: 'EU GMP',
    regNumber: 'BF/X 02190/04/26',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Поддержка клеточной энергии миокарда, антиоксидантная защита сосудов и повышение жизненного тонуса с технологией целевой доставки Vitaprotein® (флагман Greenwell).',
      uz: 'Yurak-qon tomir tizimi va hujayra energiyasini qoʻllab-quvvatlash uchun Vitaprotein® texnologiyali biofaol qoʻshimcha (Greenwell flagmani).',
      en: 'Cellular myocardial energy support, vascular antioxidant protection, and vitality with Vitaprotein® targeted delivery (Greenwell flagship).',
    },
    packageColor: 'emerald',
  },
  {
    id: 'vazolizin-nl',
    subbrandId: 'nl',
    subbrandLabel: 'Neues Leben',
    name: {
      ru: 'Вазолизин',
      uz: 'Vazolizin',
      en: 'Vazolizin',
    },
    inn: {
      ru: 'L-лизина эсцинат',
      uz: 'L-lizin essinat',
      en: 'L-Lysine Aescinat',
    },
    categoryId: 'neurology',
    categoryLabel: {
      ru: 'Неврология',
      uz: 'Nevrologiya',
      en: 'Neurology',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Концентрат для приготовления раствора для в/в введения',
      uz: 'Vena ichiga yuborish uchun eritma konsentrati',
      en: 'Concentrate for solution for IV administration',
    },
    dosageStrength: '1 мг / мл (5 мл)',
    packSize: '№10 ампул',
    country: {
      ru: 'Германия / ЕС',
      uz: 'Germaniya / YI',
      en: 'Germany / EU',
    },
    standard: 'EU GMP',
    regNumber: 'DV/X 08412/04/25',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Противоотечная и венотонизирующая терапия при посттравматических и послеоперационных отеках головного и спинного мозга (флагман Neues Leben).',
      uz: 'Bosh va orqa miya jarohatдан keyingi shishlarini bartaraf etish va venotonik terapiya (Neues Leben flagmani).',
      en: 'Anti-edematous and venotonic therapy for post-traumatic and post-operative cerebral and spinal edema (Neues Leben flagship).',
    },
    packageColor: 'rose',
  },

  {
    id: 'nirmin-10-plus-hb',
    subbrandId: 'hb',
    subbrandLabel: 'INSO HB',
    name: {
      ru: 'Нирмин 10 Плюс',
      uz: 'Nirmin 10 Plyus',
      en: 'Nirmin 10 Plus',
    },
    inn: {
      ru: 'Комплекс L-аминокислот для парентерального питания',
      uz: 'Parenteral oziqlantirish uchun L-aminokislotalar majmuasi',
      en: 'Balanced L-Amino Acid Solution for Parenteral Nutrition',
    },
    categoryId: 'infusion',
    categoryLabel: {
      ru: 'Инфузионная терапия',
      uz: 'Infuzion terapiya',
      en: 'Infusion Therapy',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Раствор для инфузий 10%',
      uz: 'Infuziya uchun steril eritma 10%',
      en: '10% Solution for intravenous infusion',
    },
    dosageStrength: '10% / 250 мл',
    packSize: '№1 флакон',
    country: {
      ru: 'Индия / Китай',
      uz: 'Hindiston / Xitoy',
      en: 'India / China',
    },
    standard: 'WHO GMP',
    regNumber: 'DV/X 08219/06/25',
    storageTemp: '+15°C ... +25°C (защита от света)',
    indications: {
      ru: 'Парентеральное белковое питание в интенсивной терапии, хирургии и реанимации при катаболических состояниях (флагман INSO Health Care Business).',
      uz: 'Reanimatsiya va intensiv terapiyada parenteral oqsilli oziqlantirish (INSO Health Care Business flagmani).',
      en: 'Parenteral amino acid nutrition in intensive care, post-surgical recovery, and hypercatabolic states (INSO HB flagship).',
    },
    packageColor: 'cobalt',
  },
  {
    id: 'difoskor-nl',
    subbrandId: 'nl',
    subbrandLabel: 'Neues Leben',
    name: {
      ru: 'Дифоскор',
      uz: 'Difoskor',
      en: 'Difoskor',
    },
    inn: {
      ru: 'Кардиометаболический и антиангинальный комплекс',
      uz: 'Kardiometabolik va antianginal vosita',
      en: 'Cardiometabolic Myocardial Cytoprotector',
    },
    categoryId: 'cardiology',
    categoryLabel: {
      ru: 'Кардиология',
      uz: 'Kardiologiya',
      en: 'Cardiology',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Раствор для инъекций / Таблетки',
      uz: 'Inyeksiya uchun eritma / Tabletkalar',
      en: 'Solution for injection / Film-coated tablets',
    },
    dosageStrength: '500 мг / 5 мл',
    packSize: '№10 ампул',
    country: {
      ru: 'Германия / Польша',
      uz: 'Germaniya / Polsha',
      en: 'Germany / Poland',
    },
    standard: 'EU GMP',
    regNumber: 'DV/X 09018/12/25',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Комплексная терапия ишемической болезни сердца, хронической сердечной недостаточности и дисциркуляторной энцефалопатии (флагман Neues Leben).',
      uz: 'Yurak ishemik kasalligi va surunkali yurak yetishmovchiligining kompleks terapiyasi (Neues Leben flagmani).',
      en: 'Comprehensive therapy of ischemic heart disease, chronic heart failure, and vascular encephalopathy (Neues Leben flagship).',
    },
    packageColor: 'amber',
  },
  {
    id: 'traksaden-inom',
    subbrandId: 'inom',
    subbrandLabel: 'INSO Inom',
    name: {
      ru: 'Траксаден',
      uz: 'Traksaden',
      en: 'Traksaden',
    },
    inn: {
      ru: 'Транексамовая кислота',
      uz: 'Traneksam kislotasi',
      en: 'Tranexamic Acid',
    },
    categoryId: 'infusion',
    categoryLabel: {
      ru: 'Инфузионная терапия',
      uz: 'Infuzion terapiya',
      en: 'Infusion Therapy',
    },
    dispenseType: 'Rx',
    dosageForm: {
      ru: 'Раствор для внутривенного введения',
      uz: 'Vena ichiga yuborish uchun eritma',
      en: 'Solution for intravenous injection',
    },
    dosageStrength: '500 мг / 5 мл',
    packSize: '№5 ампул',
    country: {
      ru: 'Индия',
      uz: 'Hindiston',
      en: 'India',
    },
    standard: 'WHO GMP',
    regNumber: 'DV/X 09341/05/25',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Антифибринолитическое гемостатическое средство для профилактики и остановки кровотечений в хирургии, акушерстве и гинекологии (флагман INSO Inom).',
      uz: 'Jarrohlik, akusherlik va ginekologiyada qon ketishini toʻxtatish va oldini olish uchun gemostatik vosita (INSO Inom flagmani).',
      en: 'Antifibrinolytic haemostatic agent for surgical, obstetric, and trauma bleeding control (INSO Inom flagship).',
    },
    packageColor: 'rose',
  },
  {
    id: 'relax-sleep-vp-greenwell',
    subbrandId: 'greenwell',
    subbrandLabel: 'Greenwell',
    name: {
      ru: 'Greenwell Relax & Sleep VP',
      uz: 'Greenwell Relax & Sleep VP',
      en: 'Greenwell Relax & Sleep VP',
    },
    inn: {
      ru: 'Магний + L-Теанин + Витамин B6 (Vitaprotein®)',
      uz: 'Magniy + L-Teanin + Vitamin B6 (Vitaprotein®)',
      en: 'Magnesium + L-Theanine + B6 (Vitaprotein®)',
    },
    categoryId: 'vitamins',
    categoryLabel: {
      ru: 'Витамины и метаболизм',
      uz: 'Vitaminlar va metabolizm',
      en: 'Vitamins & Metabolism',
    },
    dispenseType: 'OTC',
    dosageForm: {
      ru: 'Капсулы с целевой доставкой Vitaprotein®',
      uz: 'Vitaprotein® maqsadli yetkazish kapsulalari',
      en: 'Vitaprotein® targeted-delivery capsules',
    },
    dosageStrength: '400 мг комплекс',
    packSize: '№60 капсул',
    country: {
      ru: 'США',
      uz: 'AQSh',
      en: 'USA',
    },
    standard: 'EU GMP',
    regNumber: 'BF/X 02214/05/26',
    storageTemp: '+15°C ... +25°C',
    indications: {
      ru: 'Снижение эмоционального напряжения, восстановление физиологического ритма сна и защита нервной системы от стресса (флагман Greenwell).',
      uz: 'Asab tizimini tinchlantirish, stressni kamaytirish va sogʻlom uyqu ritmini tiklash (Greenwell flagmani).',
      en: 'Stress resilience, nervous system recovery, and healthy circadian sleep support (Greenwell flagship).',
    },
    packageColor: 'teal',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'market-analysis',
    number: '01',
    title: {
      ru: 'Анализ рынка и стратегия выхода',
      uz: 'Bozor tahlili va kirish strategiyasi',
      en: 'Market Intelligence & Entry Strategy',
    },
    description: {
      ru: 'Оценка емкости фармрынка Узбекистана и стран Центральной Азии, конкурентный и ценовой аудит, подбор высокомаржинальных ниш для лонча.',
      uz: 'O‘zbekiston va Markaziy Osiyo farmatsevtika bozori sig‘imini baholash, raqobatchilar va narxlar auditi.',
      en: 'Comprehensive sizing of Uzbekistan & Central Asian pharma markets, competitive pricing audits, and launch roadmaps.',
    },
    deliverables: {
      ru: ['Аудит нозологий и МНН', 'Прогноз продаж на 3 года', 'Расчет референтного ценообразования'],
      uz: ['MNN va nozologiyalar auditi', '3 yillik savdo prognozi', 'Referent narxlarni hisoblash'],
      en: ['INN & therapeutic niche audit', '3-year sales forecasting', 'Reference pricing calculation'],
    },
    metric: {
      ru: 'INSO Service · Консалтинг',
      uz: 'INSO Service · Konsalting',
      en: 'INSO Service · Consulting',
    },
  },
  {
    id: 'molecule-sourcing',
    number: '02',
    title: {
      ru: 'Поиск молекул и GMP-производителей',
      uz: 'Molekulalar va GMP-zavodlarni izlash',
      en: 'Molecule Sourcing & Contract Manufacturing',
    },
    description: {
      ru: 'INSO Service: находим перспективные молекулы, дженерики и БАД среди 25+ проверенных производителей из 6 стран (Германия, Польша, Южная Корея, Индия, Китай, Узбекистан).',
      uz: 'INSO Service: 6 mamlakatdagi 25+ xalqaro GMP ishlab chiqaruvchilari orasidan istiqbolli molekulalar va preparatlarni topamiz.',
      en: 'INSO Service: molecule scouting and contract negotiations across 25+ audited GMP manufacturers in 6 countries.',
    },
    deliverables: {
      ru: ['Подбор EU/WHO GMP площадок', 'Заключение прямых контрактов', 'Передача партнёрам готового продукта'],
      uz: ['EU/WHO GMP zavodlarini tanlash', 'To‘g‘ridan-to‘g‘ri shartnomalar', 'Hamkorlarga tayyor mahsulot taqdim etish'],
      en: ['EU/WHO GMP site qualification', 'Direct manufacturing contracts', 'Turnkey ready-product delivery'],
    },
    metric: {
      ru: '25+ производителей из 6 стран',
      uz: '6 mamlakatdan 25+ ishlab chiqaruvchi',
      en: '25+ manufacturers from 6 countries',
    },
  },
  {
    id: 'regulatory-affairs',
    number: '03',
    title: {
      ru: 'Регуляторные услуги и регистрация под ключ',
      uz: 'Regulyator xizmatlar va ro‘yxatdan o‘tkazish',
      en: 'Regulatory Affairs & Turnkey Registration',
    },
    description: {
      ru: 'Сами оформляем все документы и регистрацию лекарственных средств, ИМН и БАД в РУз: формирование досье в формате CTD, признание GMP и сертификация.',
      uz: 'Dori vositalari, tibbiy buyumlar va BFQ hujjatlarini o‘zimiz rasmiylashtiramiz hamda O‘zbekistonda to‘liq ro‘yxatdan o‘tkazamiz.',
      en: 'We handle all paperwork and CTD registration for medicines, medical devices, and supplements in Uzbekistan.',
    },
    deliverables: {
      ru: ['Сборка и аудит CTD-досье', 'Локализация макетов (UZ/RU)', 'Сертификация каждой серии ввоза'],
      uz: ['CTD-dosye yig‘ish va auditi', 'Qadoq maketlarini mahalliylashtirish', 'Har bir seriyani sertifikatlash'],
      en: ['CTD dossier compilation & audit', 'Artwork localization (UZ/RU)', 'Batch release certification'],
    },
    metric: {
      ru: '70+ препаратов в портфеле',
      uz: 'Portfelda 70+ preparat',
      en: '70+ registered portfolio SKUs',
    },
  },
  {
    id: 'gdp-logistics',
    number: '04',
    title: {
      ru: 'Дистрибуция и GDP-склад (10 000 м²)',
      uz: 'Distribyutsiya va GDP-ombor (10 000 m²)',
      en: 'GDP Warehousing & Distribution (10,000 m²)',
    },
    description: {
      ru: 'Доводим препараты от производителя до аптек и клиник: складской комплекс 10 000 м² по стандартам GDP, холодовая цепь (+2...+8 °C) и собственный рефрижераторный автопарк.',
      uz: 'Preparatlarni ishlab chiqaruvchidan dorixona va klinikalargacha yetkazamiz: GDP standartiga mos 10 000 m² ombor va refrijerator avtoparki.',
      en: 'We deliver medicines from manufacturer to pharmacies and hospitals via our 10,000 m² GDP warehouse and refrigerated fleet.',
    },
    deliverables: {
      ru: ['Склад 10 000 м² по стандартам GDP', 'Круглосуточный термомониторинг +2…+8 °C', 'Собственный рефрижераторный автопарк'],
      uz: ['GDP standartidagi 10 000 m² ombor', '24/7 harorat monitoringi +2…+8 °C', 'Maxsus refrijerator avtoparki'],
      en: ['10,000 m² GDP-compliant warehouse', '24/7 digital cold-chain telemetry', 'Dedicated refrigerated vehicle fleet'],
    },
    metric: {
      ru: '10 000 м² склад по стандартам GDP',
      uz: '10 000 m² GDP standartidagi ombor',
      en: '10,000 m² GDP-compliant facility',
    },
  },
  {
    id: 'marketing-promotion',
    number: '05',
    title: {
      ru: 'Промоция и медицинский маркетинг',
      uz: 'Targ‘ibot va tibbiy marketing',
      en: 'Medical Promotion & Field Force',
    },
    description: {
      ru: 'Продвигаем препараты среди врачей и аптек через команды медицинских представителей субрендов INSO Inom, HB, LPS и Neues Leben через сеть из 13 региональных офисов.',
      uz: '13 ta hududiy ofis va tibbiy vakillar jamoalari orqali shifokorlar hamda dorixonalar o‘rtasida preparatlarni targ‘ib qilamiz.',
      en: 'We promote medicines among physicians and pharmacies through dedicated medical representative teams across 13 regional offices.',
    },
    deliverables: {
      ru: ['13 региональных офисов по стране', 'Профильные команды медпредставителей', 'Научные конференции и работа с ЛПУ'],
      uz: ['Mamlakat bo‘ylab 13 ta hududiy ofis', 'Ixtisoslashgan tibbiy vakillar jamoasi', 'Ilmiy konferensiyalar va shifoxonalar qamrovi'],
      en: ['13 regional offices nationwide', 'Specialized medical rep teams', 'Scientific symposia & hospital reach'],
    },
    metric: {
      ru: '13 региональных офисов',
      uz: '13 ta hududiy ofis',
      en: '13 regional representative offices',
    },
  },
  {
    id: 'pharmacovigilance-tenders',
    number: '06',
    title: {
      ru: 'Фармаконадзор и госпитальные поставки',
      uz: 'Farmakonazorat va gospital ta’minot',
      en: 'Pharmacovigilance & Hospital Supply',
    },
    description: {
      ru: 'Круглосуточный контроль качества и безопасности на каждом этапе — от выбора производителя до стационара и аптеки, сопровождение госпитальных закупок.',
      uz: 'Ishlab chiqaruvchini tanlashdan shifoxona va dorixonagacha har bir bosqichda sifat hamda xavfsizlik nazorati (GVP).',
      en: 'End-to-end GVP safety monitoring and quality control at every stage from manufacturer selection to hospital and pharmacy.',
    },
    deliverables: {
      ru: ['Локальное контактное лицо по GVP (QPPV)', 'Мониторинг безопасности 24/7', 'Поставки в стационары и реанимации'],
      uz: ['GVP bo‘yicha mahalliy mas’ul shaxs (QPPV)', '24/7 xavfsizlik monitoringi', 'Shifoxona va reanimatsiya ta’minoti'],
      en: ['Dedicated local QPPV safety officer', '24/7 pharmacovigilance monitoring', 'Hospital & ICU tender supply'],
    },
    metric: {
      ru: '6 профильных субрендов холдинга',
      uz: 'Xoldingning 6 ta sub-brendi',
      en: '6 specialized holding sub-brands',
    },
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'research',
    type: 'research',
    title: {
      ru: 'Исследования и биоэквивалентность',
      uz: 'Tadqiqotlar va bioekvivalentlik',
      en: 'Research & Bioequivalence Studies',
    },
    subtitle: {
      ru: 'Последние исследовательские статьи, данные фармакокинетики и досье биоэквивалентности препаратов портфеля INSO Group.',
      uz: 'INSO Group portfelidagi dori vositalarining farmakokinetikasi va bioekvivalentlik ma’lumotlari.',
      en: 'Latest pharmacokinetic data, stability profiles, and bioequivalence dossiers across the INSO Group portfolio.',
    },
    articlesCount: 42,
    latestTopic: {
      ru: 'Целевая доставка микронутриентов по технологии Vitaprotein® (Greenwell) и кардиометаболическая поддержка (Крефос / Дифоскор).',
      uz: 'Vitaprotein® (Greenwell) maqsadli yetkazish texnologiyasi va kardiometabolik terapiya sharhi.',
      en: 'Targeted micronutrient delivery via Vitaprotein® (Greenwell) and cardiometabolic cytoprotection (Krefos / Difoskor).',
    },
    date: 'Ноябрь 2026',
    summary: {
      ru: 'Клинико-фармакологический обзор эффективности флагманских препаратов субрендов INSO Inom, HB, LPS, Greenwell и Neues Leben в стационарной и амбулаторной практике.',
      uz: 'INSO Inom, HB, LPS, Greenwell va Neues Leben sub-brendlari flagman preparatlarining klinik samaradorligi tahlili.',
      en: 'Clinical pharmacology review of flagship medicines across INSO Inom, HB, LPS, Greenwell, and Neues Leben in hospital and outpatient care.',
    },
  },
  {
    id: 'clinical',
    type: 'clinical',
    title: {
      ru: 'Клинические обзоры и протоколы',
      uz: 'Klinik sharhlar va protokollar',
      en: 'Clinical Reviews & Treatment Protocols',
    },
    subtitle: {
      ru: 'Актуальные клинические случаи, алгоритмы терапии и междисциплинарные рекомендации для практикующих врачей здравоохранения.',
      uz: 'Amaliyotchi shifokorlar uchun klinik holatlar, terapiya algoritmlari va tavsiyalar.',
      en: 'Evidence-based clinical case studies, therapeutic algorithms, and multidisciplinary guidelines for physicians.',
    },
    articlesCount: 68,
    latestTopic: {
      ru: 'Госпитальная нейропротекция и противоотечная терапия (Креатон-Био / Вазолизин) в первые 24 часа ишемического инсульта и ЧМТ.',
      uz: 'Ishemik insultning dastlabki 24 soatida neyroprotektiv va shishga qarshi terapiya (Kreaton-Bio / Vazolizin).',
      en: 'Hospital neuroprotective and anti-edematous therapy (Kreaton-Bio / Vazolizin) within 24 hours of acute stroke and TBI.',
    },
    date: 'Ноябрь 2026',
    summary: {
      ru: 'Анализ 310 клинических случаев показал ускорение восстановления когнитивных и моторных функций по шкале NIHSS на 28% к 30-му дню терапии.',
      uz: '310 ta klinik holat tahlili terapiyaning 30-kuniga kelib NIHSS shkalasi bo‘yicha tiklanishning 28% tezlashishini ko‘rsatdi.',
      en: 'Evaluation of 310 patient cases demonstrated a 28% faster improvement on the NIHSS motor and cognitive recovery scale by Day 30.',
    },
  },
  {
    id: 'education',
    type: 'education',
    title: {
      ru: 'Образование и фармшколы',
      uz: 'Ta’lim va farmatsevtik seminarlar',
      en: 'Medical Education & Pharma Academy',
    },
    subtitle: {
      ru: 'Образовательные модули, вебинары для провизоров и врачей, а также курсы по стандартам GDP/GMP и фармаконадзору.',
      uz: 'Provizorlar va shifokorlar uchun vebinarlar, GDP/GMP standartlari va farmakonazorat bo‘yicha o‘quv modullari.',
      en: 'Continuing medical education modules, pharmacist training webinars, and GxP / Pharmacovigilance certification workshops.',
    },
    articlesCount: 29,
    latestTopic: {
      ru: 'Практический семинар: Управление холодовой цепью (+2...+8 °C) на GDP-складе 10 000 м² и региональная логистика в 13 филиалах.',
      uz: 'Amaliy seminar: 10 000 m² GDP-omborda sovuqlik zanjirini (+2...+8 °C) boshqarish va 13 ta hududiy ofis logistikasi.',
      en: 'Workshop: Cold-chain integrity (+2...+8 °C) across our 10,000 m² GDP warehouse and 13 regional branches.',
    },
    date: 'Ноябрь 2026',
    summary: {
      ru: 'Сертифицированный курс для специалистов по качеству и заведующих аптечными складами с разбором реальных кейсов термокартирования склада 10 000 м².',
      uz: 'Sifat bo‘yicha mutaxassislar va ombor mudirlari uchun 10 000 m² GDP-ombor keyslari asosida sertifikatlangan kurs.',
      en: 'Certified training module for QA directors and warehouse managers featuring real thermal-mapping protocols from our 10,000 m² GDP facility.',
    },
  },
];

export interface FAQItem {
  id: string;
  category: {
    ru: string;
    uz: string;
    en: string;
  };
  question: {
    ru: string;
    uz: string;
    en: string;
  };
  answer: {
    ru: string;
    uz: string;
    en: string;
  };
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-holding-subbrands',
    category: {
      ru: 'Структура холдинга',
      uz: 'Xolding tuzilmasi',
      en: 'Holding Structure',
    },
    question: {
      ru: 'Какие субренды входят в INSO Group и как распределены направления?',
      uz: 'INSO Group tarkibiga qaysi sub-brendlar kiradi va yoʻnalishlar qanday taqsimlangan?',
      en: 'Which sub-brands belong to INSO Group and how are business lines structured?',
    },
    answer: {
      ru: 'В холдинг INSO Group входят шесть профильных субрендов, закрывающих весь путь от производителя до пациента: INSO Inom (21 позиция для стационаров и аптек + линейка БАД), INSO Health Care Business / HB (19 препаратов кардионеврологии и парентерального питания), Life Pharm Systems / LPS (10 госпитальных препаратов), Greenwell (13 БАДов из США с технологией Vitaprotein®), Neues Leben / NL (прямая GDP-дистрибуция, склад 10 000 м² и 13 офисов) и INSO Service (поиск молекул, регистрация и консалтинг под ключ).',
      uz: 'INSO Group xoldingi oltita sub-brendni birlashtiradi: INSO Inom (21 pozitsiya), INSO Health Care Business / HB (19 preparat), Life Pharm Systems / LPS (10 shifoxona preparati), Greenwell (Vitaprotein® texnologiyali 13 ta AQSh BFQ), Neues Leben / NL (10 000 m² GDP ombor va 13 ta hududiy ofis) hamda INSO Service (molekulalarni izlash va roʻyxatdan oʻtkazish).',
      en: 'INSO Group unites six specialized sub-brands covering the entire journey from manufacturer to patient: INSO Inom (21 hospital/retail SKUs & supplements), INSO Health Care Business / HB (19 cardio-neurology & parenteral nutrition SKUs), Life Pharm Systems / LPS (10 hospital/ICU medicines), Greenwell (13 US supplements with Vitaprotein® technology), Neues Leben / NL (10,000 m² GDP warehouse & 13 regional offices), and INSO Service (molecule sourcing & turnkey registration).',
    },
  },
  {
    id: 'faq-registration',
    category: {
      ru: 'INSO Service · Регистрация',
      uz: 'INSO Service · Ro‘yxatdan o‘tkazish',
      en: 'INSO Service · Registration',
    },
    question: {
      ru: 'Кто в холдинге отвечает за поиск молекул и регистрацию препаратов под ключ?',
      uz: 'Xoldingda molekula topish va preparatlarni ro‘yxatdan o‘tkazish uchun kim javob beradi?',
      en: 'How does INSO Service handle molecule sourcing and turnkey registration in Uzbekistan?',
    },
    answer: {
      ru: 'Сервисное направление представляет INSO Service (в кооперации с регуляторной экспертизой Neues Leben): мы сами находим перспективные молекулы у 25+ заводов из 6 стран (Индия, Китай, Германия, Польша, Южная Корея, Узбекистан), оформляем CTD-досье, проводим регистрацию в Минздраве РУз и передаём партнёрам готовый к продажам продукт.',
      uz: 'INSO Service molekulalarni topadi, barcha CTD hujjatlari va roʻyxatdan oʻtkazishni oʻzi rasmiylashtiradi hamda hamkorlarga Oʻzbekiston bozoriga tayyor mahsulotni taqdim etadi.',
      en: 'INSO Service sources high-potential molecules across 25+ manufacturers in 6 countries, compiles CTD dossiers, manages regulatory approval in Uzbekistan, and delivers a market-ready product to partners.',
    },
  },
  {
    id: 'faq-gdp-coldchain',
    category: {
      ru: 'GDP-логистика (10 000 м²)',
      uz: 'GDP-logistika (10 000 m²)',
      en: 'GDP Logistics (10,000 m²)',
    },
    question: {
      ru: 'Как обеспечивается хранение на складе 10 000 м² и доставка через 13 региональных офисов?',
      uz: '10 000 m² GDP-omborda saqlash va 13 ta hududiy ofis orqali yetkazib berish qanday ta’minlanadi?',
      en: 'How do you maintain GDP storage across 10,000 m² and distribute through 13 regional offices?',
    },
    answer: {
      ru: 'Дистрибуционный контур холдинга располагает складским комплексом 10 000 м² по стандартам GDP с круглосуточным мониторингом температуры (+2…+8 °C и +15…+25 °C), собственным рефрижераторным автопарком и 13 региональными офисами, что гарантирует быструю и надёжную доставку от производителя до аптек и стационаров по всему Узбекистану.',
      uz: 'GDP standartlariga mos 10 000 m² ombor majmuasi, +2…+8 °C sovuqlik zanjiri, maxsus refrijerator avtoparki va 13 ta hududiy ofis preparatlarni ishlab chiqaruvchidan bemorgacha ishonchli yetkazishni kafolatlaydi.',
      en: 'Our distribution backbone features a 10,000 m² GDP-compliant warehouse with 24/7 thermal telemetry (+2…+8 °C and +15…+25 °C), a proprietary refrigerated fleet, and 13 regional offices across Uzbekistan.',
    },
  },
  {
    id: 'faq-wholesale',
    category: {
      ru: 'Партнёрство и прайс-лист',
      uz: 'Hamkorlik va prays-list',
      en: 'Partnership & Wholesale',
    },
    question: {
      ru: 'Как фармпроизводителям, аптечным сетям и клиникам начать сотрудничество с INSO Group?',
      uz: 'Ishlab chiqaruvchilar, dorixonalar va klinikalar INSO Group bilan qanday hamkorlik boshlashi mumkin?',
      en: 'How can manufacturers, pharmacy chains, and hospitals partner with INSO Group?',
    },
    answer: {
      ru: 'Нажмите кнопку «Обсудить сотрудничество» на главном экране или оставьте заявку в форме обратной связи внизу страницы. Мы свяжемся с вами в течение 2 рабочих часов, чтобы обсудить дистрибуцию, промоцию медицинскими представителями, регистрацию новых молекул или актуальный оптовый прайс-лист по любому из 6 субрендов.',
      uz: 'Bosh ekrandagi «Hamkorlikni muhokama qilish» tugmasini bosing yoki aloqa formasi orqali murojaat qoldiring. Mutaxassislarimiz distribyutsiya, targʻibot yoki roʻyxatdan oʻtkazish boʻyicha 2 ish soati ichida bogʻlanadi.',
      en: 'Click "Discuss a partnership" in the hero section or submit an inquiry via our contact form. Our leadership and commercial team will respond within 2 business hours with a tailored roadmap or wholesale catalog.',
    },
  },
  {
    id: 'faq-values-culture',
    category: {
      ru: 'Ценности и карьера',
      uz: 'Qadriyatlar va karyera',
      en: 'Values & Careers',
    },
    question: {
      ru: 'На каких принципах строится работа с партнёрами и корпоративная культура в INSO Group?',
      uz: 'INSO Group-da hamkorlar bilan ishlash va korporativ madaniyat qanday tamoyillarga asoslanadi?',
      en: 'What core values guide partner relations and workplace culture at INSO Group?',
    },
    answer: {
      ru: 'Пять ценностей холдинга: «Ценим людей», «Держим курс», «Оправдываем доверие», «Опираемся на факты» и «Доводим до результата». Качество, безопасность препаратов и ответственность перед пациентами всегда остаются главным приоритетом.',
      uz: 'Xoldingning beshta qadriyati: «Insonlarni qadrlaymiz», «Yoʻnalishni aniq tutamiz», «Ishonchni oqlaymiz», «Dalillarga tayanamiz» va «Natijagacha yetkazamiz». Sifat, xavfsizlik va bemorlar oldidagi masʼuliyat doimo ustuvor.',
      en: 'Our five core values are: "We value people," "We stay on course," "We earn and keep trust," "We rely on facts," and "We deliver results." Medicine quality, patient safety, and ethics always remain our top priority.',
    },
  },
];
