'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Atom,
  Brain,
  Building2,
  CheckCircle2,
  Droplets,
  Factory,
  FileCheck2,
  FlaskConical,
  Globe2,
  HeartPulse,
  PackageCheck,
  Search,
  ShieldCheck,
  Snowflake,
  Stethoscope,
  Store,
  Warehouse,
  X,
  Zap,
} from 'lucide-react';
import {
  BRANDS_SHOWCASE,
  type BrandTileIconKey,
} from '@/lib/brandsData';
import {
  PRODUCTS,
  SERVICES,
  SUBBRANDS,
  type Language,
  type ProductItem,
} from '@/lib/insopharm-data';
import InsoHeader from '@/components/InsoHeader';
import InsoFooter from '@/components/InsoFooter';
import InsoBrandStage from '@/components/InsoBrandStage';
import {
  BrandFeaturedDrugsRow,
  BrandTilesRow,
} from '@/components/InsoBusinessLines';

export type InternalBrandSlug = 'inom' | 'hb' | 'lps' | 'service';

interface BrandEditorialProfile {
  heroImage: string;
  overviewTitle: Record<Language, string>;
  overviewBody: Record<Language, string>;
  highlights: { label: Record<Language, string>; value: Record<Language, string> }[];
  partnerEmail: string;
}

const BRAND_PROFILES: Record<InternalBrandSlug, BrandEditorialProfile> = {
  inom: {
    heroImage: '/assets/pharma/brands/photo_3_2026-12-04_14-43-42.jpg',
    overviewTitle: {
      ru: 'Аптечный и клинический портфель для ежедневной практики',
      uz: 'Kundalik tibbiy amaliyot uchun dorixona va klinika portfeli',
      en: 'Retail & Clinical Portfolio for Everyday Medical Practice',
      zh: '面向日常门诊与临床治疗的零售及医疗制剂组合',
    },
    overviewBody: {
      ru: 'INSO Inom формирует портфель востребованных рецептурных (Rx), безрецептурных (OTC) препаратов и нутрицевтиков. Фокус подразделения — гепатология, гастроэнтерология, терапия и амбулаторная практика с промоцией через собственные медицинские команды в 14 регионах Узбекистана.',
      uz: 'INSO Inom talabgir retseptli (Rx), retseptsiz (OTC) dori vositalari hamda nutritsevtiklar portfelini shakllantirmoqda. Yoʻnalish gepatologiya, gastroenterologiya, terapiya va Oʻzbekistonning 14 ta hududida tizimli tibbiy targʻibotga qaratilgan.',
      en: 'INSO Inom is building a portfolio of high-demand Rx, OTC, and nutraceutical products across hepatology, gastroenterology, therapy, and outpatient care, backed by proprietary medical representative teams across all 14 regions of Uzbekistan.',
      zh: 'INSO Inom 正在构建涵盖处方药（Rx）、非处方药（OTC）与膳食营养素的临床组合，聚焦肝病、消化与日常门诊领域，并依托全国14个大区团队开展学术推广。',
    },
    highlights: [
      {
        label: { ru: 'Статус каталога', uz: 'Katalog holati', en: 'Catalog Status', zh: '目录状态' },
        value: { ru: 'Скоро в каталоге', uz: 'Tez kunda katalogda', en: 'Coming soon', zh: '即将上线' },
      },
      {
        label: { ru: 'Производство', uz: 'Ishlab chiqarish', en: 'Manufacturing', zh: '制造标准' },
        value: { ru: 'EU GMP & WHO GMP', uz: 'EU GMP va WHO GMP', en: 'EU GMP & WHO GMP', zh: 'EU & WHO GMP' },
      },
      {
        label: { ru: 'Охват', uz: 'Qamrov', en: 'Coverage', zh: '市场覆盖' },
        value: { ru: 'Ташкент и 14 регионов', uz: 'Toshkent va 14 hudud', en: 'Tashkent & 14 regions', zh: '塔什干及全国14区' },
      },
    ],
    partnerEmail: 'sales@inso.uz',
  },
  hb: {
    heroImage: '/assets/pharma/brands/photo_4_2026-12-04_14-43-42.jpg',
    overviewTitle: {
      ru: 'Кардионеврология, реанимация и парентеральное питание',
      uz: 'Kardionevrologiya, reanimatsiya va parenteral oziqlantirish',
      en: 'Cardio-Neurology, ICU & Parenteral Nutrition',
      zh: '心脑血管、重症监护与临床肠外营养板块',
    },
    overviewBody: {
      ru: 'INSO Health Care Business (HB) специализируется на оригинальных и высокотехнологичных госпитальных препаратах: метаболическая защита миокарда, нейропротекция, инфузионные L-аминокислоты для парентерального питания, общая анестезия и антибиотики резерва для стационаров страны.',
      uz: 'INSO Health Care Business (HB) shifoxonalar uchun yuqori texnologiyali preparatlarga ixtisoslashgan: miokardning metabolik himoyasi, neyroproteksiya, parenteral oziqlantirish uchun L-aminokislotalar, umumiy anesteziya va gospital antibiotiklar.',
      en: 'INSO Health Care Business (HB) focuses on specialized hospital formulations: myocardial metabolic protection, neuroprotection, parenteral L-amino acid nutrition, intravenous anaesthesia, and broad-spectrum inpatient antibiotics.',
      zh: 'INSO Health Care Business (HB) 专注于医院临床与重症专科领域，提供心肌能量代谢保护、神经保护、肠外营养氨基酸输液、静脉麻醉及院内抗感染核心药物。',
    },
    highlights: [
      {
        label: { ru: 'Статус каталога', uz: 'Katalog holati', en: 'Catalog Status', zh: '目录状态' },
        value: { ru: 'Скоро в каталоге', uz: 'Tez kunda katalogda', en: 'Coming soon', zh: '即将上线' },
      },
      {
        label: { ru: 'Фокус', uz: 'Yoʻnalish', en: 'Clinical Focus', zh: '核心领域' },
        value: { ru: 'Кардио · Нейро · ОРИТ', uz: 'Kardio · Neyro · Reanimatsiya', en: 'Cardio · Neuro · ICU', zh: '心内 · 神内 · 重症' },
      },
      {
        label: { ru: 'Поставки', uz: 'Yetkazib berish', en: 'Supply Chain', zh: '冷链配送' },
        value: { ru: 'GDP +2…+8 °C · 12–24 ч', uz: 'GDP +2…+8 °C · 12–24 soat', en: 'GDP +2…+8 °C · 12–24 h', zh: 'GDP冷链 · 12–24小时' },
      },
    ],
    partnerEmail: 'sales@inso.uz',
  },
  lps: {
    heroImage: '/photos/lps/kontrisel.webp',
    overviewTitle: {
      ru: 'Инфузионные решения и препараты критических состояний',
      uz: 'Infuzion eritmalar va kritik holatlar terapiyasi',
      en: 'Infusion Solutions & Critical-Care Formulations',
      zh: '重症监护注射剂与医院临床核心产品线',
    },
    overviewBody: {
      ru: 'Life Pharm Systems (LPS) — госпитальный портфель из 10 зарегистрированных препаратов и 1 позиции на этапе скорого запуска: кардиопротекторы, ингибиторы протеаз при панкреатите, нейропротекторы, госпитальные антибиотики, инфузионный L-аргинин, препараты железа (III) и миорелаксанты.',
      uz: 'Life Pharm Systems (LPS) — 10 ta roʻyxatdan oʻtgan preparat va 1 ta tez kunda qoʻshiladigan pozitsiyadan iborat gospital portfeli: kardioprotektorlar, pankreatitga qarshi proteaza ingibitorlari, neyroprotektorlar, antibiotiklar, L-arginin, temir (III) va miorelaksantlar.',
      en: 'Life Pharm Systems (LPS) offers a hospital portfolio of 10 active SKUs plus 1 upcoming launch: cardioprotectors, pancreatitis protease inhibitors, neuroprotectors, hospital antibiotics, IV L-arginine, ferric iron, and muscle relaxants.',
      zh: 'Life Pharm Systems (LPS) 现拥有10款在售住院制剂及1款即将上市产品，涵盖心肌保护、胰腺炎蛋白酶抑制剂、神经保护、院内抗感染、L-精氨酸及右旋糖酐铁注射液。',
    },
    highlights: [
      {
        label: { ru: 'Позиций в каталоге', uz: 'Katalogda', en: 'Catalog SKUs', zh: '目录品种' },
        value: { ru: '10 в наличии + 1 скоро', uz: '10 mavjud + 1 tez kunda', en: '10 active + 1 soon', zh: '10款在售 + 1款即将上市' },
      },
      {
        label: { ru: 'Производители', uz: 'Ishlab chiqaruvchilar', en: 'Manufacturers', zh: '合作产地' },
        value: { ru: 'Китай · Индия · Узбекистан', uz: 'Xitoy · Hindiston · Oʻzbekiston', en: 'China · India · Uzbekistan', zh: '中国 · 印度 · 乌兹别克斯坦' },
      },
      {
        label: { ru: 'Сегмент', uz: 'Segment', en: 'Segment', zh: '临床场景' },
        value: { ru: 'Стационары и ОРИТ', uz: 'Shifoxonalar va reanimatsiya', en: 'Hospitals & ICU', zh: '医院住院部及ICU' },
      },
    ],
    partnerEmail: 'sales@inso.uz',
  },
  service: {
    heroImage: '/assets/photos/gdp-pallet-amgv.jpg',
    overviewTitle: {
      ru: 'Регистрация CTD, консалтинг и GDP-логистика под ключ',
      uz: 'CTD roʻyxatdan oʻtkazish, konsalting va GDP logistika',
      en: 'Turnkey CTD Registration, Regulatory Consulting & GDP Logistics',
      zh: '一站式CTD国家注册、法规咨询与GDP医药冷链物流',
    },
    overviewBody: {
      ru: 'INSO Service берет на себя весь путь вывода фармацевтической продукции на рынок Узбекистана и стран Центральной Азии: от поиска перспективных молекул и аудита заводов до сборки досье CTD, прохождения государственной экспертизы, маркировки Asl Belgisi и доставки через собственный склад класса «А» 10 000 м².',
      uz: 'INSO Service farmatsevtika mahsulotlarini Oʻzbekiston va Markaziy Osiyo bozoriga olib chiqishning toʻliq siklini bajaradi: istiqbolli molekulalarni izlashdan tortib CTD hujjatlarini rasmiylashtirish, Asl Belgisi markirovkasi va 10 000 m² GDP ombor orqali yetkazib berishgacha.',
      en: 'INSO Service manages the complete lifecycle for entering Uzbekistan and Central Asia: from molecule scouting and GMP site audits to CTD dossier compilation, state registration, Asl Belgisi serialization, and distribution via our 10,000 m² Class-A GDP hub.',
      zh: 'INSO Service 为国内外药企提供进入乌兹别克斯坦及中亚市场的全流程托管服务：涵盖潜力分子筛选、工厂审计、CTD注册申报、Asl Belgisi药品赋码及自营10,000 m²甲级GDP仓储冷链配送。',
    },
    highlights: [
      {
        label: { ru: 'GDP-комплекс', uz: 'GDP-majmua', en: 'GDP Warehouse', zh: 'GDP仓储规模' },
        value: { ru: '10 000 м² · Класс «А»', uz: '10 000 m² · «A» toifa', en: '10,000 m² · Class A', zh: '10,000 m² · 甲级仓' },
      },
      {
        label: { ru: 'Холодовая цепь', uz: 'Sovuqlik zanjiri', en: 'Cold Chain', zh: '冷链标准' },
        value: { ru: '+2…+8 °C · Автопарк', uz: '+2…+8 °C · Avtopark', en: '+2…+8 °C · Fleet', zh: '+2…+8 °C · 自营车队' },
      },
      {
        label: { ru: 'Регуляторика', uz: 'Regulyatorika', en: 'Regulatory', zh: '法规准入' },
        value: { ru: 'CTD-досье и Asl Belgisi', uz: 'CTD va Asl Belgisi', en: 'CTD & Asl Belgisi', zh: 'CTD申报与溯源赋码' },
      },
    ],
    partnerEmail: 'registration@inso.uz',
  },
};

function BrandTileIcon({ icon }: { icon: BrandTileIconKey }) {
  const cls = 'w-5 h-5 stroke-[1.6]';
  switch (icon) {
    case 'therapy':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'liver-gi':
      return <FlaskConical className={cls} aria-hidden="true" />;
    case 'pharmacy':
      return <Store className={cls} aria-hidden="true" />;
    case 'cardio':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'neuro':
      return <Brain className={cls} aria-hidden="true" />;
    case 'parenteral':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'icu':
      return <Activity className={cls} aria-hidden="true" />;
    case 'infusion':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'immunity':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'energy':
      return <Zap className={cls} aria-hidden="true" />;
    case 'vitaprotein':
      return <Atom className={cls} aria-hidden="true" />;
    case 'factory':
      return <Factory className={cls} aria-hidden="true" />;
    case 'qc':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'localization':
      return <Globe2 className={cls} aria-hidden="true" />;
    case 'warehouse':
      return <Warehouse className={cls} aria-hidden="true" />;
    case 'cold-chain':
      return <Snowflake className={cls} aria-hidden="true" />;
    case 'ctd':
      return <FileCheck2 className={cls} aria-hidden="true" />;
  }
}

const PACKAGE_ACCENTS: Record<ProductItem['packageColor'], string> = {
  indigo: 'from-indigo-600/15 to-blue-600/10 text-indigo-800 border-indigo-200',
  teal: 'from-teal-600/15 to-cyan-600/10 text-teal-800 border-teal-200',
  emerald: 'from-emerald-600/15 to-teal-600/10 text-emerald-800 border-emerald-200',
  cobalt: 'from-sky-600/15 to-blue-700/10 text-sky-900 border-sky-200',
  rose: 'from-rose-600/15 to-pink-600/10 text-rose-800 border-rose-200',
  amber: 'from-amber-500/15 to-orange-500/10 text-amber-900 border-amber-200',
};

const LPS_ORGAN_FILTER_MAP: Record<string, string[]> = {
  neuro: ['brain', 'muscles'],
  cardio: ['heart', 'vessels'],
  'gi-blood': ['stomach', 'blood', 'metabolism', 'kidney'],
  antibio: ['antibiotic'],
};

const UI_TEXT: Record<
  Language,
  {
    backHome: string;
    allBrands: string;
    contactUs: string;
    discussBrand: string;
    toCatalog: string;
    aboutSectionBadge: string;
    directionsLabel: string;
    catalogSectionBadge: string;
    catalogSectionTitle: string;
    serviceSectionBadge: string;
    serviceSectionTitle: string;
    searchPlaceholder: string;
    filterAll: string;
    comingSoonBadge: string;
    manufacturerLabel: string;
    innLabel: string;
    dosageLabel: string;
    packLabel: string;
    storageLabel: string;
    detailsBtn: string;
    requestQuote: string;
    close: string;
    emptyResult: string;
    catalogSoonTitle: string;
    catalogSoonDesc: string;
  }
> = {
  ru: {
    backHome: 'На главную',
    allBrands: 'Бренды',
    contactUs: 'Связаться с нами',
    discussBrand: 'Обсудить сотрудничество',
    toCatalog: 'Каталог бренда',
    aboutSectionBadge: '01 · О БРЕНДЕ',
    directionsLabel: 'Ключевые направления',
    catalogSectionBadge: '02 · КАТАЛОГ БРЕНДА',
    catalogSectionTitle: 'Препараты и решения портфеля',
    serviceSectionBadge: '02 · КАТАЛОГ УСЛУГ',
    serviceSectionTitle: 'Этапы и решения под ключ',
    searchPlaceholder: 'Поиск по названию или МНН…',
    filterAll: 'Все позиции',
    comingSoonBadge: 'Скоро в портфеле',
    manufacturerLabel: 'Производитель',
    innLabel: 'МНН / Состав',
    dosageLabel: 'Форма и дозировка',
    packLabel: 'Упаковка / Стандарт',
    storageLabel: 'Условия хранения',
    detailsBtn: 'Подробнее',
    requestQuote: 'Запросить условия',
    close: 'Закрыть',
    emptyResult: 'По вашему запросу препараты не найдены.',
    catalogSoonTitle: 'Скоро в каталоге',
    catalogSoonDesc:
      'Актуальный перечень препаратов и регистрационные досье данного направления готовятся к публикации. Свяжитесь с нашим коммерческим отделом для получения информации о текущих позициях.',
  },
  uz: {
    backHome: 'Bosh sahifa',
    allBrands: 'Brendlar',
    contactUs: 'Bog‘lanish',
    discussBrand: 'Hamkorlikni muhokama qilish',
    toCatalog: 'Brend katalogi',
    aboutSectionBadge: '01 · BREND HAQIDA',
    directionsLabel: 'Asosiy yo‘nalishlar',
    catalogSectionBadge: '02 · BREND KATALOGI',
    catalogSectionTitle: 'Portfel preparatlari va yechimlari',
    serviceSectionBadge: '02 · XIZMATLAR KATALOGI',
    serviceSectionTitle: 'To‘liq sikl xizmatlari',
    searchPlaceholder: 'Nomi yoki MNN bo‘yicha qidirish…',
    filterAll: 'Barchasi',
    comingSoonBadge: 'Tez kunda',
    manufacturerLabel: 'Ishlab chiqaruvchi',
    innLabel: 'MNN / Tarkib',
    dosageLabel: 'Shakli va dozasi',
    packLabel: 'Qadoq / Standart',
    storageLabel: 'Saqlash sharoiti',
    detailsBtn: 'Batafsil',
    requestQuote: 'Shartlarni so‘rash',
    close: 'Yopish',
    emptyResult: 'So‘rovingiz bo‘yicha mahsulot topilmadi.',
    catalogSoonTitle: 'Tez kunda katalogda',
    catalogSoonDesc:
      'Ushbu yo‘nalishdagi preparatlar ro‘yxati va ro‘yxatga olish hujjatlari tez orada saytga joylashtiriladi. Mavjud pozitsiyalar bo‘yicha ma’lumot olish uchun tijorat bo‘limimizga murojaat qiling.',
  },
  en: {
    backHome: 'Home',
    allBrands: 'Brands',
    contactUs: 'Contact Us',
    discussBrand: 'Discuss Partnership',
    toCatalog: 'Brand Catalog',
    aboutSectionBadge: '01 · BRAND OVERVIEW',
    directionsLabel: 'Key Focus Areas',
    catalogSectionBadge: '02 · BRAND CATALOG',
    catalogSectionTitle: 'Portfolio Formulations & Solutions',
    serviceSectionBadge: '02 · SERVICE CATALOG',
    serviceSectionTitle: 'Turnkey Capabilities & Deliverables',
    searchPlaceholder: 'Search by product name or INN…',
    filterAll: 'All Items',
    comingSoonBadge: 'Coming Soon',
    manufacturerLabel: 'Manufacturer',
    innLabel: 'INN / Active',
    dosageLabel: 'Dosage Form',
    packLabel: 'Packaging / Standard',
    storageLabel: 'Storage',
    detailsBtn: 'Details',
    requestQuote: 'Request Terms',
    close: 'Close',
    emptyResult: 'No products matched your filter.',
    catalogSoonTitle: 'Coming Soon in Catalog',
    catalogSoonDesc:
      'The verified product portfolio and dossier specifications for this division are currently being prepared for publication. Contact our commercial team for current availability.',
  },
  zh: {
    backHome: '返回首页',
    allBrands: '集团品牌',
    contactUs: '联系我们',
    discussBrand: '洽谈合作',
    toCatalog: '品牌目录',
    aboutSectionBadge: '01 · 品牌简介',
    directionsLabel: '核心业务方向',
    catalogSectionBadge: '02 · 品牌产品目录',
    catalogSectionTitle: '品牌核心制剂与产品组合',
    serviceSectionBadge: '02 · 服务项目目录',
    serviceSectionTitle: '一站式法规与供应链方案',
    searchPlaceholder: '按药品名称或通用名搜索…',
    filterAll: '全部',
    comingSoonBadge: '即将上市',
    manufacturerLabel: '生产企业',
    innLabel: '通用名 / 成分',
    dosageLabel: '剂型与规格',
    packLabel: '包装 / 质量标准',
    storageLabel: '储存条件',
    detailsBtn: '查看详情',
    requestQuote: '获取合作细则',
    close: '关闭',
    emptyResult: '未找到符合筛选条件的品种。',
    catalogSoonTitle: '产品目录即将上线',
    catalogSoonDesc:
      '该子品牌的正式产品目录与注册资料正在整理更新中。如需了解当前可供应品种或开展合作，请直接联系我们的商务团队。',
  },
};

export default function InsoBrandPage({
  brandId,
  initialLang = 'ru',
}: {
  brandId: InternalBrandSlug;
  initialLang?: Language;
}) {
  const [lang, setLang] = useState<Language>(initialLang);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedLpsCategory, setSelectedLpsCategory] = useState('neuro');
  const [selectedLpsDrugId, setSelectedLpsDrugId] = useState('zinsinat-lps');

  const handleSetLang = (nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('inso_lang', nextLang);
    } catch {}
  };

  const ui = UI_TEXT[lang];
  const showcase = BRANDS_SHOWCASE.find((b) => b.id === brandId) ?? BRANDS_SHOWCASE[0];
  const subbrand = SUBBRANDS.find((s) => s.id === brandId) ?? SUBBRANDS[0];
  const profile = BRAND_PROFILES[brandId];

  const handleSelectLpsCategory = (categoryKey: string) => {
    setSelectedLpsCategory(categoryKey);
    const firstDrug = showcase.featuredDrugs?.find((d) => d.categoryKey === categoryKey);
    if (firstDrug) setSelectedLpsDrugId(firstDrug.id);
  };

  const hasRealCatalog = brandId === 'lps';
  const brandProducts = useMemo(
    () => (hasRealCatalog ? PRODUCTS.filter((p) => p.subbrandId === 'lps') : []),
    [hasRealCatalog]
  );

  const filteredProducts = useMemo(() => {
    if (!hasRealCatalog) return [];
    const q = searchQuery.trim().toLowerCase();
    return brandProducts.filter((p) => {
      if (activeFilter !== 'all') {
        const organIds = LPS_ORGAN_FILTER_MAP[activeFilter] ?? [];
        if (!p.organTag || !organIds.includes(p.organTag.id)) return false;
      }

      if (!q) return true;
      const hay = [
        p.name[lang] || p.name.ru,
        p.inn[lang] || p.inn.ru,
        p.categoryLabel[lang] || p.categoryLabel.ru,
        p.manufacturer?.[lang] || '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [brandProducts, hasRealCatalog, activeFilter, searchQuery, lang]);

  const isService = brandId === 'service';

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--inso-bg-surface,#F7F4EE)] text-[#132342] font-sans">
      {/* =================================================================
          1. STICKY MASTHEAD (Exact Same Main Site Header)
         ================================================================= */}
      <InsoHeader lang={lang} onSelectLang={handleSetLang} isSubpage />

      <main className="flex-1">
        {!hasRealCatalog && !isService ? (
          /* ---- MEDICINE BRANDS WITHOUT CATALOG: CLEAN "COMING SOON" VIEW ---- */
          <section className="py-12 sm:py-16 lg:py-20">
            <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative rounded-2xl overflow-hidden bg-[#0D1B34] border border-white/10 shadow-[0_24px_60px_-24px_rgba(13,27,52,0.45)] isolate px-7 py-14 sm:px-12 sm:py-20 text-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-28 -left-16 w-[420px] h-[420px] opacity-[0.05] mix-blend-screen -z-10"
                >
                  <Image
                    src="/photos/bg-element.svg"
                    alt=""
                    width={420}
                    height={420}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="max-w-xl mx-auto space-y-5">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3EFE6]">
                    <PackageCheck className="w-3.5 h-3.5 text-teal-300" />
                    <span>{ui.catalogSoonTitle}</span>
                  </span>

                  <h1 className="font-serif italic font-normal text-3xl sm:text-4xl lg:text-[3rem] leading-[1.08] tracking-tight text-[#F8F6F0]">
                    {showcase.name}
                  </h1>

                  <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed">
                    {ui.catalogSoonDesc}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                    <a
                      href={`mailto:${profile.partnerEmail}?subject=${encodeURIComponent(
                        `INSO Group · ${showcase.name}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F3EFE6] hover:bg-white text-[#0D1B34] px-6 py-2.5 text-xs sm:text-sm font-semibold transition-all shadow-xs"
                    >
                      <span>{ui.discussBrand}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <Link
                      href={`/?lang=${lang}`}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{ui.backHome}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <>
            {/* =================================================================
                2. DARK EDITORIAL BRAND HERO BANNER (LPS & INSO Service)
               ================================================================= */}
            <section className="pt-6 sm:pt-8 lg:pt-10 pb-10 sm:pb-12">
              <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Mobile Back + Brand Switcher */}
                <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
                  <Link
                    href={`/?lang=${lang}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#132342] shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{ui.backHome}</span>
                  </Link>
                  {(['inom', 'hb', 'lps', 'service'] as const).map((slug) => {
                    const b = BRANDS_SHOWCASE.find((item) => item.id === slug);
                    const active = slug === brandId;
                    return (
                      <Link
                        key={slug}
                        href={`/brands/${slug}?lang=${lang}`}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 border ${
                          active
                            ? 'bg-[#0D1B34] text-white border-[#0D1B34]'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        {b?.name ?? slug.toUpperCase()}
                      </Link>
                    );
                  })}
                </div>

                <div className="relative rounded-2xl overflow-hidden bg-[#0D1B34] border border-white/10 shadow-[0_24px_60px_-24px_rgba(13,27,52,0.45)] isolate grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[360px] sm:min-h-[410px]">
                  {/* Right Background Visual */}
                  <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[48%] min-h-[220px] lg:min-h-full order-2 lg:order-none">
                    <Image
                      src={profile.heroImage}
                      alt={showcase.name}
                      fill
                      priority
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      className="object-cover object-center brightness-[0.88]"
                    />
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0D1B34] via-[#0D1B34]/65 via-30% to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#0D1B34]/75 via-transparent to-transparent"
                    />
                  </div>

                  {/* Left Text Panel */}
                  <div className="relative z-10 lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-7 overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -bottom-24 -left-16 w-[380px] h-[380px] opacity-[0.05] mix-blend-screen -z-10"
                    >
                      <Image
                        src="/photos/bg-element.svg"
                        alt=""
                        width={380}
                        height={380}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="space-y-4">
                      <h1 className="font-serif italic font-normal text-3xl sm:text-4xl lg:text-[3rem] leading-[1.08] tracking-tight text-[#F8F6F0]">
                        {showcase.name}
                      </h1>

                      <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed max-w-xl">
                        {showcase.description[lang]}
                      </p>
                    </div>

                    {/* Highlight Metrics + CTAs */}
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 pt-4 border-t border-white/12">
                        {profile.highlights.map((h, i) => (
                          <div key={i}>
                            <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-white/50">
                              {h.label[lang]}
                            </div>
                            <div className="mt-1 text-xs sm:text-sm font-semibold text-white">
                              {h.value[lang]}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3.5">
                        <a
                          href="#brand-catalog"
                          className="inline-flex items-center gap-2 rounded-full bg-[#F3EFE6] hover:bg-white text-[#0D1B34] px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all shadow-xs"
                        >
                          <span>{ui.toCatalog}</span>
                          <ArrowDown className="w-4 h-4" />
                        </a>

                        <a
                          href={`mailto:${profile.partnerEmail}?subject=${encodeURIComponent(
                            `INSO Group · ${showcase.name}`
                          )}`}
                          className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                        >
                          <span>{ui.discussBrand}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================================
                3. INTERACTIVE 3D SHOWCASE (ONLY LPS) OR OVERVIEW (SERVICE)
               ================================================================= */}
            {brandId === 'lps' ? (
              <section className="py-10 sm:py-12 lg:py-14">
                <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="relative rounded-[1.75rem] bg-[#0D1B34] border border-white/10 p-6 sm:p-10 lg:p-12 text-white overflow-hidden isolate shadow-[0_24px_60px_-24px_rgba(13,27,52,0.45)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10"
                      style={{
                        background: `radial-gradient(ellipse 60% 55% at 75% 45%, ${showcase.glowColor}, transparent 72%), radial-gradient(ellipse 55% 50% at 15% 25%, rgba(37, 78, 150, 0.24), transparent 70%)`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -bottom-24 -left-16 w-[420px] h-[420px] opacity-[0.04] mix-blend-screen -z-10"
                    >
                      <Image
                        src="/photos/bg-element.svg"
                        alt=""
                        width={420}
                        height={420}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                      <div className="lg:col-span-6 space-y-5">
                        <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                          <span aria-hidden="true" className="h-px w-6 bg-[#93C5FD]" />
                          <span>{ui.aboutSectionBadge}</span>
                        </div>

                        <h2 className="font-serif italic font-normal text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.1] tracking-tight text-[#F8F6F0]">
                          {profile.overviewTitle[lang]}
                        </h2>

                        <p className="text-sm sm:text-[0.9375rem] text-white/80 font-light leading-relaxed max-w-xl">
                          {profile.overviewBody[lang]}
                        </p>

                        <BrandTilesRow
                          brand={showcase}
                          lang={lang}
                          activeCategoryKey={selectedLpsCategory}
                          onSelectCategory={handleSelectLpsCategory}
                        />

                        <BrandFeaturedDrugsRow
                          brand={showcase}
                          lang={lang}
                          activeCategoryKey={selectedLpsCategory}
                          selectedDrugId={selectedLpsDrugId}
                          onSelect={setSelectedLpsDrugId}
                        />
                      </div>

                      <div className="lg:col-span-6">
                        <InsoBrandStage
                          brand={showcase}
                          lang={lang}
                          selectedDrugId={selectedLpsDrugId}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            ) : (
              <section className="py-10 sm:py-12 lg:py-14 border-t border-[#132342]/10 bg-[var(--inso-sheet-b,#EFECE4)]">
                <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="hero-eyebrow text-xs font-semibold text-[#132342]/70 uppercase tracking-[0.16em]">
                      <span>{ui.aboutSectionBadge}</span>
                    </div>
                    <h2 className="font-serif italic font-normal text-2xl sm:text-3xl lg:text-[2.125rem] leading-[1.12] tracking-tight text-[#132342]">
                      {profile.overviewTitle[lang]}
                    </h2>
                    <p className="text-sm sm:text-[0.9375rem] text-slate-700 leading-relaxed max-w-xl">
                      {profile.overviewBody[lang]}
                    </p>

                    <div className="pt-2 text-xs sm:text-sm text-slate-600">
                      <span className="font-semibold text-[#132342]">
                        {subbrand.therapeuticAreas[lang] || subbrand.therapeuticAreas.ru}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#132342]/65">
                      {ui.directionsLabel}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {showcase.tiles.map((tile, idx) => (
                        <div
                          key={`${tile.icon}-${idx}`}
                          className="rounded-2xl bg-white/85 border border-[#132342]/10 p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs"
                        >
                          <div className="w-10 h-10 rounded-xl bg-[#0D1B34] text-white flex items-center justify-center shrink-0">
                            <BrandTileIcon icon={tile.icon} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[0.6875rem] font-semibold uppercase tracking-wider text-slate-400">
                              0{idx + 1}
                            </div>
                            <h3 className="mt-0.5 text-sm sm:text-[0.9375rem] font-bold text-[#132342] leading-snug">
                              {tile.label[lang]}
                            </h3>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* =================================================================
                4. BRAND CATALOG OR SERVICES CATALOG (#brand-catalog)
               ================================================================= */}
            <section id="brand-catalog" className="scroll-mt-24 py-12 sm:py-16">
              <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
                  <div className="space-y-2">
                    <div className="hero-eyebrow text-xs font-semibold text-[#132342]/70 uppercase tracking-[0.16em]">
                      <span>{isService ? ui.serviceSectionBadge : ui.catalogSectionBadge}</span>
                    </div>
                    <h2 className="font-serif italic font-normal text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.12] tracking-tight text-[#132342]">
                      {isService ? ui.serviceSectionTitle : `${ui.catalogSectionTitle} · ${showcase.name}`}
                    </h2>
                  </div>

                  {/* Filter & Search Bar for Real Medicine Catalog (LPS only) */}
                  {hasRealCatalog && (
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={ui.searchPlaceholder}
                          className="w-full sm:w-64 pl-9 pr-3.5 py-2 rounded-full bg-white border border-[#132342]/15 text-xs sm:text-sm text-[#132342] placeholder:text-slate-400 focus:outline-none focus:border-[#0D1B34]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {isService ? (
                  /* ---- INSO SERVICE: 6 TURNKEY SOLUTIONS GRID ---- */
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {SERVICES.map((srv) => {
                      const title = srv.title[lang === 'zh' ? 'en' : lang];
                      const desc = srv.description[lang === 'zh' ? 'en' : lang];
                      const deliverables = srv.deliverables[lang === 'zh' ? 'en' : lang];
                      const metric = srv.metric[lang === 'zh' ? 'en' : lang];

                      return (
                        <div
                          key={srv.id}
                          className="rounded-2xl bg-white border border-[#132342]/12 p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_-16px_rgba(17,36,77,0.16)]"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-xs font-bold tabular-nums px-2.5 py-1 rounded-full bg-[#0D1B34]/8 text-[#0D1B34]">
                                {srv.number}
                              </span>
                              <span className="text-[0.6875rem] font-semibold uppercase tracking-wider text-slate-500">
                                {metric}
                              </span>
                            </div>
                            <h3 className="text-lg font-bold text-[#132342] leading-snug">
                              {title}
                            </h3>
                            <p className="text-xs sm:text-[0.875rem] text-slate-600 leading-relaxed">
                              {desc}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-slate-100 space-y-2">
                            {deliverables.map((item) => (
                              <div
                                key={item}
                                className="flex items-start gap-2 text-xs text-slate-700"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* ---- LPS REAL CATALOG: FILTER PILLS & PRODUCT CARDS ---- */
                  <div className="space-y-6">
                    {/* Filter Pills */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveFilter('all')}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                          activeFilter === 'all'
                            ? 'bg-[#0D1B34] text-white border-[#0D1B34]'
                            : 'bg-white text-slate-700 border-[#132342]/15 hover:border-[#0D1B34]/40'
                        }`}
                      >
                        {ui.filterAll} ({brandProducts.length})
                      </button>

                      {showcase.tiles.map((tile) => {
                        if (!tile.id) return null;
                        const active = activeFilter === tile.id;
                        return (
                          <button
                            key={tile.id}
                            type="button"
                            onClick={() => setActiveFilter(tile.id as string)}
                            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0D1B34] text-white border-[#0D1B34]'
                                : 'bg-white text-slate-700 border-[#132342]/15 hover:border-[#0D1B34]/40'
                            }`}
                          >
                            {tile.label[lang]}
                          </button>
                        );
                      })}
                    </div>

                    {filteredProducts.length === 0 ? (
                      <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
                        {ui.emptyResult}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredProducts.map((product) => {
                          const title = product.name[lang] || product.name.ru;
                          const inn = product.inn[lang] || product.inn.ru;
                          const category = product.categoryLabel[lang] || product.categoryLabel.ru;
                          const form = product.dosageForm[lang] || product.dosageForm.ru;
                          const country = product.country[lang] || product.country.ru;
                          const badgeTone = PACKAGE_ACCENTS[product.packageColor];

                          return (
                            <article
                              key={product.id}
                              className="rounded-2xl bg-white border border-[#132342]/12 overflow-hidden flex flex-col justify-between shadow-[0_8px_24px_-16px_rgba(17,36,77,0.16)] hover:shadow-[0_16px_36px_-18px_rgba(17,36,77,0.24)] transition-shadow"
                            >
                              {product.image ? (
                                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                                  <Image
                                    src={product.image}
                                    alt={title}
                                    fill
                                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                                    className="object-cover object-center"
                                  />
                                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                                    <span className="px-2.5 py-0.5 rounded-full text-[0.6875rem] font-semibold bg-[#0D1B34]/85 text-white backdrop-blur-xs">
                                      {category}
                                    </span>
                                    {product.comingSoon && (
                                      <span className="px-2.5 py-0.5 rounded-full text-[0.6875rem] font-semibold bg-amber-400 text-[#0D1B34]">
                                        {ui.comingSoonBadge}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ) : (
                                <div
                                  className={`px-5 py-3.5 bg-gradient-to-r ${badgeTone} border-b flex items-center justify-between gap-2`}
                                >
                                  <span className="text-[0.6875rem] font-bold uppercase tracking-wider">
                                    {category}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-white/80 text-[0.625rem] font-bold">
                                    {product.dispenseType} · {product.standard}
                                  </span>
                                </div>
                              )}

                              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                <div className="space-y-2">
                                  <div className="flex items-start justify-between gap-2">
                                    <h3 className="text-lg font-bold text-[#132342] leading-snug">
                                      {title}
                                    </h3>
                                    <span className="text-[0.6875rem] font-semibold text-slate-500 shrink-0 pt-1">
                                      {product.dosageStrength}
                                    </span>
                                  </div>
                                  <p className="text-xs font-medium text-[#0B3B60]">
                                    {inn}
                                  </p>
                                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                                    {form} · {product.packSize}
                                  </p>
                                </div>

                                <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                                  <div className="text-xs text-slate-500 flex items-center gap-1.5 min-w-0">
                                    <PackageCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                                    <span className="truncate">
                                      {product.comingSoon ? ui.comingSoonBadge : country}
                                    </span>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => setSelectedProduct(product)}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1B34]/8 hover:bg-[#0D1B34] text-[#0D1B34] hover:text-white px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                                  >
                                    <span>{ui.detailsBtn}</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      {/* =================================================================
          5. PRODUCT DETAILS MODAL
         ================================================================= */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            className="fixed inset-0 bg-[#040D1B]/70 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
              <div>
                <div className="text-[0.6875rem] font-semibold uppercase tracking-wider text-teal-700">
                  {showcase.name} · {selectedProduct.dispenseType} · {selectedProduct.standard}
                </div>
                <h3 className="mt-1 font-serif italic text-2xl text-[#132342]">
                  {selectedProduct.name[lang] || selectedProduct.name.ru}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label={ui.close}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block">{ui.innLabel}</span>
                <span className="font-semibold text-[#132342]">
                  {selectedProduct.inn[lang] || selectedProduct.inn.ru}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">{ui.dosageLabel}</span>
                <span className="font-semibold text-[#132342]">
                  {selectedProduct.dosageForm[lang] || selectedProduct.dosageForm.ru} (
                  {selectedProduct.dosageStrength})
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">{ui.packLabel}</span>
                <span className="font-semibold text-[#132342]">
                  {selectedProduct.packSize} · {selectedProduct.standard}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">{ui.storageLabel}</span>
                <span className="font-semibold text-[#132342]">
                  {selectedProduct.storageTemp}
                </span>
              </div>
              {selectedProduct.manufacturer && (
                <div className="col-span-2">
                  <span className="text-slate-400 block">{ui.manufacturerLabel}</span>
                  <span className="font-semibold text-[#132342]">
                    {selectedProduct.manufacturer[lang] || selectedProduct.manufacturer.ru}
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 rounded-xl p-3.5 border border-slate-100">
              {selectedProduct.indications[lang] || selectedProduct.indications.ru}
            </p>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="px-4 py-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                {ui.close}
              </button>
              <Link
                href={`/?lang=${lang}#contacts`}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#132342] hover:bg-[#1c335e] text-white text-xs font-semibold"
              >
                <span>{ui.requestQuote}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          6. SHARED CORPORATE FOOTER
         ================================================================= */}
      <InsoFooter lang={lang} isSubpage />
    </div>
  );
}
