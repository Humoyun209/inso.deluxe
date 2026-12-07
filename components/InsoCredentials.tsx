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

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-title"
      className="scroll-mt-20 py-8 sm:py-10 lg:py-[clamp(1.5rem,3svh,2.75rem)] lg:min-h-[calc(100svh-5rem)] lg:flex lg:flex-col lg:justify-center text-[#132342]"
    >
      <div className="mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 lg:space-y-[clamp(1.35rem,2.8svh,2.5rem)]">
        {/* =================================================================
            1. SECTION HEADER (Two-column editorial grid)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.32fr_1fr] gap-4 lg:gap-12 items-end">
          <div className="space-y-2">
            <div className="hero-eyebrow !mb-2 text-xs font-semibold text-[#132342]/75 uppercase tracking-[0.16em]">
              <span>{t.badge}</span>
            </div>
            <h2
              id="credentials-title"
              className="text-3xl sm:text-4xl lg:text-[36px] xl:text-[42px] font-serif italic font-normal text-[#132342] tracking-[-0.02em] leading-[1.1] text-balance"
            >
              {t.title}
            </h2>
          </div>

          <div className="lg:pb-0.5">
            <p className="text-sm sm:text-[15px] xl:text-[15.5px] text-[#132342]/75 font-normal leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* =================================================================
            2. MIDDLE SPLIT GRID (~52% warehouse photo / ~48% GDP & delivery)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-7 lg:gap-12 items-stretch">
          {/* Left Column (~52%): Viewport-adaptive warehouse photo */}
          <div className="flex flex-col justify-between gap-2.5">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:h-[clamp(260px,43svh,415px)] rounded-2xl overflow-hidden bg-[#E7E5DF] border border-[#132342]/10">
              <Image
                src="/assets/pharma/sklad2.webp"
                alt={t.photoCaption}
                fill
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover object-center saturate-[0.88] contrast-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#132342]/[0.04]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-[13px]">
              <span className="text-[#132342]/60">{t.photoCaption}</span>
              <a
                href="#about"
                className="inline-flex items-center gap-1 font-semibold text-[#132342] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>{t.photoLink}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column (~48%): Licensing & Nationwide Delivery */}
          <div className="flex flex-col justify-center">
            {/* Block 1: Licensing & WHO GDP Standard */}
            <div className="space-y-3">
              <h3 className="text-xl xl:text-[22px] font-bold text-[#132342] tracking-tight leading-snug">
                {t.licenseTitle}
              </h3>
              <p className="text-sm xl:text-[15px] text-[#132342]/75 leading-relaxed font-normal">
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
              <h3 className="text-xl xl:text-[22px] font-bold text-[#132342] tracking-tight leading-snug">
                {t.deliveryTitle}
              </h3>
              <p className="text-sm xl:text-[15px] text-[#132342]/75 leading-relaxed font-normal">
                {t.deliveryDesc}
              </p>
              <p className="text-xs sm:text-[13px] text-[#132342]/60 font-normal leading-relaxed">
                {t.deliveryCities}
              </p>
              <div className="pt-1">
                <a
                  href="mailto:sales@inso.uz?subject=Regional%20Supply%20Inquiry"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#132342] hover:opacity-75 transition-opacity"
                >
                  <span>{t.deliveryAction}</span>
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
                <div className="font-serif italic font-normal text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] text-[#132342] tracking-[-0.02em] leading-[1.06]">
                  {metric.val}
                </div>
                <div className="mt-2.5 text-xs sm:text-[13.5px] text-[#132342]/75 font-normal leading-snug max-w-[24ch] mx-auto">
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
