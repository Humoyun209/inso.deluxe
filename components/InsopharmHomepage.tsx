'use client';

import React, { useCallback, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  Phone,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Send,
  X,
  Check,
  Menu,
  Pill,
  FileText,
  ChevronUp,
  Globe,
} from 'lucide-react';
import {
  PRODUCTS,
  SUBBRANDS,
  Language,
} from '@/lib/insopharm-data';
import { getDictionary } from '@/locales';
import InsoHero from '@/components/InsoHero';
import InsoNews from '@/components/InsoNews';
import InsoLeadership from '@/components/InsoLeadership';
import InsoCredentials from '@/components/InsoCredentials';
import InsoScrollPalette from '@/components/InsoScrollPalette';
import InsoSectionCurtain from '@/components/InsoSectionCurtain';
import InsoFooter from '@/components/InsoFooter';
import InsoPartnerContact, { type InsoPartnerContactHandle } from '@/components/InsoPartnerContact';
import InsoBusinessLines from '@/components/InsoBusinessLines';
import InsoCareers from '@/components/InsoCareers';
import InsoStoryVideo from '@/components/InsoStoryVideo';
import InsoValues from '@/components/InsoValues';

// Minimalist, branded language badge aligned with pharma corporate aesthetic (no flags)
function LanguageBadge({ code, active = false }: { code: Language; active?: boolean }) {
  return (
    <span
      className={`font-[family-name:var(--font-mono)] text-[0.6875rem] font-bold px-1.5 py-0.5 rounded transition-colors uppercase ${
        active
          ? 'bg-white/20 text-white'
          : 'bg-teal-50 text-[#185d53] border border-teal-200/60'
      }`}
    >
      {code}
    </span>
  );
}

// 6 Key Holding Sub-brands showcased in Hero Brand Strip
const HERO_BRAND_ITEMS = [
  { id: 'inom', displayName: 'INSO Inom' },
  { id: 'hb', displayName: 'INSO Health Business' },
  { id: 'lps', displayName: 'Life Pharm Systems' },
  { id: 'greenwell', displayName: 'Greenwell' },
  { id: 'nl', displayName: 'Neues Leben' },
  { id: 'service', displayName: 'INSO Service' },
] as const;

// Verified Company Licenses & Regulatory Documents
interface CompanyLicenseDoc {
  id: string;
  title: Record<Language, string>;
  authority: Record<Language, string>;
  details: Record<Language, string>;
  fileUrl?: string;
  fileSize?: string;
  statusLabel?: Record<Language, string>;
}

const COMPANY_LICENSES: CompanyLicenseDoc[] = [
  {
    id: 'gdp-cert',
    title: {
      ru: 'Сертификат соответствия стандартам GDP',
      uz: 'GDP standartlariga muvofiqlik sertifikati',
      en: 'GDP Compliance Certificate',
      zh: '符合国际标准的 GDP 优良分销规范认证',
    },
    authority: {
      ru: 'Надлежащая дистрибьюторская практика · Фарминспекция',
      uz: 'Tegishli distribyutorlik amaliyoti · Farminspeksiya',
      en: 'Good Distribution Practice (GDP)',
      zh: '药品优良分销规范（GDP）· 国家药监检验局',
    },
    details: {
      ru: 'Фармацевтический складской комплекс 10 000 м² (г. Ташкент), валидированная холодовая цепь (+2…+8 °C и +15…+25 °C), сертифицированный спецтранспорт.',
      uz: '10 000 m² farmatsevtika ombor majmuasi (Toshkent), tasdiqlangan sovuqlik zanjiri (+2…+8 °C va +15…+25 °C), maxsus refrijerator transporti.',
      en: 'Pharmaceutical warehouse complex 10,000 m² (Tashkent), validated cold chain (+2…+8 °C & +15…+25 °C) and certified refrigerated transport.',
      zh: '位于塔什干的10,000 m²现代化甲级医药仓储综合体，验证全程冷链（+2…+8 °C 及 +15…+25 °C），专业恒温特种车队。',
    },
    fileUrl: '/license/inso_gdp.pdf',
    fileSize: 'PDF · 230 КБ',
    statusLabel: {
      ru: 'Действующий сертификат',
      uz: 'Amaldagi sertifikat',
      en: 'Active Certificate',
      zh: '现行有效认证',
    },
  },
  {
    id: 'moh-license',
    title: {
      ru: 'Лицензия Минздрава РУз на фармацевтическую деятельность',
      uz: 'OʻzR SSV farmatsevtik faoliyat litsenziyasi',
      en: 'MoH Uzbekistan Pharmaceutical Activity License',
      zh: '乌兹别克斯坦卫生部正式医药经营许可',
    },
    authority: {
      ru: 'Министерство здравоохранения Республики Узбекистан · Фармкомитет',
      uz: 'Oʻzbekiston Respublikasi Sogʻliqni saqlash vazirligi · Farmkomitet',
      en: 'Ministry of Health of the Republic of Uzbekistan · Pharma Committee',
      zh: '乌兹别克斯坦共和国卫生部 · 国家药品与医疗器械委员会',
    },
    details: {
      ru: 'Официальный допуск на оптовую реализацию, хранение и прямой импорт лекарственных средств и изделий медицинского назначения.',
      uz: 'Dori vositalari va tibbiy buyumlarni ulgurji sotish, saqlash va toʻgʻridan-toʻgʻri import qilish uchun rasmiy ruxsatnoma.',
      en: 'State authorization for wholesale distribution, storage and direct pharmaceutical import.',
      zh: '获国家正式批准开展药品与医疗器械的批发经销、专业合规仓储及直接进口业务。',
    },
    statusLabel: {
      ru: 'Бессрочная лицензия',
      uz: 'Muddatsiz litsenziya',
      en: 'Permanent License',
      zh: '永久有效执照',
    },
  },
  {
    id: 'gmp-partners',
    title: {
      ru: 'Сертификаты GMP & WHO-GMP заводов-производителей',
      uz: 'Ishlab chiqaruvchi zavodlarning GMP & WHO-GMP sertifikatlari',
      en: 'Manufacturer GMP & WHO-GMP Partner Certificates',
      zh: '生产药企 GMP 及 WHO-GMP 国际质量认证',
    },
    authority: {
      ru: 'Прямые контракты с фармзаводами Китая 🇨🇳 и Индии 🇮🇳',
      uz: 'Xitoy 🇨🇳 va Hindiston 🇮🇳 zavodlari bilan toʻgʻridan-toʻgʻri shartnomalar',
      en: 'Direct factory supply contracts · China 🇨🇳 & India 🇮🇳',
      zh: '与中国 🇨🇳 及印度 🇮🇳 知名大型制药工厂直接签署战略供应协议',
    },
    details: {
      ru: 'Официальные серии препаратов с подтверждённым контролем качества по международным стандартам ВОЗ (70+ наименований в каталоге).',
      uz: 'JSST xalqaro standartlari boʻyicha tasdiqlangan sifat nazoratiga ega rasmiy dori partiyalari (katalogda 70+ mahsulot).',
      en: 'Original batches manufactured under strict WHO-GMP compliance with verified quality control (70+ SKUs).',
      zh: '正规批号药品，质量标准全面符合世界卫生组织（WHO）国际标准（目录内拥有70+品种）。',
    },
    statusLabel: {
      ru: 'Стандарты ВОЗ',
      uz: 'JSST standartlari',
      en: 'WHO Standards',
      zh: '世卫组织 WHO 标准',
    },
  },
];

interface MilestoneItem {
  year: string;
  title: Record<Language, string>;
  desc: Record<Language, string>;
  isCurrent?: boolean;
  isFuture?: boolean;
}

const INSO_MILESTONES: MilestoneItem[] = [
  {
    year: '2017',
    title: {
      ru: 'Старт в Ташкенте',
      uz: 'Toshkentda start',
      en: 'Operations in Tashkent',
      zh: '在塔什干扬帆起航',
    },
    desc: {
      ru: 'Регистрация компании, первые прямые контракты с производителями и запуск оптовой фармдистрибуции.',
      uz: 'Kompaniya roʻyxatdan oʻtkazildi, zavodlar bilan ilk shartnomalar va ulgurji distribyutsiya yoʻlga qoʻyildi.',
      en: 'Foundation in Tashkent, securing initial direct manufacturer contracts and launching wholesale supply.',
      zh: '集团正式成立，与首批国际制药工厂建立直接直签合作，开启全国性正规医药批发分销业务。',
    },
  },
  {
    year: '2021',
    title: {
      ru: '13 регионов Узбекистана',
      uz: '13 ta hududiy vakolatxona',
      en: '13 Regional Offices',
      zh: '进驻乌兹别克斯坦13个大区',
    },
    desc: {
      ru: 'Формирование собственной сети медицинских представителей во всех вилоятах страны и регулярные поставки в аптеки.',
      uz: 'Respublikaning barcha hududlarida tibbiy vakillar jamoalari va dorixonalar bilan muntazam taʼminot yoʻlga qoʻyildi.',
      en: 'Proprietary field medical rep teams deployed across all 13 regions with direct pharmacy fulfillment.',
      zh: '在全国所有行政区域设立专职医药学术推广团队与办事处，实现向终端连锁药房的定期直供。',
    },
  },
  {
    year: '2024',
    title: {
      ru: 'GDP-комплекс 10 000 м²',
      uz: '10 000 m² GDP ombor',
      en: '10,000 m² GDP Hub',
      zh: '10,000 m² 现代化 GDP 仓储综合体',
    },
    desc: {
      ru: 'Запуск собственного логистического комплекса класса «А» с валидированной холодовой цепью (+2…+8 °C).',
      uz: '+2…+8 °C validatsiyalangan sovuqlik zanjiriga ega «A» toifali zamonaviy logistika xabi ishga tushirildi.',
      en: 'Commissioning of a Class-A warehouse complex with continuous cold chain (+2…+8 °C).',
      zh: '自建甲级（Class A）现代化医药仓储物流园区，配备全程验证的不间断数字冷链系统（+2…+8 °C）。',
    },
  },
  {
    year: '2026',
    isCurrent: true,
    title: {
      ru: '6 специализированных суббрендов',
      uz: '6 ta ixtisoslashgan sub-brend',
      en: '6 Dedicated Sub-brands',
      zh: '六大高度专业化子品牌',
    },
    desc: {
      ru: 'Полный цикл: дистрибуция, медпромоция, маркетинг и регистрация. Портфель 70+ SKU (Китай, Индия, ЕС).',
      uz: 'Toʻliq sikl: distribyutsiya, medpromotsiya, marketing va registratsiya. 70+ SKU portfeli (Xitoy, Hindiston, YeI).',
      en: 'Full-cycle holding: distribution, medical promotion, regulatory affairs. 70+ SKU portfolio (China, India, EU).',
      zh: '打造医药全闭环生态：集分销、学术推广、市场运营与注册准入为一体，管理70+核心SKU品规（中国、印度、欧盟）。',
    },
  },
  {
    year: '2029',
    isFuture: true,
    title: {
      ru: 'Выход на рынки Центральной Азии',
      uz: 'Markaziy Osiyoga chiqish',
      en: 'Central Asia Expansion',
      zh: '向中亚区域全面拓展',
    },
    desc: {
      ru: 'Масштабирование дистрибьюторской сети в страны Центральной Азии с единым регуляторным стандартом качества GDP.',
      uz: 'Markaziy Osiyo mamlakatlariga yagona GDP sifat standarti bilan distribyutsiya tarmogʻini kengaytirish.',
      en: 'Scaling distribution network into Central Asian markets under unified GDP international quality standards.',
      zh: '以统一的国际高标准 GDP 质量管理体系为基石，将成熟的分销网络延伸拓展至更广阔的中亚国家市场。',
    },
  },
];

export default function InsopharmHomepage({ initialLang, directMail, animatedHero }: { initialLang: Language; directMail: boolean; animatedHero: boolean }) {
  const [lang, setLang] = useState<Language>(initialLang);
  const [langDropdownOpen, setLangDropdownOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeBrandPopover, setActiveBrandPopover] = useState<string | null>(null);
  const [mobileBrandsDrawerOpen, setMobileBrandsDrawerOpen] = useState<boolean>(false);
  const [mobileAccordionBrand, setMobileAccordionBrand] = useState<string | null>('inom');
  const [licensesModalOpen, setLicensesModalOpen] = useState<boolean>(false);
  const [palette, setPalette] = useState<'indigo' | 'emerald'>('indigo');
  const contactRef = useRef<InsoPartnerContactHandle>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('inso_palette');
      if (saved === 'emerald') {
        document.documentElement.setAttribute('data-palette', 'emerald');
        requestAnimationFrame(() => {
          setPalette('emerald');
        });
      }
    } catch {}
  }, []);

  // Stack-aware anchor scrolling: jumps cleanly to the non-sticky deck sentinel of each card
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href.length < 2 || href === '#top') return;
      const id = href.slice(1);
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      const panel = targetEl.closest<HTMLElement>('[data-curtain-root]');
      const rootId = panel?.getAttribute('data-curtain-root');
      const sentinel = rootId
        ? document.querySelector<HTMLElement>(`[data-stack-anchor="${rootId}"]`)
        : null;
      if (!sentinel) return;

      e.preventDefault();
      const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const mastheadPx = rootFont * 5;

      let innerOffset = 0;
      let node: HTMLElement | null = targetEl;
      while (node && node !== panel) {
        innerOffset += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }

      const sentinelDocTop = sentinel.getBoundingClientRect().top + window.scrollY;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, sentinelDocTop + innerOffset - mastheadPx),
        behavior: reduced ? 'auto' : 'smooth',
      });
      window.history.replaceState(null, '', href);
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const togglePalette = useCallback(() => {
    setPalette((prev) => {
      const next = prev === 'indigo' ? 'emerald' : 'indigo';
      document.documentElement.setAttribute('data-palette', next);
      try {
        window.localStorage.setItem('inso_palette', next);
      } catch {}
      return next;
    });
  }, []);

  // Stack-aware anchor scrolling: jumps cleanly to the non-sticky deck sentinel of each card
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href.length < 2 || href === '#top') return;
      const id = href.slice(1);
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      const panel = targetEl.closest<HTMLElement>('[data-curtain-root]');
      const rootId = panel?.getAttribute('data-curtain-root');
      const sentinel = rootId
        ? document.querySelector<HTMLElement>(`[data-stack-anchor="${rootId}"]`)
        : null;
      if (!sentinel) return;

      e.preventDefault();
      const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const mastheadPx = rootFont * 5;

      let innerOffset = 0;
      let node: HTMLElement | null = targetEl;
      while (node && node !== panel) {
        innerOffset += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }

      const sentinelDocTop = sentinel.getBoundingClientRect().top + window.scrollY;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, sentinelDocTop + innerOffset - mastheadPx),
        behavior: reduced ? 'auto' : 'smooth',
      });
      window.history.replaceState(null, '', href);
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);
  const closeBrands = useCallback(() => {
    setActiveBrandPopover(null);
    setMobileBrandsDrawerOpen(false);
  }, []);

  // Stack-aware anchor scrolling: jumps cleanly to the non-sticky deck sentinel of each card
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href.length < 2 || href === '#top') return;
      const id = href.slice(1);
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      const panel = targetEl.closest<HTMLElement>('[data-curtain-root]');
      const rootId = panel?.getAttribute('data-curtain-root');
      const sentinel = rootId
        ? document.querySelector<HTMLElement>(`[data-stack-anchor="${rootId}"]`)
        : null;
      if (!sentinel) return;

      e.preventDefault();
      const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const mastheadPx = rootFont * 5;

      let innerOffset = 0;
      let node: HTMLElement | null = targetEl;
      while (node && node !== panel) {
        innerOffset += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }

      const sentinelDocTop = sentinel.getBoundingClientRect().top + window.scrollY;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, sentinelDocTop + innerOffset - mastheadPx),
        behavior: reduced ? 'auto' : 'smooth',
      });
      window.history.replaceState(null, '', href);
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);
  useEffect(() => {
    if (!activeBrandPopover) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest('.inso-brand-strip')) setActiveBrandPopover(null);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [activeBrandPopover]);
  // Keyboard accessibility: Escape key closes active popovers, drawers and modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveBrandPopover(null);
        setMobileBrandsDrawerOpen(false);
        setLicensesModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Stack-aware anchor scrolling: jumps cleanly to the non-sticky deck sentinel of each card
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href.length < 2 || href === '#top') return;
      const id = href.slice(1);
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      const panel = targetEl.closest<HTMLElement>('[data-curtain-root]');
      const rootId = panel?.getAttribute('data-curtain-root');
      const sentinel = rootId
        ? document.querySelector<HTMLElement>(`[data-stack-anchor="${rootId}"]`)
        : null;
      if (!sentinel) return;

      e.preventDefault();
      const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const mastheadPx = rootFont * 5;

      let innerOffset = 0;
      let node: HTMLElement | null = targetEl;
      while (node && node !== panel) {
        innerOffset += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }

      const sentinelDocTop = sentinel.getBoundingClientRect().top + window.scrollY;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, sentinelDocTop + innerOffset - mastheadPx),
        behavior: reduced ? 'auto' : 'smooth',
      });
      window.history.replaceState(null, '', href);
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const handleSetLang = (nextLang: Language) => {
    setLang(nextLang);
    window.localStorage.setItem('inso_lang', nextLang);
  };

  const languageOptions: {
    code: Language;
    label: string;
    short: string;
  }[] = [
    { code: 'ru', label: 'Русский', short: 'RU' },
    { code: 'uz', label: 'O‘zbekcha', short: 'UZ' },
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'zh', label: '中文', short: 'ZH' },
  ];

  const dict = getDictionary(lang);
  const t = {
    ...dict.common.nav,
    navAbout: dict.common.nav.about,
    navNews: dict.common.nav.news,
    navBrands: dict.common.nav.brands,
    navCareer: dict.common.nav.career,
    navCatalog: dict.common.nav.catalog,
    navCatalogShort: dict.common.nav.catalogShort,
    ctaContact: dict.common.nav.contactCta,
    menuOpen: dict.common.nav.menuOpen,
    menuClose: dict.common.nav.menuClose,
    serviceContact: dict.common.nav.serviceContact,
  };

  return (
    <div id="inso-home" className="inso-home min-h-screen flex flex-col bg-[var(--inso-bg-surface,#F7F4EE)] text-[var(--inso-body-text,#2B3440)] font-sans">
      {/* =====================================================================
          1. STICKY HEADER (Main Menu: About Us · Subbrands · Catalog · News · Career)
         ===================================================================== */}
      <header className="inso-masthead sticky top-0 z-40 h-18 sm:h-20 backdrop-blur-md">
        <div className="max-w-[85rem] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Official Holding Brand Logo */}
          <motion.a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="INSO Group"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="group inline-flex items-center shrink-0 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B60]"
          >
            <Image
              src="/logos/INSO-Group_A_GROUP_horizontal_black.png"
              alt="INSO Group"
              width={160}
              height={56}
              priority
              className="h-10 sm:h-12 md:h-[50px] w-auto object-contain"
            />
          </motion.a>

          {/* Zone 2: Main Menu on Header: О нас, Бренды, Каталог, Новости, Карьера */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8 text-[1rem] font-semibold text-slate-800"
          >
            <a
              href="#about"
              className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
            >
              {t.navAbout}
            </a>
            <a
              href="#subbrands"
              className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
            >
              {t.navBrands}
            </a>
            <Link
              href={`/portfolio?lang=${lang}`}
              className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
            >
              {t.navCatalogShort}
            </Link>
            <a
              href="#news"
              className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
            >
              {t.navNews}
            </a>
            <a
              href="#career"
              className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
            >
              {t.navCareer}
            </a>
          </nav>

          {/* Zone 3: Branded Language Switcher + Primary CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Branded Language Switcher matching site's pharma aesthetic */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen((prev) => !prev)}
                aria-expanded={langDropdownOpen}
                aria-label="Select language"
                className="inline-flex items-center gap-2 h-10 px-3.5 rounded-full bg-white/60 hover:bg-white/90 backdrop-blur-md border border-[var(--inso-border-subtle)] hover:border-[var(--inso-primary)]/40 transition-all cursor-pointer shadow-2xs group"
              >
                <Globe className="w-4 h-4 text-[var(--inso-primary)] group-hover:scale-105 transition-transform" />
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--inso-primary)]">
                  {lang.toUpperCase()}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[var(--inso-primary)]/70 transition-transform duration-200 ${
                    langDropdownOpen ? 'rotate-180 text-[var(--inso-primary)]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {langDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setLangDropdownOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.96 }}
                      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 mt-2 w-44 rounded-2xl bg-white/95 backdrop-blur-xl border border-[var(--inso-border-subtle)] shadow-[0_16px_36px_-10px_rgba(17,36,77,0.18)] p-1.5 z-30"
                    >
                      {languageOptions.map((item) => {
                        const active = lang === item.code;
                        return (
                          <button
                            key={item.code}
                            type="button"
                            onClick={() => {
                              handleSetLang(item.code);
                              setLangDropdownOpen(false);
                            }}
                            className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-[var(--inso-primary)] text-white'
                                : 'text-slate-700 hover:bg-[var(--inso-bg-surface)]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`text-[0.6875rem] font-bold px-1.5 py-0.5 rounded uppercase ${
                                  active
                                    ? 'bg-white/20 text-white'
                                    : 'bg-[var(--inso-primary)]/10 text-[var(--inso-primary)] border border-[var(--inso-border-subtle)]'
                                }`}
                              >
                                {item.code.toUpperCase()}
                              </span>
                              <span className="text-xs font-semibold">
                                {item.label}
                              </span>
                            </div>
                            {active && (
                              <Check className="w-3.5 h-3.5 text-white shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop Primary CTA: Temporarily toggles between Indigo & Emerald and scrolls to #contacts */}
            <a
              href="#contacts"
              onClick={togglePalette}
              className="inso-action hidden sm:inline-flex items-center gap-2 h-10 sm:h-11 px-5 text-[0.9375rem] sm:text-[1rem] font-semibold rounded-full whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-current opacity-80" />
              <span>{t.ctaContact}</span>
            </a>

            {/* Ergonomic Mobile & Tablet Menu Button (< lg) */}
            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.menuClose : t.menuOpen}
              className="inso-action lg:hidden inline-flex items-center justify-center gap-2 h-10 px-3.5 rounded-full text-xs font-semibold cursor-pointer"
            >
              {mobileMenuOpen ? (
                <>
                  <X className="w-4 h-4" />
                  <span>{t.menuClose}</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4 text-teal-300" />
                  <span>{t.menuOpen}</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* High-Craft Mobile & Tablet Navigation Sheet + Backdrop Scrim */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden fixed inset-x-0 top-18 sm:top-20 bottom-0 bg-slate-950/45 backdrop-blur-xs z-40"
                onClick={() => setMobileMenuOpen(false)}
              />

              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden fixed inset-x-0 top-18 sm:top-20 z-50 bg-white border-b border-slate-200 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.18)] max-h-[calc(100dvh-5rem)] overflow-y-auto"
              >
                <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-4 pb-6 space-y-4">
                  {/* Branded Language Selector Row in Mobile Drawer */}
                  <div className="grid grid-cols-3 gap-2 pb-3 border-b border-slate-100">
                    {languageOptions.map((item) => {
                      const active = lang === item.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => handleSetLang(item.code)}
                          className={`px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                            active
                              ? 'bg-[var(--inso-primary)] text-white border-[var(--inso-primary)] shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100'
                          }`}
                        >
                          <span
                            className={`text-[0.6875rem] font-bold px-1.5 py-0.5 rounded uppercase ${
                              active
                                ? 'bg-white/20 text-white'
                                : 'bg-[var(--inso-primary)]/10 text-[var(--inso-primary)]'
                            }`}
                          >
                            {item.code}
                          </span>
                          <span className="text-xs font-bold">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Primary Navigation List (4 Main Menu Items: О нас, Новости, Бренды, Карьера) */}
                  <nav aria-label="Mobile Navigation" className="space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { href: '#about', label: t.navAbout },
                        { href: '#subbrands', label: t.navBrands },
                        { href: '#news', label: t.navNews },
                        { href: '#career', label: t.navCareer },
                      ].map((navItem) => (
                        <a
                          key={navItem.href}
                          href={navItem.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-slate-200/80 bg-white hover:border-[var(--inso-primary)]/40 text-xs sm:text-sm font-bold text-slate-900 transition-colors"
                        >
                          <span className="truncate">{navItem.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </a>
                      ))}
                    </div>

                    <Link
                      href={`/portfolio?lang=${lang}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-xs sm:text-sm font-bold text-[var(--inso-primary)] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Pill className="w-4 h-4 text-[var(--inso-primary)]" />
                        <span>{t.navCatalog}</span>
                        <span className="text-xs text-slate-400">
                          ({PRODUCTS.length})
                        </span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-[var(--inso-primary)]" />
                    </Link>
                  </nav>

                  {/* Mobile Drawer Footer */}
                  <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                    <a
                      href="tel:+998935056552"
                      className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-xs font-bold text-[var(--inso-primary)] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[var(--inso-primary)]" />
                      <span>+998 93 505 65 52</span>
                    </a>

                    <a
                      href="#contacts"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        togglePalette();
                      }}
                      className="inso-action flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-semibold shadow-sm cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 text-current opacity-80" />
                      <span>{t.ctaContact}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* =====================================================================
          2. MAIN HERO SECTION (Synthon-Inspired Minimalist Elegance & Smooth Transitions)
         ===================================================================== */}
      <section id="top" className="relative isolate bg-[#fafaf6] text-[#183f48]">
        <InsoHero key={animatedHero ? 'animated' : 'static'} animated={animatedHero} copy={dict.hero} lang={lang} onDocuments={() => setLicensesModalOpen(true)} onBrandsHidden={closeBrands}>
        <div className="inso-brand-strip relative z-30 border-t border-[var(--brand-rule)]">
          <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Desktop View (>= 1024px): "Наши бренды" + 6 clickable names in one row */}
            <div className="hidden lg:flex items-center justify-between py-3">
              <div className="flex items-center gap-4 xl:gap-6 w-full min-w-0">
                <div className="flex items-center gap-2 shrink-0 pr-4 border-r border-[var(--brand-rule)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)]" />
                  <span className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[var(--brand-accent)] font-[family-name:var(--font-mono)] whitespace-nowrap">
                    {lang === 'ru'
                      ? 'Наши бренды'
                      : lang === 'uz'
                      ? 'Bizning brendlar'
                      : lang === 'zh'
                      ? '旗下品牌'
                      : 'Our Brands'}
                  </span>
                </div>

                {/* 6 Clickable Brand Names */}
                <div className="flex items-center gap-1 xl:gap-2 flex-1 justify-between min-w-0">
                  {HERO_BRAND_ITEMS.map((item, index) => {
                    const isSelected = activeBrandPopover === item.id;
                    const sb = SUBBRANDS.find((s) => s.id === item.id);
                    if (!sb) return null;

                    // Clamping popover to stay within viewport bounds:
                    // First brand (inom) aligned left-0
                    // Last brand (service) aligned right-0
                    // Middle brands centered
                    const alignmentClasses =
                      index === 0
                        ? 'left-0 origin-bottom-left'
                        : index === HERO_BRAND_ITEMS.length - 1
                        ? 'right-0 origin-bottom-right'
                        : 'left-1/2 -translate-x-1/2 origin-bottom';

                    return (
                      <div key={item.id} className="relative">
                        <button
                          type="button"
                          aria-expanded={isSelected}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveBrandPopover(isSelected ? null : item.id);
                          }}
                          className={`group relative py-1.5 px-2 xl:px-3 text-xs xl:text-sm font-semibold transition-all duration-200 cursor-pointer rounded-lg whitespace-nowrap ${
                            isSelected
                              ? 'text-[var(--brand-ink)] bg-[var(--brand-hover)]'
                              : 'text-[var(--brand-ink)] hover:bg-[var(--brand-hover)]'
                          }`}
                        >
                          <span>{item.displayName}</span>
                          {/* Subtle teal underline for selected brand */}
                          <span
                            className={`absolute bottom-0 left-2 right-2 h-[2px] bg-[var(--brand-accent)] rounded-full transition-all duration-300 ${
                              isSelected
                                ? 'opacity-100 scale-x-100'
                                : 'opacity-0 scale-x-0 group-hover:opacity-40 group-hover:scale-x-75'
                            }`}
                          />
                        </button>

                        {/* Compact Popover Card above the bar */}
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ opacity: 0, y: 8, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 8, scale: 0.96 }}
                              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                              onClick={(e) => e.stopPropagation()}
                              className={`absolute bottom-full mb-3 z-40 w-[320px] sm:w-[360px] max-w-[calc(100vw-2rem)] p-4 rounded-2xl bg-[#07182C]/95 backdrop-blur-xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.65)] text-left ${alignmentClasses}`}
                            >
                              <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-white/10">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-[family-name:var(--font-mono)] text-[0.625rem] font-bold text-teal-300 uppercase tracking-wider">
                                      {sb.shortCode}
                                    </span>
                                    <span className="text-[0.625rem] px-2 py-0.5 rounded-full bg-teal-400/10 text-teal-200 border border-teal-400/20 font-medium">
                                      {sb.badge[lang] || sb.badge.ru}
                                    </span>
                                  </div>
                                  <h4 className="mt-1 text-sm font-bold text-white tracking-normal">
                                    {item.displayName}
                                  </h4>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setActiveBrandPopover(null)}
                                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                                  aria-label={lang === 'ru' ? 'Закрыть' : lang === 'zh' ? '关闭' : 'Close'}
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>

                              <p className="mt-2.5 text-xs text-slate-300 leading-relaxed line-clamp-3">
                                {sb.description[lang] || sb.description.ru}
                              </p>

                              <div className="mt-3.5 pt-2.5 border-t border-white/10 flex items-center justify-between">
                                <span className="text-[0.625rem] text-slate-400 font-[family-name:var(--font-mono)]">
                                  {sb.skuCountLabel[lang] || sb.skuCountLabel.ru}
                                </span>
                                <Link
                                  href={sb.id === 'service' ? 'mailto:registration@inso.uz' : `/portfolio?subbrand=${sb.id}&lang=${lang}`}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-teal-200 transition-colors group/link"
                                >
                                  <span>
                                    {sb.id === 'service' ? t.serviceContact : lang === 'ru'
                                      ? 'В портфель бренда'
                                      : lang === 'uz'
                                      ? 'Brend portfeli'
                                      : lang === 'zh'
                                      ? '进入品牌目录'
                                      : 'Brand Portfolio'}
                                  </span>
                                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile / Tablet Responsive Mode (< 1024px): Single Button */}
            <div className="flex lg:hidden items-center justify-start py-2.5">
              <button
                type="button"
                onClick={() => setMobileBrandsDrawerOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full inso-soft-link text-xs font-semibold transition-colors cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
                <span>
                  {lang === 'ru'
                    ? 'Бренды холдинга · 6'
                    : lang === 'uz'
                    ? 'Xolding brendlari · 6'
                    : lang === 'zh'
                    ? '控股品牌 · 6'
                    : 'Holding Brands · 6'}
                </span>
                <ChevronUp className="w-3.5 h-3.5 text-current" />
              </button>
            </div>
          </div>
        </div>
        </InsoHero>
      </section>

      {/* Mobile / Tablet Brands Drawer (Bottom Sheet) */}
      <AnimatePresence>
        {mobileBrandsDrawerOpen && (
          <>
            {/* Dimmed backdrop for mobile bottom sheet */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileBrandsDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Slide-up Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] flex flex-col rounded-t-3xl bg-[#07182C] border-t border-white/20 text-white shadow-2xl lg:hidden overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-teal-400" />
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    {lang === 'ru'
                      ? 'Бренды холдинга INSO'
                      : lang === 'uz'
                      ? 'INSO xolding brendlari'
                      : lang === 'zh'
                      ? 'INSO 集团控股品牌'
                      : 'INSO Holding Brands'}
                  </h3>
                  <span className="text-[0.625rem] px-2 py-0.5 rounded-full bg-teal-400/10 text-teal-300 border border-teal-400/20 font-[family-name:var(--font-mono)]">
                    6
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileBrandsDrawerOpen(false)}
                  className="p-1.5 rounded-xl bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  aria-label={lang === 'ru' ? 'Закрыть' : lang === 'zh' ? '关闭' : 'Close'}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Accordion Body */}
              <div className="p-4 sm:p-5 overflow-y-auto divide-y divide-white/10">
                {HERO_BRAND_ITEMS.map((item) => {
                  const isExpanded = mobileAccordionBrand === item.id;
                  const sb = SUBBRANDS.find((s) => s.id === item.id);
                  if (!sb) return null;

                  return (
                    <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileAccordionBrand(isExpanded ? null : item.id)
                        }
                        className="w-full flex items-center justify-between py-1 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-[family-name:var(--font-mono)] text-[0.6875rem] font-bold text-teal-300 w-14 shrink-0">
                            {sb.shortCode}
                          </span>
                          <span
                            className={`text-sm font-semibold transition-colors ${
                              isExpanded ? 'text-teal-200' : 'text-white'
                            }`}
                          >
                            {item.displayName}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                            isExpanded ? 'rotate-180 text-teal-300' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden pt-2 pb-1 pl-3.5 border-l-2 border-teal-400/40 ml-2"
                          >
                            <div className="text-[0.6875rem] font-medium text-teal-300 mb-1">
                              {sb.badge[lang] || sb.badge.ru}
                            </div>
                            <p className="text-xs text-slate-300/90 leading-relaxed">
                              {sb.description[lang] || sb.description.ru}
                            </p>
                            <div className="mt-3">
                              <Link
                                href={sb.id === 'service' ? 'mailto:registration@inso.uz' : `/portfolio?subbrand=${sb.id}&lang=${lang}`}
                                onClick={() => setMobileBrandsDrawerOpen(false)}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-teal-200 transition-colors"
                              >
                                <span>
                                  {sb.id === 'service' ? t.serviceContact : lang === 'ru'
                                    ? 'Смотреть продукцию бренда'
                                    : lang === 'uz'
                                    ? 'Brend mahsulotlarini koʻrish'
                                    : 'View Brand Products'}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* =====================================================================
          2.4 COMPACT COMPANY LICENSES & CERTIFICATES MODAL DIALOG
         ===================================================================== */}
      <AnimatePresence>
        {licensesModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Dark translucent backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLicensesModalOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl rounded-3xl bg-[#07182C] border border-white/20 p-5 sm:p-7 text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] z-10 max-h-[90vh] flex flex-col overflow-hidden isolate"
            >
              {/* Official regulatory watermark seal */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-20 -right-20 w-80 h-80 opacity-[0.05] mix-blend-screen -z-10"
              >
                <Image
                  src="/photos/bg-element.svg"
                  alt=""
                  width={320}
                  height={320}
                  className="w-full h-full object-contain"
                  priority={false}
                />
              </div>

              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[var(--inso-dark-accent)]" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-normal">
                      {lang === 'ru'
                        ? 'Лицензии и сертификаты компании'
                        : lang === 'uz'
                        ? 'Kompaniyaning litsenziya va sertifikatlari'
                        : 'Company Licenses & Certificates'}
                    </h3>
                    <p className="text-xs text-slate-300/80 mt-0.5">
                      {lang === 'ru'
                        ? 'Официальные государственные и международные разрешительные документы INSO Group'
                        : lang === 'uz'
                        ? 'INSO Group kompaniyasining rasmiy davlat va xalqaro ruxsatnomalari'
                        : 'Official state and international regulatory credentials of INSO Group'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setLicensesModalOpen(false)}
                  className="p-1.5 rounded-xl bg-white/10 text-slate-300 hover:text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                  aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Documents List */}
              <div className="py-4 space-y-3.5 overflow-y-auto divide-y divide-white/10">
                {COMPANY_LICENSES.map((doc) => (
                  <div
                    key={doc.id}
                    className="pt-3.5 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/30 transition-all"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-white">
                          {doc.title[lang] || doc.title.ru}
                        </span>
                        {doc.fileSize && (
                          <span className="text-[0.625rem] font-bold px-2 py-0.5 rounded-md bg-teal-400/10 text-teal-300 border border-teal-400/20 font-[family-name:var(--font-mono)]">
                            {doc.fileSize}
                          </span>
                        )}
                        {doc.statusLabel && (
                          <span className="text-[0.625rem] font-medium px-2 py-0.5 rounded-md bg-white/10 text-slate-300">
                            {doc.statusLabel[lang] || doc.statusLabel.ru}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-teal-200/90 font-medium">
                        {doc.authority[lang] || doc.authority.ru}
                      </div>
                      <p className="text-[0.6875rem] sm:text-xs text-slate-300/80 leading-relaxed">
                        {doc.details[lang] || doc.details.ru}
                      </p>
                    </div>

                    <div className="shrink-0 sm:self-center">
                      {doc.fileUrl ? (
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-teal-400/15 hover:bg-teal-400/25 border border-teal-400/30 text-xs font-semibold text-teal-200 hover:text-white transition-all whitespace-nowrap shadow-xs"
                        >
                          <span>
                            {lang === 'ru'
                              ? 'Открыть документ'
                              : lang === 'uz'
                              ? 'Hujjatni ochish'
                              : 'Open Document'}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-teal-300" />
                        </a>
                      ) : (
                        <a
                          href="mailto:registration@inso.uz"
                          onClick={() => setLicensesModalOpen(false)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                        >
                          <span>
                            {lang === 'ru'
                              ? 'Запросить скан'
                              : lang === 'uz'
                              ? 'Nusxa soʻrash'
                              : 'Request Copy'}
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400 shrink-0">
                <div className="flex items-center gap-1.5 text-[0.6875rem]">
                  <ShieldCheck className="w-4 h-4 text-teal-300 shrink-0" />
                  <span>
                    {lang === 'ru'
                      ? 'Оригиналы документов зарегистрированы в Минздраве РУз'
                      : lang === 'uz'
                      ? 'Hujjatlarning asl nusxalari OʻzR SSVda roʻyxatdan oʻtgan'
                      : 'Original credentials registered with MoH Uzbekistan'}
                  </span>
                </div>
                <a
                  href="#contacts"
                  onClick={() => setLicensesModalOpen(false)}
                  className="text-teal-300 hover:text-teal-200 font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <span>
                    {lang === 'ru'
                      ? 'Запросить пакет документов'
                      : lang === 'uz'
                      ? 'Toʻliq paketni soʻrash'
                      : 'Request Full Package'}
                  </span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <InsoScrollPalette animatedHero={animatedHero}>
      {/* 02. CORPORATE VALUES (#values) — Curtain 1 */}
      <InsoSectionCurtain zIndex={11} tone="a" anchorId="values" isFirst>
        <InsoValues lang={lang} />
      </InsoSectionCurtain>

      {/* =====================================================================
          03. ABOUT US (#about): SWISS EDITORIAL HERITAGE + TIMELINE — Curtain 2
         ===================================================================== */}
      <InsoSectionCurtain zIndex={12} tone="b" anchorId="about">
      <section
        id="about"
        className="scroll-mt-20 py-10 sm:py-12 lg:py-[clamp(1.75rem,3.5svh,3rem)] lg:min-h-[min(calc(100svh-5rem),54rem)] lg:flex lg:flex-col lg:justify-center text-slate-900"
      >
        <div className="max-w-[85rem] w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-8 lg:space-y-[clamp(1.75rem,3.6svh,2.75rem)]">
          {/* Part 1 & 2: Editorial Split — Title & Narrative Left (5 cols), 16:9 Story Video Right (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="hero-eyebrow !mb-2 text-xs font-semibold text-[var(--inso-badge-color)] uppercase tracking-[0.16em]">
                <span>{dict.about.badge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.25rem] xl:text-[2.5rem] font-normal tracking-tight leading-[1.1] text-balance font-serif italic text-[var(--inso-accent-italic)]">
                <em className="font-serif italic font-normal text-[var(--inso-accent-italic)]">{dict.about.title}</em>
              </h2>

              <p className="text-sm sm:text-base xl:text-[1.0625rem] text-slate-600 font-normal leading-relaxed max-w-lg pt-1">
                {dict.about.lead}
              </p>
            </div>

            <div className="lg:col-span-7">
              <InsoStoryVideo lang={lang} caption={dict.about.videoCaption} />
            </div>
          </div>

          {/* Part 3: Connected Horizontal Timeline (Solid past -> Concentric current -> Dashed future) */}
          <div className="pt-2 sm:pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0">
              {INSO_MILESTONES.map((milestone) => (
                <div key={milestone.year} className="flex flex-col">
                  {/* Horizontal Connector Rail + Node Dot */}
                  <div className="hidden lg:flex items-center h-5 mb-4">
                    {milestone.isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="relative z-10 w-5 h-5 rounded-full bg-[var(--inso-bg-surface,#F7F4EE)] border-2 border-[var(--inso-primary)] flex items-center justify-center shrink-0"
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--inso-primary)]" />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`relative z-10 w-2.5 h-2.5 rounded-full shrink-0 ${
                          milestone.isFuture ? 'bg-slate-400' : 'bg-[var(--inso-primary)]'
                        }`}
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`flex-1 h-0 border-t-[1.5px] ${
                        milestone.isCurrent || milestone.isFuture
                          ? 'border-dashed border-slate-300'
                          : 'border-solid border-[var(--inso-primary)]/80'
                      }`}
                    />
                  </div>

                  {/* Mobile / Tablet subtle top rule + dot */}
                  <div className="flex lg:hidden items-center gap-2.5 mb-3 pt-4 border-t border-slate-200">
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        milestone.isFuture ? 'bg-slate-400' : 'bg-[var(--inso-primary)]'
                      }`}
                    />
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {milestone.year}
                    </span>
                  </div>

                  <div className="lg:pr-7">
                    <div
                      className={`hidden lg:block text-2xl sm:text-3xl lg:text-[2rem] tracking-tight leading-none tabular-nums ${
                        milestone.isCurrent
                          ? 'font-extrabold text-[var(--inso-primary)]'
                          : milestone.isFuture
                          ? 'font-semibold text-slate-400'
                          : 'font-bold text-slate-900'
                      }`}
                    >
                      {milestone.year}
                    </div>

                    <h3 className="text-[0.9375rem] sm:text-base font-bold text-slate-900 lg:mt-3 leading-snug">
                      {milestone.title[lang]}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {milestone.desc[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </InsoSectionCurtain>

      {/* 04. INFRASTRUCTURE & LOGISTICS (#credentials) — Curtain 3 */}
      <InsoSectionCurtain zIndex={13} tone="a" anchorId="credentials">
        <InsoCredentials lang={lang} />
      </InsoSectionCurtain>

      {/* 04. SUBBRANDS & BUSINESS LINES (#subbrands, #brands) — Full-bleed Dark Curtain */}
      <InsoSectionCurtain zIndex={14} tone="dark" anchorId="subbrands" allowTransform={false}>
        <InsoBusinessLines lang={lang} />
      </InsoSectionCurtain>

      {/* 05. LEADERSHIP (#leadership) */}
      <InsoSectionCurtain zIndex={15} tone="a" anchorId="leadership">
        <InsoLeadership lang={lang} />
      </InsoSectionCurtain>

      {/* 06. NEWS & PRESS CENTER (#news) — Business momentum after leadership */}
      <InsoSectionCurtain zIndex={16} tone="b" anchorId="news">
        <InsoNews lang={lang} />
      </InsoSectionCurtain>

      {/* 08. CAREERS (#career) */}
      <InsoSectionCurtain zIndex={17} tone="a" anchorId="career">
        <InsoCareers
          lang={lang}
          onApply={(trackTitle) => {
            contactRef.current?.applyPreset(
              'career',
              trackTitle ? `${dict.career.tracksTitle}: ${trackTitle}` : undefined
            );
          }}
        />
      </InsoSectionCurtain>

      {/* 08. PARTNER FAQ & 09. CONTACT FORM (#faq, #contacts) */}
      <InsoSectionCurtain zIndex={18} tone="b" anchorId="faq">
        <InsoPartnerContact ref={contactRef} lang={lang} directMail={directMail} />
      </InsoSectionCurtain>

      {/* FOOTER */}
      <InsoSectionCurtain zIndex={19} tone="footer" anchorId="footer" isLast>
        <InsoFooter
          lang={lang}
          onDocuments={() => setLicensesModalOpen(true)}
          onContactClick={togglePalette}
        />
      </InsoSectionCurtain>
      </InsoScrollPalette>
    </div>
  );
}
