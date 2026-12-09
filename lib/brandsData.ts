import type { Language, SubbrandId } from '@/lib/insopharm-data';

export type BrandSceneMode = 'organ-focus' | 'full-body-vitality' | 'logistics-map';

export type OrganTarget =
  | 'lungs-gi'
  | 'stomach-gi'
  | 'heart-vessels'
  | 'brain-cns'
  | 'blood-hematology'
  | 'muscles-motor'
  | 'vitality'
  | 'systemic-gmp';

export type BrandTileIconKey =
  | 'therapy'
  | 'liver-gi'
  | 'pharmacy'
  | 'cardio'
  | 'neuro'
  | 'parenteral'
  | 'brain'
  | 'icu'
  | 'infusion'
  | 'immunity'
  | 'energy'
  | 'vitaprotein'
  | 'factory'
  | 'qc'
  | 'localization'
  | 'warehouse'
  | 'cold-chain'
  | 'ctd';

export interface BrandMicroTile {
  id?: string;
  icon: BrandTileIconKey;
  label: Record<Language, string>;
}

export interface BrandFeaturedDrug {
  id: string;
  categoryKey: string;
  name: Record<Language, string>;
  organLabel: Record<Language, string>;
  priceWithVat: string;
  image: string;
  targetOrgan: OrganTarget;
  callout: Record<Language, string>;
}

export interface BrandShowcaseItem {
  id: SubbrandId;
  index: string;
  name: string;
  tag: Record<Language, string>;
  description: Record<Language, string>;
  /** Optional editable metadata for manufacturing / therapeutic focus (e.g. Neues Leben) */
  nosologies?: Record<Language, string>;
  /** Optional interactive drugs displayed on stage (e.g. Life Pharm Systems) */
  featuredDrugs?: BrandFeaturedDrug[];
  tiles: BrandMicroTile[];
  ctaLabel: Record<Language, string>;
  href: string;
  /** Visual Stage configuration */
  sceneMode: BrandSceneMode;
  targetOrgan?: OrganTarget;
  stageImage?: string;
  accentColor: string;
  glowColor: string;
  callout: Record<Language, string>;
  miniCardTitle: Record<Language, string>;
  miniCardImage: string;
}

export const BRANDS_SHOWCASE: BrandShowcaseItem[] = [
  {
    id: 'inom',
    index: '01',
    name: 'INSO Inom',
    tag: {
      ru: 'АПТЕЧНЫЙ ПОРТФЕЛЬ',
      uz: 'DORIXONA PORTFELI',
      en: 'PHARMACY PORTFOLIO',
      zh: '药房终端管线',
    },
    description: {
      ru: 'Производитель рецептурных, безрецептурных препаратов и нутрицевтиков для повседневной терапии и профилактики.',
      uz: 'Kundalik terapiya va profilaktika uchun retseptli, retseptsiz dori vositalari hamda nutritsevtiklar.',
      en: 'Prescription and OTC medicines alongside daily nutraceuticals for therapy and preventive healthcare.',
      zh: '面向日常临床治疗与预防保健的处方药、非处方药及专业营养素产品组合。',
    },
    tiles: [
      {
        icon: 'therapy',
        label: { ru: 'Терапия', uz: 'Terapiya', en: 'Therapy', zh: '基础治疗' },
      },
      {
        icon: 'liver-gi',
        label: { ru: 'ЖКТ и печень', uz: 'Oshqozon-ichak', en: 'GI & Liver', zh: '消化与护肝' },
      },
      {
        icon: 'pharmacy',
        label: { ru: 'Аптечный портфель', uz: 'Dorixona portfeli', en: 'Retail Rx / OTC', zh: '零售药房线' },
      },
    ],
    ctaLabel: {
      ru: 'Каталог бренда',
      uz: 'Brend katalogi',
      en: 'Brand catalog',
      zh: '品牌产品目录',
    },
    href: '/portfolio?subbrand=inom',
    sceneMode: 'organ-focus',
    targetOrgan: 'lungs-gi',
    accentColor: '#67E8F9',
    glowColor: 'rgba(103, 232, 249, 0.24)',
    callout: {
      ru: 'ТЕРАПИЯ И ПРОФИЛАКТИКА',
      uz: 'TERAPIYA VA PROFILAKTIKA',
      en: 'THERAPY & PREVENTION',
      zh: '呼吸与消化道治疗',
    },
    miniCardTitle: {
      ru: 'INSO Inom',
      uz: 'INSO Inom',
      en: 'INSO Inom',
      zh: 'INSO Inom',
    },
    miniCardImage: '/assets/pharma/brands/photo_3_2026-12-04_14-43-42.jpg',
  },
  {
    id: 'hb',
    index: '02',
    name: 'INSO Health Care Business',
    tag: {
      ru: 'КАРДИОЛОГИЯ И НЕВРОЛОГИЯ',
      uz: 'KARDIONEVROLOGIYA',
      en: 'CARDIO & NEUROLOGY',
      zh: '心脑血管与神内',
    },
    description: {
      ru: 'Производитель оригинальных препаратов для кардиологии, неврологии и парентерального питания.',
      uz: 'Kardiologiya, nevrologiya va parenteral oziqlantirish uchun original preparatlar.',
      en: 'Original formulations for cardiology, neurology, and clinical parenteral nutrition.',
      zh: '专注于心血管、神经内科及临床肠外营养治疗的原研创新制剂。',
    },
    tiles: [
      {
        icon: 'cardio',
        label: { ru: 'Кардиология', uz: 'Kardiologiya', en: 'Cardiology', zh: '心血管科' },
      },
      {
        icon: 'neuro',
        label: { ru: 'Неврология', uz: 'Nevrologiya', en: 'Neurology', zh: '神经内科' },
      },
      {
        icon: 'parenteral',
        label: {
          ru: 'Парентеральное питание',
          uz: 'Parenteral oziqlanish',
          en: 'Parenteral Nutrition',
          zh: '肠外营养',
        },
      },
    ],
    ctaLabel: {
      ru: 'Каталог бренда',
      uz: 'Brend katalogi',
      en: 'Brand catalog',
      zh: '品牌产品目录',
    },
    href: '/portfolio?subbrand=hb',
    sceneMode: 'organ-focus',
    targetOrgan: 'heart-vessels',
    accentColor: '#7DD3FC',
    glowColor: 'rgba(56, 189, 248, 0.26)',
    callout: {
      ru: 'КАРДИОЛОГИЯ · СОСУДЫ',
      uz: 'KARDIOLOGIYA · QON TOMIRLAR',
      en: 'CARDIOLOGY · VASCULAR',
      zh: '心血管与血管系统',
    },
    miniCardTitle: {
      ru: 'INSO HB',
      uz: 'INSO HB',
      en: 'INSO HB',
      zh: 'INSO HB',
    },
    miniCardImage: '/assets/pharma/brands/photo_4_2026-12-04_14-43-42.jpg',
  },
  {
    id: 'lps',
    index: '03',
    name: 'Life Pharm Systems',
    tag: {
      ru: 'ГОСПИТАЛЬНЫЙ СЕГМЕНТ',
      uz: 'GOSPITAL SEGMENT',
      en: 'HOSPITAL SEGMENT',
      zh: '医院重症板块',
    },
    description: {
      ru: 'Госпитальный портфель: инфузионные растворы, антибиотики и нейропротекторы для стационаров и отделений реанимации.',
      uz: 'Shifoxonalar va reanimatsiya boʻlimlari uchun infuzion eritmalar, antibiotiklar va neyroprotektorlar.',
      en: 'Hospital portfolio: infusion solutions, antibiotics, and neuroprotectors for clinics and intensive care units.',
      zh: '面向住院部与重症监护室的注射剂、高等级抗生素及神经保护制剂体系。',
    },
    tiles: [
      {
        id: 'neuro',
        icon: 'brain',
        label: { ru: 'Мозг и нервы', uz: 'Miya va nervlar', en: 'Brain & Nerves', zh: '脑部与神经' },
      },
      {
        id: 'cardio',
        icon: 'cardio',
        label: { ru: 'Сердце и сосуды', uz: 'Yurak va tomirlar', en: 'Heart & Vessels', zh: '心脏与血管' },
      },
      {
        id: 'gi-blood',
        icon: 'infusion',
        label: { ru: 'ЖКТ и кровь', uz: 'Oshqozon va qon', en: 'GI & Blood', zh: '胃肠与造血' },
      },
      {
        id: 'antibio',
        icon: 'icu',
        label: { ru: 'Антибиотики', uz: 'Antibiotiklar', en: 'Antibiotics', zh: '抗感染' },
      },
    ],
    ctaLabel: {
      ru: 'Каталог бренда',
      uz: 'Brend katalogi',
      en: 'Brand catalog',
      zh: '品牌产品目录',
    },
    href: '/portfolio?subbrand=lps',
    sceneMode: 'organ-focus',
    targetOrgan: 'brain-cns',
    accentColor: '#93C5FD',
    glowColor: 'rgba(96, 165, 250, 0.28)',
    callout: {
      ru: 'НЕЙРОПРОТЕКЦИЯ · ЦНС',
      uz: 'NEYROPROTEKSIYA · MNS',
      en: 'NEUROPROTECTION · CNS',
      zh: '中枢神经保护 · CNS',
    },
    miniCardTitle: {
      ru: 'Зинцинат · 88 704 сум',
      uz: 'Zinsinat · 88 704 soʻm',
      en: 'Zinsinat · 88,704 UZS',
      zh: 'Zinsinat · 88,704 UZS',
    },
    miniCardImage: '/photos/lps/zinsinat.webp',
    featuredDrugs: [
      {
        id: 'zinsinat-lps',
        categoryKey: 'neuro',
        name: { ru: 'Зинцинат', uz: 'Zinsinat', en: 'Zinsinat', zh: 'Zinsinat' },
        organLabel: { ru: 'Мозг · ЦНС', uz: 'Bosh miya', en: 'Brain', zh: '脑部' },
        priceWithVat: '88 704 сум',
        image: '/photos/lps/zinsinat.webp',
        targetOrgan: 'brain-cns',
        callout: {
          ru: 'НЕЙРОПРОТЕКЦИЯ · ЦНС',
          uz: 'NEYROPROTEKSIYA · MNS',
          en: 'NEUROPROTECTION · CNS',
          zh: '中枢神经保护 · CNS',
        },
      },
      {
        id: 'a-lizin-lps',
        categoryKey: 'neuro',
        name: { ru: 'А-Лизин', uz: 'A-Lizin', en: 'A-Lysine', zh: 'A-Lizin' },
        organLabel: { ru: 'Мозг · Сосуды', uz: 'Bosh miya', en: 'Brain · Vessels', zh: '脑血管' },
        priceWithVat: '134 400 сум',
        image: '/photos/lps/a-lizin.webp',
        targetOrgan: 'brain-cns',
        callout: {
          ru: 'МОЗГ · ПРОТИВООТЁЧНАЯ',
          uz: 'MIYA · SHISHGA QARSHI',
          en: 'CEREBRAL ANTI-EDEMA',
          zh: '脑水肿与脑血管保护',
        },
      },
      {
        id: 'midokazon-lps',
        categoryKey: 'neuro',
        name: { ru: 'Мидоказон', uz: 'Midokazon', en: 'Midocazon', zh: 'Midokazon' },
        organLabel: { ru: 'Мышцы', uz: 'Muskullar', en: 'Muscles', zh: '肌肉' },
        priceWithVat: '77 501 сум',
        image: '/photos/lps/midokazon.webp',
        targetOrgan: 'muscles-motor',
        callout: {
          ru: 'МЫШЕЧНЫЙ ТОНУС · НЕРВЫ',
          uz: 'MUSKULLAR · NERV TIZIMI',
          en: 'MUSCLE RELAXATION · CNS',
          zh: '中枢性肌肉松弛与神经镇痛',
        },
      },
      {
        id: 'kreaton-bio-lps',
        categoryKey: 'cardio',
        name: { ru: 'Креатон-Био', uz: 'Kreaton-Bio', en: 'Kreaton-Bio', zh: 'Kreaton-Bio' },
        organLabel: { ru: 'Сердце', uz: 'Yurak', en: 'Heart', zh: '心脏' },
        priceWithVat: '145 868 сум',
        image: '/photos/lps/kreaton.webp',
        targetOrgan: 'heart-vessels',
        callout: {
          ru: 'КАРДИОПРОТЕКЦИЯ · СЕРДЦЕ',
          uz: 'KARDIOPROTEKSIYA · YURAK',
          en: 'CARDIOPROTECTION · HEART',
          zh: '心肌能量代谢保护',
        },
      },
      {
        id: 'largivit-lps',
        categoryKey: 'cardio',
        name: { ru: 'Ларгивит', uz: 'Largivit', en: 'Largivit', zh: 'Largivit' },
        organLabel: { ru: 'Сосуды', uz: 'Qon-tomir', en: 'Vessels', zh: '血管' },
        priceWithVat: '64 798 сум',
        image: '/photos/lps/largivit.webp',
        targetOrgan: 'heart-vessels',
        callout: {
          ru: 'СОСУДЫ · КРОВООБРАЩЕНИЕ',
          uz: 'QON-TOMIR · AYLANISH',
          en: 'VASCULAR PERFUSION',
          zh: '血管舒张与循环保护',
        },
      },
      {
        id: 'vivanarin-lps',
        categoryKey: 'cardio',
        name: { ru: 'Виванарин', uz: 'Vivanarin', en: 'Vivanarin', zh: 'Vivanarin' },
        organLabel: { ru: 'Сосуды · Сердце', uz: 'Tomirlar', en: 'Vascular', zh: '心脑血管' },
        priceWithVat: '69 440 сум',
        image: '/photos/lps/vivanarin.webp',
        targetOrgan: 'heart-vessels',
        callout: {
          ru: 'СОСУДЫ · ЭНЕРГИЯ МИОКАРДА',
          uz: 'TOMIRLAR · MIOKARD ENERGIYASI',
          en: 'VASCULAR & MYOCARDIAL CARE',
          zh: '血管微循环与心肌供能',
        },
      },
      {
        id: 'kontrisel-lps',
        categoryKey: 'gi-blood',
        name: { ru: 'Контрисел', uz: 'Kontrisel', en: 'Kontrisel', zh: 'Kontrisel' },
        organLabel: { ru: 'Желудок · ЖКТ', uz: 'Oshqozon', en: 'Stomach · GI', zh: '胃肠道' },
        priceWithVat: '341 466 сум',
        image: '/photos/lps/kontrisel.webp',
        targetOrgan: 'stomach-gi',
        callout: {
          ru: 'ГАСТРО · ПАНКРЕАТОПРОТЕКЦИЯ',
          uz: 'GASTRO · OSHQOZON',
          en: 'GI & PANCREATIC CARE',
          zh: '消化与胰腺保护',
        },
      },
      {
        id: 'sidera-lps',
        categoryKey: 'gi-blood',
        name: { ru: 'Сидера', uz: 'Sidera', en: 'Sidera', zh: 'Sidera' },
        organLabel: { ru: 'Кровь', uz: 'Qon', en: 'Blood', zh: '造血' },
        priceWithVat: '193 200 сум',
        image: '/photos/lps/sidera.jpg',
        targetOrgan: 'blood-hematology',
        callout: {
          ru: 'КРОВЕТВОРЕНИЕ · ЖЕЛЕЗО (III)',
          uz: 'QON KOʻPAYTIRISH · TEMIR',
          en: 'HEMATOLOGY · IRON (III)',
          zh: '血红蛋白合成 · 补铁',
        },
      },
      {
        id: 'reovelin-lps',
        categoryKey: 'gi-blood',
        name: { ru: 'Реовелин', uz: 'Reovelin', en: 'Reovelin', zh: 'Reovelin' },
        organLabel: { ru: 'Метаболизм', uz: 'Modda almashinuvi', en: 'Metabolism', zh: '代谢' },
        priceWithVat: '49 500 сум',
        image: '/photos/lps/reovelin.webp',
        targetOrgan: 'lungs-gi',
        callout: {
          ru: 'ОБМЕН ВЕЩЕСТВ · ИНФУЗИИ',
          uz: 'MODDA ALMASHINUVI',
          en: 'METABOLIC & RHEOLOGIC INFUSION',
          zh: '机体代谢与微循环支持',
        },
      },
      {
        id: 'ceftribaktam-lps',
        categoryKey: 'antibio',
        name: { ru: 'Цефтрибактам', uz: 'Seftribaktam', en: 'Ceftribactam', zh: 'Ceftribactam' },
        organLabel: { ru: 'Антибиотик', uz: 'Antibiotik', en: 'Antibiotic', zh: '抗感染' },
        priceWithVat: '24 809 сум',
        image: '/photos/lps/seftrobaktam.webp',
        targetOrgan: 'systemic-gmp',
        callout: {
          ru: 'ГОСПИТАЛЬНЫЙ АНТИБИОТИК',
          uz: 'GOSPITAL ANTIBIOTIK',
          en: 'HOSPITAL ANTIBACTERIAL',
          zh: '院内广谱抗感染方案',
        },
      },
    ],
  },
  {
    id: 'greenwell',
    index: '04',
    name: 'Greenwell',
    tag: {
      ru: 'БАДЫ И НУТРИЦЕВТИКА',
      uz: 'BFQ VA NUTRITSEVTIKA',
      en: 'SUPPLEMENTS & NUTRA',
      zh: '膳食营养补充剂',
    },
    description: {
      ru: 'Премиальная американская линейка биологически активных добавок с технологией Vitaprotein® для ежедневной поддержки организма.',
      uz: 'Organizmni kundalik qoʻllab-quvvatlash uchun Vitaprotein® texnologiyasiga ega AQShning premium BFQ liniyasi.',
      en: 'Premium US dietary supplement line with Vitaprotein® targeted absorption technology for everyday vitality.',
      zh: '源自美国、采用Vitaprotein®专利靶向吸收技术的高端膳食营养补充剂系列。',
    },
    tiles: [
      {
        icon: 'immunity',
        label: { ru: 'Иммунитет', uz: 'Immunitet', en: 'Immunity', zh: '免疫防护' },
      },
      {
        icon: 'energy',
        label: { ru: 'Энергия и тонус', uz: 'Energiya va tonus', en: 'Energy & Tone', zh: '活力代谢' },
      },
      {
        icon: 'vitaprotein',
        label: { ru: 'Vitaprotein®', uz: 'Vitaprotein®', en: 'Vitaprotein®', zh: 'Vitaprotein®' },
      },
    ],
    ctaLabel: {
      ru: 'Каталог бренда',
      uz: 'Brend katalogi',
      en: 'Brand catalog',
      zh: '品牌产品目录',
    },
    href: '/portfolio?subbrand=greenwell',
    sceneMode: 'full-body-vitality',
    targetOrgan: 'vitality',
    accentColor: '#5FCBA8',
    glowColor: 'rgba(245, 196, 81, 0.26)',
    callout: {
      ru: 'ОБЩИЙ ИММУНИТЕТ · VITAPROTEIN®',
      uz: 'UMUMIY IMMUNITET · VITAPROTEIN®',
      en: 'SYSTEMIC IMMUNITY · VITAPROTEIN®',
      zh: '全身免疫支持 · VITAPROTEIN®',
    },
    miniCardTitle: {
      ru: 'Greenwell · Vitamin C + Rosehip',
      uz: 'Greenwell · Vitamin C + Rosehip',
      en: 'Greenwell · Vitamin C + Rosehip',
      zh: 'Greenwell · Vitamin C + Rosehip',
    },
    miniCardImage: '/assets/pharma/brands/photo_1_2026-12-04_14-43-42.jpg',
  },
  {
    id: 'nl',
    index: '05',
    name: 'Neues Leben',
    tag: {
      ru: 'ПРОИЗВОДСТВО ЛЕКАРСТВ',
      uz: 'DORI ISHLAB CHIQARISH',
      en: 'PHARMA MANUFACTURING',
      zh: '本土化医药制造',
    },
    description: {
      ru: 'Собственное фармацевтическое производство: локализованный выпуск препаратов с полным циклом контроля качества по стандарту GMP.',
      uz: 'Xususiy farmatsevtika ishlab chiqarishi: GMP standartlari boʻyicha toʻliq sifat nazoratiga ega mahalliy ishlab chiqarish.',
      en: 'Proprietary pharmaceutical manufacturing with localized production and full-cycle GMP quality assurance.',
      zh: '自有现代化医药生产基地，全面按照GMP国际质量标准实施本土化合规制造与质控。',
    },
    nosologies: {
      ru: 'Кардиология, неврология и сосудистая терапия',
      uz: 'Kardiologiya, nevrologiya va qon-tomir terapiyasi',
      en: 'Cardiology, neurology, and vascular therapy',
      zh: '心血管、神经系统及血管治疗领域',
    },
    tiles: [
      {
        icon: 'factory',
        label: {
          ru: 'Собственное производство',
          uz: 'Xususiy ishlab chiqarish',
          en: 'Own Manufacturing',
          zh: '自有生产基地',
        },
      },
      {
        icon: 'qc',
        label: { ru: 'Контроль качества', uz: 'Sifat nazorati', en: 'Quality Control', zh: '严格质量控制' },
      },
      {
        icon: 'localization',
        label: { ru: 'Локализация', uz: 'Mahalliylashtirish', en: 'Localization', zh: '本地化生产' },
      },
    ],
    ctaLabel: {
      ru: 'Каталог бренда',
      uz: 'Brend katalogi',
      en: 'Brand catalog',
      zh: '品牌产品目录',
    },
    href: '/portfolio?subbrand=nl',
    sceneMode: 'organ-focus',
    targetOrgan: 'systemic-gmp',
    accentColor: '#9FB3CC',
    glowColor: 'rgba(129, 140, 248, 0.26)',
    callout: {
      ru: 'ФАРМПРОИЗВОДСТВО · GMP',
      uz: 'FARMATSEVTIKA ISHLAB CHIQARISH · GMP',
      en: 'PHARMA MANUFACTURING · GMP',
      zh: 'GMP 药品制造标准',
    },
    miniCardTitle: {
      ru: 'Neues Leben',
      uz: 'Neues Leben',
      en: 'Neues Leben',
      zh: 'Neues Leben',
    },
    miniCardImage: '/assets/pharma/brands/photo_5_2026-12-04_14-43-42.jpg',
  },
  {
    id: 'service',
    index: '06',
    name: 'INSO Service',
    tag: {
      ru: 'ЛОГИСТИКА И РЕГИСТРАЦИЯ',
      uz: 'LOGISTIKA VA REGISTRATSIYA',
      en: 'LOGISTICS & REGULATORY',
      zh: '冷链物流与注册准入',
    },
    description: {
      ru: 'Регистрация лекарственных средств по формату CTD, GDP-складирование и доставка с контролем холодовой цепи по всему Узбекистану.',
      uz: 'Dori vositalarini CTD formatida roʻyxatdan oʻtkazish, GDP-ombor va butun Oʻzbekiston boʻylab sovuqlik zanjiri yetkazib berish.',
      en: 'CTD regulatory registration, GDP warehousing, and validated cold-chain distribution across all regions of Uzbekistan.',
      zh: '提供CTD格式国家注册准入、GDP合规医药仓储及覆盖乌兹别克斯坦全境的全程冷链专线配送。',
    },
    tiles: [
      {
        icon: 'warehouse',
        label: { ru: 'GDP-склад', uz: 'GDP-ombor', en: 'GDP Hub', zh: 'GDP 医药仓' },
      },
      {
        icon: 'cold-chain',
        label: { ru: '+2…+8 °C', uz: '+2…+8 °C', en: '+2…+8 °C', zh: '+2…+8 °C' },
      },
      {
        icon: 'ctd',
        label: { ru: 'Регистрация CTD', uz: 'CTD registratsiya', en: 'CTD Filing', zh: 'CTD 注册申报' },
      },
    ],
    ctaLabel: {
      ru: 'Обсудить проект',
      uz: 'Loyihani muhokama qilish',
      en: 'Discuss project',
      zh: '洽谈合作项目',
    },
    href: 'mailto:registration@inso.uz',
    sceneMode: 'logistics-map',
    accentColor: '#67E8F9',
    glowColor: 'rgba(56, 189, 248, 0.28)',
    callout: {
      ru: 'ХОЛОДОВАЯ ЦЕПЬ · +2…+8\u00A0°C',
      uz: 'SOVUQLIK ZANJIRI · +2…+8\u00A0°C',
      en: 'COLD CHAIN · +2…+8\u00A0°C',
      zh: '全程冷链监控 · +2…+8\u00A0°C',
    },
    miniCardTitle: {
      ru: 'GDP-комплекс · Ташкент',
      uz: 'GDP-majmua · Toshkent',
      en: 'GDP Complex · Tashkent',
      zh: 'GDP 仓储枢纽 · 塔什干',
    },
    miniCardImage: '/assets/photos/gdp-pallet-amgv.jpg',
  },
];
