'use client';

import Image from 'next/image';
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
    'pointer-events-none absolute bottom-2.5 left-2.5 z-10 inline-flex items-center max-w-[calc(100%-1.25rem)] px-2.5 py-1 rounded-md bg-[#0D1B34]/78 backdrop-blur-md text-white/95 text-[0.6875rem] font-medium tracking-wide border border-white/10 truncate';

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-title"
      className="scroll-mt-20 py-8 sm:py-10 lg:py-[clamp(1.5rem,3svh,2.75rem)] lg:min-h-[min(calc(100svh-5rem),54rem)] lg:flex lg:flex-col lg:justify-center text-[#132342]"
    >
      <div className="mx-auto max-w-[85rem] w-full px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 lg:space-y-[clamp(1.35rem,2.8svh,2.5rem)]">
        {/* =================================================================
            1. SECTION HEADER (Clean single-column headline without redundant copy)
           ================================================================= */}
        <div className="space-y-2">
          <div className="hero-eyebrow !mb-2 text-xs font-semibold text-[#132342]/75 uppercase tracking-[0.16em]">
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
            2. MIDDLE SPLIT GRID (Asymmetric 1+2 Photo Collage + Standards)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr] gap-7 lg:gap-12 items-center">
          {/* Left Column (~55%): 1 Large Photo Left + 2 Stacked Photos Right (zero overlap, clean bottom) */}
          <div className="grid grid-cols-1 sm:grid-cols-[1.42fr_1fr] gap-2.5 sm:gap-3 lg:h-[clamp(16.5rem,42svh,25.5rem)]">
            {/* Primary Left Photo: Clean Unbranded Refrigerated Fleet at Warehouse Dock */}
            <div className="relative aspect-[16/10] sm:aspect-auto sm:h-full rounded-2xl overflow-hidden bg-[#E7E5DF] border border-[#132342]/12 shadow-xs">
              <Image
                src="/assets/pharma/warehouse-fleet-dock.jpg"
                alt={t.fleetCaption}
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover object-[54%_55%] saturate-[0.95] contrast-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0D1B34]/55 via-[#0D1B34]/15 to-transparent"
              />
              <span className={photoBadgeClass}>{t.fleetCaption}</span>
            </div>

            {/* Right Stacked Column: High-Bay Storage + GDP Scanning */}
            <div className="grid grid-cols-2 sm:grid-cols-1 sm:grid-rows-2 gap-2.5 sm:gap-3 sm:h-full">
              {[
                {
                  src: '/assets/pharma/warehouse-aisle.jpg',
                  alt: t.aisleCaption,
                  imgClass: 'object-center saturate-[0.9] contrast-[1.04]',
                },
                {
                  src: '/assets/pharma/warehouse-scanning.jpg',
                  alt: t.insetCaption,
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
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    className={`object-cover ${tile.imgClass}`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0D1B34]/55 via-[#0D1B34]/15 to-transparent"
                  />
                  <span className={photoBadgeClass}>{tile.alt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (~45%): Concise Standards & Actions */}
          <div className="flex flex-col justify-center lg:pl-2">
            {/* Block 1: Licensing & WHO GDP Standard */}
            <div className="space-y-3">
              <h3 className="text-xl xl:text-[1.375rem] font-bold text-[#132342] tracking-tight leading-snug">
                {t.licenseTitle}
              </h3>
              <p className="text-sm xl:text-[0.9375rem] text-[#132342]/75 leading-relaxed font-normal">
                {t.licenseDesc}
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-1.5">
                <a
                  href="/license/inso_gdp.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#132342] hover:bg-[#1c335e] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                >
                  <span>{t.pdfAction}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="mailto:registration@inso.uz?subject=Licence%20Package%20Request"
                  className="text-xs sm:text-sm font-semibold text-[#132342] hover:text-[#132342]/75 underline underline-offset-4 decoration-[#132342]/35 hover:decoration-[#132342] transition-colors"
                >
                  {t.licenseAction}
                </a>
              </div>
            </div>

            {/* Subtle Hairline Divider */}
            <div className="my-5 xl:my-6 border-t border-[#132342]/12" />

            {/* Block 2: Nationwide Delivery */}
            <div className="space-y-2.5">
              <h3 className="text-xl xl:text-[1.375rem] font-bold text-[#132342] tracking-tight leading-snug">
                {t.deliveryTitle}
              </h3>
              <p className="text-sm xl:text-[0.9375rem] text-[#132342]/75 leading-relaxed font-normal">
                {t.deliveryDesc}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                <a
                  href="mailto:sales@inso.uz?subject=Regional%20Supply%20Inquiry"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#132342] hover:opacity-75 transition-opacity"
                >
                  <span>{t.deliveryAction}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="#about"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#132342]/75 hover:text-[#132342] underline underline-offset-4 decoration-[#132342]/30 hover:decoration-[#132342] transition-colors"
                >
                  <span>{t.photoLink}</span>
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
                className={`py-5 sm:py-6 lg:py-[clamp(1.25rem,2.4svh,2rem)] px-3 sm:px-6 text-center ${
                  idx % 2 === 0 ? 'border-r border-[#132342]/12 lg:border-r-0' : ''
                } ${idx < 2 ? 'border-b border-[#132342]/12 lg:border-b-0' : ''}`}
              >
                <div className="font-serif italic font-normal text-3xl sm:text-4xl lg:text-[2.625rem] xl:text-[2.875rem] text-[#132342] tracking-[-0.02em] leading-[1.06]">
                  {metric.val}
                </div>
                <div className="mt-2.5 text-xs sm:text-[0.84375rem] text-[#132342]/75 font-normal leading-snug max-w-[24ch] mx-auto">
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
