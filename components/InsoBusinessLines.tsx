'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SUBBRANDS, type Language, type SubbrandId } from '@/lib/insopharm-data';
import { getDictionary } from '@/locales';

interface BrandSlide {
  src: string;
  caption: Record<Language, string>;
}

const BRAND_TAGS: Record<SubbrandId, Record<Language, string>> = {
  inom: {
    ru: 'АПТЕЧНЫЙ ПОРТФЕЛЬ',
    uz: 'DORIXONA PORTFELI',
    en: 'PHARMACY PORTFOLIO',
    zh: '药房终端管线',
  },
  hb: {
    ru: 'ОРИГИНАЛЬНЫЕ RX',
    uz: 'ORIGINAL RX',
    en: 'ORIGINAL RX',
    zh: '原研处方药',
  },
  lps: {
    ru: 'ГОСПИТАЛЬНЫЙ СЕГМЕНТ',
    uz: 'GOSPITAL SEGMENT',
    en: 'HOSPITAL CARE',
    zh: '医院重症板块',
  },
  greenwell: {
    ru: 'БАДЫ · США',
    uz: 'BFQ · AQSH',
    en: 'SUPPLEMENTS · USA',
    zh: '膳食营养 · 美国',
  },
  nl: {
    ru: 'GDP-ЛОГИСТИКА',
    uz: 'GDP-LOGISTIKA',
    en: 'GDP LOGISTICS',
    zh: 'GDP 合规物流',
  },
  service: {
    ru: 'РЕГУЛЯТОРИКА И CTD',
    uz: 'REGULYATORIKA VA CTD',
    en: 'REGULATORY & CTD',
    zh: '注册准入与 CTD',
  },
};

const ROLE_COPY: Record<SubbrandId, Record<Language, string>> = {
  inom: {
    ru: 'Рецептурные и безрецептурные препараты для аптек и стационаров, а также нутрицевтическая линейка.',
    uz: 'Dorixonalar va shifoxonalar uchun retseptli hamda retseptsiz dorilar, shuningdek nutritsevtik vositalar.',
    en: 'Prescription and OTC medicines for community pharmacies and hospitals, plus nutraceutical lines.',
    zh: '面向药房与医疗机构的处方药与非处方药（OTC），以及专业营养素产品线。',
  },
  hb: {
    ru: 'Оригинальные препараты для кардиологии, неврологии и парентерального питания.',
    uz: 'Kardiologiya, nevrologiya va parenteral oziqlantirish uchun original preparatlar.',
    en: 'Original formulations for cardiology, neurology, and clinical parenteral nutrition.',
    zh: '心血管、神经内科及临床肠外营养治疗的原研创新药产品。',
  },
  lps: {
    ru: 'Госпитальные антибиотики, инъекционные и инфузионные растворы для отделений реанимации.',
    uz: 'Reanimatsiya va shifoxonalar uchun gospital antibiotiklar, inyeksiya va infuzion eritmalar.',
    en: 'Hospital-grade antibiotics, critical care injectables, and advanced infusion solutions.',
    zh: '重症监护及急救医疗用高等级抗生素、注射剂与输液制剂系统。',
  },
  greenwell: {
    ru: 'Премиальная американская линейка биологически активных добавок с технологией Vitaprotein®.',
    uz: 'Vitaprotein® texnologiyasiga ega AQShda ishlab chiqarilgan premium biologik faol qoʻshimchalar.',
    en: 'Premium US dietary supplements manufactured with patented Vitaprotein® absorption technology.',
    zh: '源自美国、采用Vitaprotein®高效吸收专利技术的高端膳食营养补充剂。',
  },
  nl: {
    ru: 'Оптовый импорт, лицензированное GDP-хранение и экспресс-доставка по 13 регионам Узбекистана.',
    uz: 'Ulgurji import, litsenziyalangan GDP omborxonalari va 13 ta hudud boʻylab tezkor taʼminot.',
    en: 'Licensed wholesale import, GDP cold-chain warehousing, and rapid dispatch across 13 regions.',
    zh: '高标准医药批量进口、合规GDP仓储及乌兹别克斯坦13个行政大区高效专线配送。',
  },
  service: {
    ru: 'Поиск перспективных молекул, разработка CTD-досье, клинические испытания и регистрация под ключ.',
    uz: 'Istiqbolli molekulalarni topish, CTD-hujjatlarni tayyorlash, klinik sinovlar va toʻliq roʻyxatdan oʻtkazish.',
    en: 'Target molecule sourcing, CTD dossier authoring, clinical trials coordination, and turnkey registration.',
    zh: '优势药品筛选、CTD格式申报注册卷宗撰写、临床试验协调及全流程准入获批。',
  },
};

const BRAND_SLIDES: Record<SubbrandId, BrandSlide[]> = {
  inom: [
    {
      src: '/assets/pharma/brands/photo_3_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'LARGIVIT · ИНФУЗИОННЫЙ РАСТВОР 100 МЛ',
        uz: 'LARGIVIT · INFUZION ERITMA 100 ML',
        en: 'LARGIVIT · INFUSION SOLUTION 100 ML',
        zh: 'LARGIVIT · 静脉输液制剂 100 ML',
      },
    },
    {
      src: '/assets/pharma/brands/photo_4_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'ВИВАНАРИН · АРГИНИН + ЛЕВОКАРНИТИН',
        uz: 'VIVANARIN · ARGININ + LEVOKARNITIN',
        en: 'VIVANARIN · ARGININE + LEVOCARNITINE',
        zh: 'VIVANARIN · 精氨酸与左卡尼汀注射液',
      },
    },
    {
      src: '/assets/pharma/brands/photo_5_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'А-ЛИЗИН · КОНЦЕНТРАТ ДЛЯ ИНФУЗИЙ',
        uz: 'A-LIZIN · INFUZIYA UCHUN KONSENTRAT',
        en: 'A-LYSINE · CONCENTRATE FOR INFUSION',
        zh: 'A-LYSINE · 输液用浓缩制剂',
      },
    },
  ],
  hb: [
    {
      src: '/assets/pharma/brands/photo_4_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'ВИВАНАРИН · КАРДИОНЕВРОЛОГИЯ И МЕТАБОЛИЗМ',
        uz: 'VIVANARIN · KARDIONEVROLOGIYA VA METABOLIZM',
        en: 'VIVANARIN · CARDIO-NEUROLOGY & METABOLISM',
        zh: 'VIVANARIN · 心脑血管与代谢治疗',
      },
    },
    {
      src: '/assets/pharma/brands/photo_5_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'А-ЛИЗИН · СТАЦИОНАРНАЯ ТЕРАПИЯ',
        uz: 'A-LIZIN · SHIFOXONA TERAPIYASI',
        en: 'A-LYSINE · CLINICAL HOSPITAL THERAPY',
        zh: 'A-LYSINE · 住院临床治疗制剂',
      },
    },
    {
      src: '/assets/pharma/brands/photo_3_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'LARGIVIT · ПАРЕНТЕРАЛЬНАЯ ПОДДЕРЖКА',
        uz: 'LARGIVIT · PARENTERAL QOʻLLAB-QUVVATLASH',
        en: 'LARGIVIT · PARENTERAL SUPPORT',
        zh: 'LARGIVIT · 肠外临床营养支持',
      },
    },
  ],
  lps: [
    {
      src: '/assets/pharma/brands/photo_6_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'ZINSINAT · НЕЙРОПРОТЕКЦИЯ И ИНФУЗИИ',
        uz: 'ZINSINAT · NEYROPROTEKSIYA VA INFUZIYALAR',
        en: 'ZINSINAT · NEUROPROTECTION & INFUSIONS',
        zh: 'ZINSINAT · 神经保护输液制剂',
      },
    },
    {
      src: '/assets/pharma/brands/photo_2_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'СИДЕРА · РАСТВОР ДЛЯ ИНЪЕКЦИЙ 100 МГ/5 МЛ',
        uz: 'SIDERA · INYEKSIYA UCHUN ERITMA 100 MG/5 ML',
        en: 'SIDERA · INJECTION SOLUTION 100 MG/5 ML',
        zh: 'SIDERA · 静脉注射制剂 100 MG/5 ML',
      },
    },
    {
      src: '/assets/pharma/brands/photo_5_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'А-ЛИЗИН · РЕАНИМАЦИОННЫЙ СЕГМЕНТ',
        uz: 'A-LIZIN · REANIMATSIYA SEGMENTI',
        en: 'A-LYSINE · INTENSIVE CARE PORTFOLIO',
        zh: 'A-LYSINE · 重症监护核心产品',
      },
    },
  ],
  greenwell: [
    {
      src: '/assets/pharma/brands/photo_1_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'ТЕХНОЛОГИЯ VITAPROTEIN® · США',
        uz: 'VITAPROTEIN® TEXNOLOGIYASI · AQSH',
        en: 'VITAPROTEIN® TECHNOLOGY · USA',
        zh: 'VITAPROTEIN® 专利吸收技术 · 美国',
      },
    },
    {
      src: '/assets/pharma/brands/photo_7_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'GREENWELL · VITAMIN C + ROSEHIP 900 МГ',
        uz: 'GREENWELL · VITAMIN C + ROSEHIP 900 MG',
        en: 'GREENWELL · VITAMIN C + ROSEHIP 900 MG',
        zh: 'GREENWELL · 维生素C复合玫瑰果胶囊 900 MG',
      },
    },
    {
      src: '/assets/photos/greenwell-weightloss-box.jpg',
      caption: {
        ru: 'GREENWELL · ПРЕМИАЛЬНЫЕ НУТРИЦЕВТИКИ',
        uz: 'GREENWELL · PREMIUM NUTRITSEVTIKA',
        en: 'GREENWELL · PREMIUM NUTRACEUTICALS',
        zh: 'GREENWELL · 高端膳食营养品系列',
      },
    },
  ],
  nl: [
    {
      src: '/assets/pharma/brands/photo_5_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'Прямые контракты · ПОРТФЕЛЬ NEUES LEBEN',
        uz: 'Toʻgʻridan-toʻgʻri shartnomalar · NEUES LEBEN',
        en: 'DIRECT CONTRACTS · NEUES LEBEN PORTFOLIO',
        zh: '直接直签合作 · NEUES LEBEN 产品线',
      },
    },
    {
      src: '/assets/photos/gdp-pallet-amgv.jpg',
      caption: {
        ru: 'СКЛАД 10 000 М² · СТАНДАРТ GDP WHO',
        uz: '10 000 M² OMBOR · GDP WHO STANDARTI',
        en: '10,000 M² HUB · WHO GDP COMPLIANCE',
        zh: '10,000 平方米园区 · WHO GDP 国际标准',
      },
    },
    {
      src: '/assets/pharma/brands/photo_3_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'ПОСТАВКИ ПО 13 РЕГИОНАМ УЗБЕКИСТАНА',
        uz: 'OʻZBEKISTONNING 13 HUDUDIGA TAʼMINOT',
        en: 'SUPPLY ACROSS 13 REGIONS OF UZBEKISTAN',
        zh: '覆盖乌兹别克斯坦13个大区直供配送',
      },
    },
  ],
  service: [
    {
      src: '/assets/pharma/brands/photo_2_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'РЕГИСТРАЦИЯ И ВЫВОД ПРОДУКТОВ ПОД КЛЮЧ',
        uz: 'ROʻYXATDAN OʻTKAZISH VA BOZORGA CHIQARISH',
        en: 'TURNKEY REGISTRATION & MARKET ENTRY',
        zh: '全流程药品国家注册与上市服务',
      },
    },
    {
      src: '/assets/pharma/brands/photo_6_2026-12-04_14-43-42.jpg',
      caption: {
        ru: 'ПОДГОТОВКА CTD-ДОСЬЕ И ФАРМАКОНАДЗОР',
        uz: 'CTD-HUJJATLAR VA FARMAKONAZORAT',
        en: 'CTD DOSSIER AUTHORING & PHARMACOVIGILANCE',
        zh: 'CTD 申报卷宗撰写与药物警戒合规',
      },
    },
    {
      src: '/assets/photos/office-executive-docs.jpg',
      caption: {
        ru: 'ЮРИДИЧЕСКОЕ И РЕГУЛЯТОРНОЕ СОПРОВОЖДЕНИЕ',
        uz: 'HUQUQIY VA REGULYATOR KUZATUV',
        en: 'REGULATORY AFFAIRS IN TASHKENT',
        zh: '塔什干总部专业法规与准入辅导',
      },
    },
  ],
};

// Unique image paths pre-mounted once for instant GPU crossfading across brands and slides
const UNIQUE_SLIDE_SOURCES = Array.from(
  new Set(SUBBRANDS.flatMap((brand) => BRAND_SLIDES[brand.id].map((slide) => slide.src)))
);

export default function InsoBusinessLines({ lang }: { lang: Language }) {
  const t = getDictionary(lang).businessLines;
  // Start on INSO Inom (0) or Greenwell (3)? Start at 0 (INSO Inom) or allow smooth browsing through all 6
  const [activeBrandIdx, setActiveBrandIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);

  const activeBrand = SUBBRANDS[activeBrandIdx] ?? SUBBRANDS[0];
  const slides = BRAND_SLIDES[activeBrand.id];
  const currentSlide = slides[slideIdx % slides.length] ?? slides[0];

  useEffect(() => {
    if (sliderPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [activeBrand.id, sliderPaused, slides.length]);

  const selectBrand = (idx: number) => {
    if (idx === activeBrandIdx) return;
    setActiveBrandIdx(idx);
    setSlideIdx(0);
  };

  const stepSlide = (delta: number) => {
    setSlideIdx((prev) => (prev + slides.length + delta) % slides.length);
  };

  const getBrandHref = (id: SubbrandId) =>
    id === 'service' ? 'mailto:registration@inso.uz' : `/portfolio?subbrand=${id}&lang=${lang}`;

  const getBrandActionLabel = (id: SubbrandId) =>
    id === 'service' ? t.registration : t.catalog;

  const counterLabel = `${String(activeBrandIdx + 1).padStart(2, '0')} / ${String(SUBBRANDS.length).padStart(2, '0')}`;

  return (
    <section
      id="subbrands"
      aria-labelledby="subbrands-heading"
      className="scroll-mt-20 pt-10 sm:pt-14 lg:pt-18 pb-12 sm:pb-16 lg:pb-20 text-slate-900 relative"
    >
      <div id="brands" className="absolute -top-20" />

      <div className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden inso-vision-banner border border-slate-200/40 shadow-xs isolate text-white p-6 sm:p-10 lg:p-12 xl:p-14 space-y-10 lg:space-y-12">
          {/* Subtle deep-navy radial lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_55%_at_18%_25%,rgba(37,78,150,0.28),transparent_70%),radial-gradient(ellipse_55%_60%_at_85%_75%,rgba(22,52,110,0.24),transparent_70%)]"
          />

          {/* Brand logo artifact watermarks */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-28 -right-24 sm:-bottom-36 sm:-right-20 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] lg:w-[660px] lg:h-[660px] opacity-[0.045] mix-blend-screen -z-10"
          >
            <Image
              src="/photos/bg-element.svg"
              alt=""
              width={660}
              height={660}
              className="w-full h-full object-contain"
              priority={false}
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-28 -left-24 w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] opacity-[0.03] -rotate-12 mix-blend-screen -z-10"
          >
            <Image
              src="/photos/bg-element.svg"
              alt=""
              width={400}
              height={400}
              className="w-full h-full object-contain"
              priority={false}
            />
          </div>

          {/* =================================================================
              1. SPLIT EDITORIAL HEADER
             ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--inso-dark-accent,#9FB3CC)]">
              <span aria-hidden="true" className="h-px w-7 bg-[var(--inso-dark-accent,#9FB3CC)]" />
              <span>{t.badge}</span>
            </div>

            <h2
              id="subbrands-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight leading-[1.08] text-balance font-serif italic text-white"
            >
              {t.titleMain} {t.titleAccent}
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pb-1">
            <p className="text-sm sm:text-base text-white/70 font-normal leading-relaxed max-w-lg lg:ml-auto">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* =================================================================
            2. DARK EDITORIAL SHOWCASE (Left Slider Card + Right 6-Brand Index)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Vertical Index Counter + Framed Product Slider Card */}
          <div className="lg:col-span-5 flex items-stretch gap-4 sm:gap-5">
            {/* Vertical counter rail */}
            <div className="hidden sm:flex flex-col items-center justify-start gap-4 pt-2 shrink-0 select-none">
              <span className="text-xs font-semibold tracking-[0.2em] text-white/75 tabular-nums [writing-mode:vertical-rl] rotate-180">
                {counterLabel}
              </span>
              <span aria-hidden="true" className="w-px flex-1 bg-white/15" />
            </div>

            {/* Framed Slider Card */}
            <div
              onMouseEnter={() => setSliderPaused(true)}
              onMouseLeave={() => setSliderPaused(false)}
              className="relative flex-1 rounded-2xl overflow-hidden border border-white/25 bg-[#091833] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.75)] flex flex-col"
            >
              {/* Slide Photo Viewport */}
              <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#061024]">
                {UNIQUE_SLIDE_SOURCES.map((src) => {
                  const isVisible = currentSlide.src === src;
                  return (
                    <Image
                      key={src}
                      src={src}
                      alt={isVisible ? currentSlide.caption[lang] || currentSlide.caption.ru : ''}
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 38vw, 100vw"
                      aria-hidden={!isVisible}
                      className={`object-cover object-center will-change-[opacity,transform] transition-[opacity,transform] duration-300 ease-out ${
                        isVisible
                          ? 'opacity-100 scale-100 z-10'
                          : 'opacity-0 scale-[1.02] z-0 pointer-events-none'
                      }`}
                    />
                  );
                })}

                {/* Top-right slide dots & manual controls */}
                {slides.length > 1 && (
                  <>
                    <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5 rounded-full bg-[#071329]/60 backdrop-blur-md border border-white/15 px-2.5 py-1.5">
                      {slides.map((_, idx) => {
                        const active = idx === slideIdx % slides.length;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSlideIdx(idx)}
                            aria-label={`${activeBrand.name} slide ${idx + 1}`}
                            aria-pressed={active}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              active ? 'w-5 bg-[#EFE7D6]' : 'w-1.5 bg-white/40 hover:bg-white/75'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => stepSlide(-1)}
                      aria-label="Previous slide"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#071329]/55 hover:bg-[#071329]/85 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer opacity-80 hover:opacity-100"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSlide(1)}
                      aria-label="Next slide"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#071329]/55 hover:bg-[#071329]/85 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer opacity-80 hover:opacity-100"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Bottom Caption & Action Circle */}
              <div className="relative z-20 bg-[#071329]/95 border-t border-white/15 px-5 py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-white/90 truncate">
                    {currentSlide.caption[lang] || currentSlide.caption.ru}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/50 font-normal">
                    {activeBrand.name} · {String((slideIdx % slides.length) + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </p>
                </div>

                {activeBrand.id === 'service' ? (
                  <a
                    href={getBrandHref(activeBrand.id)}
                    aria-label={getBrandActionLabel(activeBrand.id)}
                    className="w-10 h-10 rounded-full bg-[#EFE7D6] hover:bg-white text-[#0A1930] flex items-center justify-center transition-transform hover:scale-105 shrink-0 shadow-sm"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href={getBrandHref(activeBrand.id)}
                    aria-label={getBrandActionLabel(activeBrand.id)}
                    className="w-10 h-10 rounded-full bg-[#EFE7D6] hover:bg-white text-[#0A1930] flex items-center justify-center transition-transform hover:scale-105 shrink-0 shadow-sm"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: 6 Interactive Brand Rows (Stable height to avoid ResizeObserver lag) */}
          <div className="lg:col-span-7 lg:min-h-[470px] flex flex-col justify-center">
            <div className="divide-y divide-white/12">
              {SUBBRANDS.map((brand, idx) => {
                const active = idx === activeBrandIdx;
                const num = String(idx + 1).padStart(2, '0');
                const tag = BRAND_TAGS[brand.id][lang];
                const href = getBrandHref(brand.id);
                const actionLabel = getBrandActionLabel(brand.id);

                if (active) {
                  return (
                    <div
                      key={brand.id}
                      className="relative border border-white/35 bg-white/[0.045] px-5 py-5 sm:px-7 sm:py-6 my-1"
                    >
                      {/* Delicate warm top edge highlight matching mockup */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-[#EFE7D6]/80 to-transparent"
                      />

                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span className="text-xs font-semibold text-white/75 tabular-nums shrink-0">
                            {num}
                          </span>
                          <h3 className="font-serif italic font-normal text-3xl sm:text-4xl lg:text-[40px] leading-none tracking-tight text-white">
                            {brand.name}
                          </h3>
                        </div>

                        <span className="shrink-0 px-3 py-1 rounded-md bg-white text-[#0A1930] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em]">
                          {tag}
                        </span>
                      </div>

                      <p className="mt-3 pl-8 text-sm sm:text-[15px] text-white/75 font-normal leading-relaxed max-w-xl">
                        {ROLE_COPY[brand.id][lang]}
                      </p>

                      <div className="mt-4 pl-8 flex flex-wrap items-center gap-4">
                        {brand.id === 'service' ? (
                          <a
                            href={href}
                            className="inline-flex items-center gap-2 rounded-full bg-[#EFE7D6] hover:bg-white text-[#0A1930] px-5 py-2 text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                          >
                            <span>{actionLabel}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : (
                          <Link
                            href={href}
                            className="inline-flex items-center gap-2 rounded-full bg-[#EFE7D6] hover:bg-white text-[#0A1930] px-5 py-2 text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                          >
                            <span>{actionLabel}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        )}

                        {brand.id === 'nl' && (
                          <a
                            href="mailto:sales@inso.uz"
                            className="text-xs sm:text-sm font-medium text-white/75 hover:text-white underline underline-offset-4 decoration-white/30 transition-colors"
                          >
                            {t.delivery}
                          </a>
                        )}
                      </div>
                    </div>
                  );
                }

                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => selectBrand(idx)}
                    className="w-full text-left py-4 sm:py-4.5 px-2 sm:px-3 group flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="text-xs font-medium text-white/45 group-hover:text-white/75 tabular-nums shrink-0 transition-colors">
                        {num}
                      </span>
                      <span className="text-lg sm:text-xl font-medium tracking-tight text-white/85 group-hover:text-white transition-colors truncate">
                        {brand.name}
                      </span>
                    </div>

                    <span className="shrink-0 px-3 py-1 rounded-md border border-white/15 bg-white/[0.04] group-hover:border-white/30 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75 group-hover:text-white transition-colors">
                      {tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
