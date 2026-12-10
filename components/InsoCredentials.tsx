'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '@/lib/insopharm-data';
import { getDictionary } from '@/locales';

export default function InsoCredentials({ lang }: { lang: Language }) {
  const t = getDictionary(lang).distribution;

  const metrics = [
    { val: t.metric1Val, label: t.metric1Label },
    { val: t.metric2Val, label: t.metric2Label },
    { val: t.metric3Val, label: t.metric3Label },
    { val: t.metric4Val, label: t.metric4Label },
  ];

  const photoBadgeClass =
    'pointer-events-none absolute bottom-2.5 left-2.5 z-10 inline-flex items-center max-w-[calc(100%-1.25rem)] px-2.5 py-1 rounded-md bg-[#0D1B34]/82 backdrop-blur-md text-white/95 text-[0.6875rem] font-medium tracking-wide border border-white/10 truncate';

  const brandChips = [
    { label: 'HB', href: `/brands/hb?lang=${lang}`, external: false },
    { label: 'INOM', href: `/brands/inom?lang=${lang}`, external: false },
    { label: 'LPS', href: `/brands/lps?lang=${lang}`, external: false },
    { label: 'Neues Leben', href: 'https://www.neuesleben.uz/', external: true },
  ];

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-title"
      className="scroll-mt-20 py-7 sm:py-9 lg:py-[clamp(1.35rem,2.8svh,2.5rem)] lg:min-h-[min(calc(100svh-5rem),54rem)] lg:flex lg:flex-col lg:justify-center text-[#132342]"
    >
      <div className="mx-auto max-w-[85rem] w-full px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6 lg:space-y-[clamp(1.2rem,2.4svh,2.1rem)]">
        {/* =================================================================
            1. SECTION HEADER
           ================================================================= */}
        <div className="space-y-1.5">
          <div className="hero-eyebrow !mb-1.5 text-xs font-semibold text-[#132342]/75 uppercase tracking-[0.16em]">
            <span>{t.badge}</span>
          </div>
          <h2
            id="credentials-title"
            className="text-3xl sm:text-4xl lg:text-[2.15rem] xl:text-[2.375rem] font-serif italic font-normal text-[#132342] tracking-[-0.02em] leading-[1.1] text-balance"
          >
            {t.title}
          </h2>
        </div>

        {/* =================================================================
            2. MIDDLE SPLIT GRID (1+2 Photo Collage Left + 3 Ecosystem Pillars Right)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_1fr] gap-7 lg:gap-11 items-center">
          {/* Left Column: 1 Large Photo Left + 2 Stacked Photos Right */}
          <div className="grid grid-cols-1 sm:grid-cols-[1.32fr_1fr] gap-2.5 sm:gap-3 lg:h-[clamp(18.5rem,45svh,26.5rem)]">
            {/* Primary Left Photo: Medical Promotion Team Meeting */}
            <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full rounded-2xl overflow-hidden bg-[#E7E5DF] border border-[#132342]/12 shadow-xs">
              <Image
                src="/assets/photos/promo-team-ecosystem.jpg"
                alt={t.promoPhotoBadge}
                fill
                sizes="(min-width: 1024px) 32vw, 100vw"
                className="object-cover object-[52%_32%] saturate-[0.95] contrast-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0D1B34]/60 via-[#0D1B34]/20 to-transparent"
              />
              <span className={photoBadgeClass}>{t.promoPhotoBadge}</span>
            </div>

            {/* Right Stacked Column: Inso Service Product Box + GDP Serialization */}
            <div className="grid grid-cols-2 sm:grid-cols-1 sm:grid-rows-2 gap-2.5 sm:gap-3 sm:h-full">
              {[
                {
                  src: '/assets/photos/inso-service-product-box.png',
                  alt: t.servicePhotoBadge,
                  imgClass: 'object-center saturate-[0.96] contrast-[1.04]',
                },
                {
                  src: '/assets/pharma/warehouse-scanning.jpg',
                  alt: t.gdpPhotoBadge,
                  imgClass: 'object-[35%_22%] saturate-[0.94] contrast-[1.03]',
                },
              ].map((tile) => (
                <div
                  key={tile.src}
                  className="relative aspect-[16/10] sm:aspect-auto sm:h-full rounded-xl overflow-hidden bg-[#E7E5DF] border border-[#132342]/12 shadow-xs"
                >
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    fill
                    sizes="(min-width: 1024px) 21vw, 50vw"
                    className={`object-cover ${tile.imgClass}`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0D1B34]/60 via-[#0D1B34]/18 to-transparent"
                  />
                  <span className={photoBadgeClass}>{tile.alt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 3 Ecosystem Pillars (01 Service · 02 Promotion · 03 GDP Logistics) */}
          <div className="flex flex-col justify-center">
            {/* 01 · Inso Service */}
            <div className="space-y-2 pb-4 xl:pb-4.5">
              <h3 className="text-base sm:text-lg xl:text-[1.125rem] font-bold text-[#132342] tracking-tight leading-snug">
                {t.serviceTitle}
              </h3>
              <p className="text-xs sm:text-[0.8125rem] xl:text-[0.875rem] text-[#132342]/75 leading-relaxed font-normal">
                {t.serviceDesc}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={`/brands/service?lang=${lang}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#132342] hover:bg-[#1c335e] text-white px-4 py-2 text-xs font-semibold transition-colors shadow-xs"
                >
                  <span>{t.serviceBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href="mailto:registration@inso.uz?subject=CTD%20Registration%20Inquiry"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#132342] hover:opacity-75 underline underline-offset-4 decoration-[#132342]/30 hover:decoration-[#132342] transition-all"
                >
                  <span>{t.serviceLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 02 · Медицинская промоция — 4 бренда */}
            <div className="border-t border-[#132342]/12 py-4 xl:py-4.5 space-y-2">
              <h3 className="text-base sm:text-lg xl:text-[1.125rem] font-bold text-[#132342] tracking-tight leading-snug">
                {t.promoTitle}
              </h3>
              <p className="text-xs sm:text-[0.8125rem] xl:text-[0.875rem] text-[#132342]/75 leading-relaxed font-normal">
                {t.promoDesc}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {brandChips.map((chip) =>
                  chip.external ? (
                    <a
                      key={chip.label}
                      href={chip.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-0.5 rounded-md border border-[#132342]/18 bg-white/60 hover:bg-white text-[0.75rem] font-medium text-[#132342] transition-colors"
                    >
                      {chip.label}
                    </a>
                  ) : (
                    <Link
                      key={chip.label}
                      href={chip.href}
                      className="px-2.5 py-0.5 rounded-md border border-[#132342]/18 bg-white/60 hover:bg-white text-[0.75rem] font-medium text-[#132342] transition-colors"
                    >
                      {chip.label}
                    </Link>
                  )
                )}

                <Link
                  href={`/brands/lps?lang=${lang}`}
                  className="inline-flex items-center gap-1 ml-1 text-xs font-semibold text-[#132342] hover:opacity-75 underline underline-offset-4 decoration-[#132342]/30 hover:decoration-[#132342] transition-all"
                >
                  <span>{t.promoLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* 03 · GDP-Дистрибуция и логистика */}
            <div className="border-t border-[#132342]/12 pt-4 xl:pt-4.5 space-y-2">
              <h3 className="text-base sm:text-lg xl:text-[1.125rem] font-bold text-[#132342] tracking-tight leading-snug">
                {t.logisticsTitle}
              </h3>
              <p className="text-xs sm:text-[0.8125rem] xl:text-[0.875rem] text-[#132342]/75 leading-relaxed font-normal">
                {t.logisticsDesc}
              </p>
              <div className="pt-0.5">
                <a
                  href="/license/inso_gdp.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#132342] hover:opacity-75 underline underline-offset-4 decoration-[#132342]/30 hover:decoration-[#132342] transition-all"
                >
                  <span>{t.pdfAction}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================
            3. BOTTOM METRICS SHOWCASE (4-column hairline grid, zero cards)
           ================================================================= */}
        <div className="border-t border-[#132342]/12">
          <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-[#132342]/12">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className={`py-4 sm:py-5 lg:py-[clamp(1rem,2svh,1.65rem)] px-3 sm:px-6 text-center ${
                  idx % 2 === 0 ? 'border-r border-[#132342]/12 lg:border-r-0' : ''
                } ${idx < 2 ? 'border-b border-[#132342]/12 lg:border-b-0' : ''}`}
              >
                <div className="font-serif italic font-normal text-2xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.5rem] text-[#132342] tracking-[-0.02em] leading-[1.08]">
                  {metric.val}
                </div>
                <div className="mt-2 text-xs sm:text-[0.8125rem] text-[#132342]/75 font-normal leading-snug max-w-[26ch] mx-auto">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
