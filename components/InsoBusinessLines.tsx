'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  Atom,
  Brain,
  Building2,
  Droplets,
  Factory,
  FileCheck2,
  FlaskConical,
  Globe2,
  HeartPulse,
  ShieldCheck,
  Snowflake,
  Stethoscope,
  Store,
  Warehouse,
  Zap,
} from 'lucide-react';
import {
  BRANDS_SHOWCASE,
  type BrandShowcaseItem,
  type BrandTileIconKey,
} from '@/lib/brandsData';
import type { Language } from '@/lib/insopharm-data';
import { getDictionary } from '@/locales';
import InsoBrandStage from '@/components/InsoBrandStage';

function BrandTileIcon({ icon }: { icon: BrandTileIconKey }) {
  const cls = 'w-[22px] h-[22px] sm:w-6 sm:h-6 stroke-[1.5]';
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

function BrandCtaButton({
  brand,
  lang,
}: {
  brand: BrandShowcaseItem;
  lang: Language;
}) {
  const isMail = brand.href.startsWith('mailto:');
  const isExternal = brand.href.startsWith('http://') || brand.href.startsWith('https://');
  const separator = brand.href.includes('?') ? '&' : '?';
  const href = isMail || isExternal ? brand.href : `${brand.href}${separator}lang=${lang}`;
  const className =
    'inline-flex items-center gap-2 rounded-full bg-[#F3EFE6] hover:bg-white text-[#0D1B34] px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all shadow-xs group';

  if (isMail || isExternal) {
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={className}
      >
        <span>{brand.ctaLabel[lang]}</span>
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      <span>{brand.ctaLabel[lang]}</span>
      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function BrandTilesRow({
  brand,
  lang,
  activeCategoryKey,
  onSelectCategory,
}: {
  brand: BrandShowcaseItem;
  lang: Language;
  activeCategoryKey?: string;
  onSelectCategory?: (categoryKey: string) => void;
}) {
  const isFilterable = Boolean(brand.featuredDrugs?.length && onSelectCategory);
  const gridCols = brand.tiles.length >= 4 ? 'grid-cols-2 sm:grid-cols-4 max-w-lg' : 'grid-cols-3 max-w-md';

  return (
    <div className={`grid ${gridCols} gap-2.5 sm:gap-3 items-start`}>
      {brand.tiles.map((tile, idx) => {
        const key = tile.id ?? `${tile.icon}-${idx}`;
        const active = isFilterable && tile.id === activeCategoryKey;

        if (isFilterable && tile.id) {
          return (
            <button
              key={key}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectCategory?.(tile.id as string);
              }}
              aria-pressed={active}
              className="flex flex-col items-center text-center gap-2 cursor-pointer group"
            >
              <div
                className={`w-full py-3.5 rounded-xl border flex items-center justify-center transition-all ${
                  active
                    ? 'bg-white/[0.14] border-[#93C5FD]/65 text-white shadow-[0_0_20px_rgba(147,197,253,0.2)]'
                    : 'bg-white/[0.04] border-white/10 text-white/75 group-hover:bg-white/[0.09] group-hover:text-white'
                }`}
              >
                <BrandTileIcon icon={tile.icon} />
              </div>
              <span
                className={`text-[0.6875rem] sm:text-xs leading-tight transition-colors ${
                  active ? 'text-white font-semibold' : 'text-white/70 font-normal group-hover:text-white/90'
                }`}
              >
                {tile.label[lang]}
              </span>
            </button>
          );
        }

        return (
          <div key={key} className="flex flex-col items-center text-center gap-2">
            <div className="w-full py-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/85">
              <BrandTileIcon icon={tile.icon} />
            </div>
            <span className="text-[0.6875rem] sm:text-xs text-white/75 leading-tight font-normal">
              {tile.label[lang]}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function BrandFeaturedDrugsRow({
  brand,
  lang,
  activeCategoryKey,
  selectedDrugId,
  onSelect,
}: {
  brand: BrandShowcaseItem;
  lang: Language;
  activeCategoryKey: string;
  selectedDrugId: string;
  onSelect: (id: string) => void;
}) {
  if (!brand.featuredDrugs?.length) return null;
  const filtered = brand.featuredDrugs.filter((d) => d.categoryKey === activeCategoryKey);
  if (!filtered.length) return null;

  return (
    <div className="flex flex-wrap gap-2 max-w-lg pt-1">
      {filtered.map((drug) => {
        const selected = drug.id === selectedDrugId;
        return (
          <button
            key={drug.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(drug.id);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
              selected
                ? 'bg-[#F3EFE6] text-[#0D1B34] border-[#F3EFE6] font-semibold shadow-2xs'
                : 'bg-white/[0.05] text-white/85 border-white/15 hover:bg-white/12 hover:text-white'
            }`}
          >
            <span>{drug.name[lang]}</span>
            <span className={selected ? 'text-[#0D1B34]/65' : 'text-white/50'}>
              · {drug.organLabel[lang]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function InsoBusinessLines({ lang }: { lang: Language }) {
  const t = getDictionary(lang).businessLines;
  const reducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedLpsCategory, setSelectedLpsCategory] = useState('neuro');
  const [selectedLpsDrugId, setSelectedLpsDrugId] = useState('zinsinat-lps');

  const handleSelectLpsCategory = (categoryKey: string) => {
    setSelectedLpsCategory(categoryKey);
    const lpsBrand = BRANDS_SHOWCASE.find((b) => b.id === 'lps');
    const firstDrug = lpsBrand?.featuredDrugs?.find((d) => d.categoryKey === categoryKey);
    if (firstDrug) setSelectedLpsDrugId(firstDrug.id);
  };
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Track which chapter is closest to the viewport center on desktop scroll
  useEffect(() => {
    let rafId = 0;

    const updateActiveByCenter = () => {
      rafId = 0;
      if (window.innerWidth < 1024) return;
      const targetY = window.innerHeight * 0.48;
      let bestIdx = 0;
      let bestDist = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActiveByCenter);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) scheduleUpdate();
      },
      { rootMargin: '-10% 0px -10% 0px' }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    updateActiveByCenter();

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const scrollToStep = (idx: number) => {
    setActiveIndex(idx);
    const el = stepRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  const activeBrand = BRANDS_SHOWCASE[activeIndex] ?? BRANDS_SHOWCASE[0];
  const counterText = `${activeBrand.index} / ${String(BRANDS_SHOWCASE.length).padStart(2, '0')}`;

  return (
    <section
      ref={sectionRef}
      id="subbrands"
      aria-labelledby="subbrands-heading"
      className="scroll-mt-20 pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-32 text-white relative overflow-x-clip isolate"
    >
      <div id="brands" className="absolute -top-20" />

      {/* Full-bleed clipped decorative glow & emblem backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-t-[2rem] sm:rounded-t-[2.75rem] overflow-hidden -z-10"
      >
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{
            background: `radial-gradient(ellipse 60% 55% at 75% 45%, ${activeBrand.glowColor}, transparent 72%), radial-gradient(ellipse 55% 50% at 15% 25%, rgba(37, 78, 150, 0.24), transparent 70%)`,
          }}
        />
        <div className="select-none absolute -bottom-28 -right-24 sm:-bottom-36 sm:-right-20 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] lg:w-[660px] lg:h-[660px] opacity-[0.04] mix-blend-screen">
          <Image
            src="/photos/bg-element.svg"
            alt=""
            width={660}
            height={660}
            className="w-full h-full object-contain"
            priority={false}
          />
        </div>
        <div className="select-none absolute -top-28 -left-24 w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] opacity-[0.025] -rotate-12 mix-blend-screen">
          <Image
            src="/photos/bg-element.svg"
            alt=""
            width={400}
            height={400}
            className="w-full h-full object-contain"
            priority={false}
          />
        </div>
      </div>

      <div className="max-w-[85rem] w-full mx-auto px-4 sm:px-6 lg:px-8">

          {/* =================================================================
              1. SPLIT EDITORIAL HEADER
             ================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-8 lg:pb-12">
            <div className="lg:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--inso-dark-accent,#9FB3CC)]">
                <span aria-hidden="true" className="h-px w-7 bg-[var(--inso-dark-accent,#9FB3CC)]" />
                <span>{t.badge}</span>
              </div>

              <h2
                id="subbrands-heading"
                className="text-3xl sm:text-4xl lg:text-[2.625rem] font-normal tracking-tight leading-[1.08] text-balance font-serif italic text-[#F8F6F0]"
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
              2. DESKTOP STICKY-SCROLL SHOWCASE (lg+)
             ================================================================= */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            {/* Left Side: Progress Rail + 6 Scrollable Chapters */}
            <div className="lg:col-span-6 flex items-start gap-7 xl:gap-9">
              {/* Sticky Vertical Progress Scale (01..06 + Counter) */}
              <div className="sticky top-[clamp(6.5rem,calc(50vh-140px),16rem)] self-start flex flex-col items-center pt-2 shrink-0 select-none">
                <span className="mb-4 text-xs font-semibold tracking-[0.2em] text-white/70 tabular-nums [writing-mode:vertical-rl] rotate-180">
                  {counterText}
                </span>

                <div className="relative flex items-center gap-2.5">
                  {/* Clickable step numbers */}
                  <div className="flex flex-col items-center gap-3">
                    {BRANDS_SHOWCASE.map((brand, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={brand.id}
                          type="button"
                          onClick={() => scrollToStep(idx)}
                          aria-label={`${brand.index} ${brand.name}`}
                          aria-current={active ? 'step' : undefined}
                          className={`text-[0.6875rem] font-semibold tabular-nums [writing-mode:vertical-rl] rotate-180 py-1.5 transition-colors cursor-pointer ${
                            active
                              ? 'text-[#F8F6F0]'
                              : 'text-white/30 hover:text-white/70'
                          }`}
                        >
                          {brand.index}
                        </button>
                      );
                    })}
                  </div>

                  {/* Glowing progress indicator track */}
                  <div className="relative w-1 self-stretch rounded-full bg-white/10">
                    <motion.div
                      animate={{
                        top: `${(activeIndex / BRANDS_SHOWCASE.length) * 100}%`,
                      }}
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 280, damping: 28 }
                      }
                      style={{ height: `${100 / BRANDS_SHOWCASE.length}%` }}
                      className="absolute inset-x-0 rounded-full bg-[#F8F6F0] shadow-[0_0_12px_rgba(248,246,240,0.85)]"
                    />
                  </div>
                </div>
              </div>

              {/* 6 Scrollable Brand Chapters with shallow edge fade (2rem so 01 and 06 stay 100% bright) */}
              <div
                className="flex-1 min-w-0 py-8"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0, black 2rem, black calc(100% - 2rem), transparent 100%)',
                  maskImage:
                    'linear-gradient(to bottom, transparent 0, black 2rem, black calc(100% - 2rem), transparent 100%)',
                }}
              >
                {BRANDS_SHOWCASE.map((brand, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <div
                      key={brand.id}
                      id={`brand-step-${brand.id}`}
                      ref={(el) => {
                        stepRefs.current[idx] = el;
                      }}
                      onClick={() => {
                        if (!active) scrollToStep(idx);
                      }}
                      className={`min-h-[48vh] xl:min-h-[52vh] flex flex-col justify-center py-8 border-t border-white/10 first:border-t-0 transition-opacity duration-300 ${
                        active ? 'opacity-100' : 'opacity-25 hover:opacity-55 cursor-pointer'
                      }`}
                    >
                      <div className="space-y-5">
                        {/* 1. Overline */}
                        <div
                          className="text-xs font-semibold uppercase tracking-[0.16em]"
                          style={{ color: brand.accentColor }}
                        >
                          {brand.index} / {String(BRANDS_SHOWCASE.length).padStart(2, '0')} ·{' '}
                          {brand.tag[lang]}
                        </div>

                        {/* 2. Large Serif Italic Headline (flush-left, no duplicate number) */}
                        <h3 className="font-serif italic font-normal text-[2.125rem] xl:text-[2.625rem] leading-[1.08] tracking-tight text-[#F8F6F0]">
                          {brand.name}
                        </h3>

                        {/* 3. Description */}
                        <p className="text-[0.9375rem] text-white/80 font-normal leading-relaxed max-w-md">
                          {brand.description[lang]}
                        </p>

                        {/* 4. Interactive Category Tiles & Filtered Drugs */}
                        <BrandTilesRow
                          brand={brand}
                          lang={lang}
                          activeCategoryKey={brand.featuredDrugs ? selectedLpsCategory : undefined}
                          onSelectCategory={brand.featuredDrugs ? handleSelectLpsCategory : undefined}
                        />

                        <BrandFeaturedDrugsRow
                          brand={brand}
                          lang={lang}
                          activeCategoryKey={selectedLpsCategory}
                          selectedDrugId={selectedLpsDrugId}
                          onSelect={setSelectedLpsDrugId}
                        />

                        {/* 5. Cream CTA Pill */}
                        <div className="pt-2">
                          <BrandCtaButton brand={brand} lang={lang} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Sticky Holographic Visual Stage (vertically centered in viewport) */}
            <div className="lg:col-span-6 lg:sticky lg:top-[clamp(6rem,calc(50vh-225px),14rem)] self-start">
              <InsoBrandStage
                brand={activeBrand}
                lang={lang}
                selectedDrugId={activeBrand.id === 'lps' ? selectedLpsDrugId : undefined}
              />
            </div>
          </div>

          {/* =================================================================
              3. MOBILE & TABLET SEQUENTIAL SHOWCASE (< lg, no sticky)
             ================================================================= */}
          <div className="lg:hidden space-y-12">
            {BRANDS_SHOWCASE.map((brand) => (
              <div
                key={brand.id}
                className="space-y-6 pt-8 border-t border-white/10 first:pt-0 first:border-t-0"
              >
                <InsoBrandStage
                  brand={brand}
                  lang={lang}
                  selectedDrugId={brand.id === 'lps' ? selectedLpsDrugId : undefined}
                  compact
                />

                <div className="space-y-4">
                  <div
                    className="text-xs font-semibold uppercase tracking-[0.16em]"
                    style={{ color: brand.accentColor }}
                  >
                    {brand.index} / {String(BRANDS_SHOWCASE.length).padStart(2, '0')} ·{' '}
                    {brand.tag[lang]}
                  </div>

                  <h3 className="font-serif italic font-normal text-2xl sm:text-3xl leading-[1.1] tracking-tight text-[#F8F6F0]">
                    {brand.name}
                  </h3>

                  <p className="text-sm sm:text-[0.9375rem] text-white/80 font-normal leading-relaxed">
                    {brand.description[lang]}
                  </p>

                  <BrandTilesRow
                    brand={brand}
                    lang={lang}
                    activeCategoryKey={brand.featuredDrugs ? selectedLpsCategory : undefined}
                    onSelectCategory={brand.featuredDrugs ? handleSelectLpsCategory : undefined}
                  />

                  <BrandFeaturedDrugsRow
                    brand={brand}
                    lang={lang}
                    activeCategoryKey={selectedLpsCategory}
                    selectedDrugId={selectedLpsDrugId}
                    onSelect={setSelectedLpsDrugId}
                  />

                  <div className="pt-1">
                    <BrandCtaButton brand={brand} lang={lang} />
                  </div>
                </div>
              </div>
            ))}
          </div>
      </div>
    </section>
  );
}
