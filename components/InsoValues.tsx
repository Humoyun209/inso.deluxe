'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CORE_VALUES, type Language } from '@/lib/insopharm-data';
import { getDictionary } from '@/locales';

const CULTURE_MEDIA = [
  {
    // 01 · Верность принципам / Halollik / Integrity
    src: '/assets/photos/team-specialists-women.jpg',
    objectPosition: 'object-[50%_20%]',
  },
  {
    // 02 · Уважение / Hurmat / Respect
    src: '/assets/photos/team-training-session.jpg',
    objectPosition: 'object-center',
  },
  {
    // 03 · Надёжность / Işonç / Reliability
    src: '/assets/photos/team-specialists-men.jpg',
    objectPosition: 'object-[50%_20%]',
  },
  {
    // 04 · Смелость / Jasorat / Courage
    src: '/assets/photos/partner-negotiation-1.jpg',
    objectPosition: 'object-[center_22%]',
  },
  {
    // 05 · Целеустремлённость / Maqsadga intiliş / Purpose
    src: '/assets/photos/team-consultation.jpg',
    objectPosition: 'object-[center_20%]',
  },
  {
    // 06 · Инновации / Innovatsiya / Innovation
    src: '/assets/photos/team-training-lps.jpg',
    objectPosition: 'object-[55%_25%]',
  },
] as const;

export default function InsoValues({ lang }: { lang: Language }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dict = getDictionary(lang);
  const copy = dict.visionValues;
  const captions = dict.career.valueCaptions;
  const activeStepNumber = String(activeIndex + 1).padStart(2, '0');

  return (
    <section
      id="values"
      aria-labelledby="values-title"
      className="scroll-mt-20 py-8 sm:py-10 lg:py-[clamp(1.75rem,3.5svh,3rem)] lg:min-h-[min(calc(100svh-5rem),54rem)] lg:flex lg:flex-col lg:justify-center text-[#132342]"
    >
      <div className="max-w-[85rem] w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-9 lg:space-y-[clamp(1.75rem,3.4svh,2.75rem)]">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
          <div className="lg:col-span-6 space-y-2">
            <div className="hero-eyebrow !mb-2 text-xs font-semibold text-[#132342]/75 uppercase tracking-[0.16em]">
              <span>{copy.valuesBadge}</span>
            </div>
            <h2
              id="values-title"
              className="text-3xl sm:text-4xl lg:text-[2.25rem] xl:text-[2.5rem] font-normal tracking-tight leading-[1.1] font-serif italic text-[var(--inso-accent-italic)]"
            >
              <em className="font-serif italic font-normal text-[var(--inso-accent-italic)]">
                {copy.valuesMain} {copy.valuesAccent}
              </em>
            </h2>
          </div>

          <p className="lg:col-span-6 text-sm sm:text-[0.9375rem] xl:text-base text-slate-600 font-normal leading-relaxed max-w-xl lg:pb-1">
            {copy.valuesDesc}
          </p>
        </div>

        {/* 6 Corporate Values & Team Culture Diptych */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Clean Photo Frame + Caption + 6 Thumbnails */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-slate-900 border border-slate-200/80 shadow-[0_18px_45px_-24px_rgba(17,36,77,0.22)]">
              {CULTURE_MEDIA.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <Image
                    key={item.src}
                    src={item.src}
                    alt={captions[idx] ?? copy.photoAlt}
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    aria-hidden={!active}
                    className={`object-cover ${item.objectPosition} will-change-[opacity,transform] transition-[opacity,transform] duration-300 ease-out ${
                      active
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.015] z-0 pointer-events-none'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-0.5">
              <p className="text-xs sm:text-sm text-slate-600 font-normal flex items-baseline gap-2.5 min-h-[2.5rem] sm:min-h-[1.5rem]">
                <span className="font-bold text-[var(--inso-primary)] tabular-nums shrink-0">
                  {activeStepNumber}
                </span>
                <span>{captions[activeIndex]}</span>
              </p>

              {/* Compact Interactive Thumbnails for all 6 values */}
              <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                {CULTURE_MEDIA.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={CORE_VALUES[idx]?.title[lang] ?? `Value ${idx + 1}`}
                      aria-pressed={active}
                      className={`relative w-11 h-8 rounded-md overflow-hidden border transition-opacity cursor-pointer ${
                        active
                          ? 'border-2 border-[var(--inso-primary)] opacity-100 shadow-xs'
                          : 'border-slate-200 opacity-60 hover:opacity-95'
                      }`}
                    >
                      <Image
                        src={item.src}
                        alt=""
                        fill
                        sizes="44px"
                        className={`object-cover ${item.objectPosition}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive 6 Corporate Values Accordion */}
          <div className="lg:col-span-6 lg:min-h-[450px] flex flex-col justify-center">
            <div className="divide-y divide-[var(--inso-border-subtle)]">
              {CORE_VALUES.map((val, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={val.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={active}
                    className="w-full text-left py-3 sm:py-3.5 group cursor-pointer"
                  >
                    <div
                      className={`pl-4 sm:pl-5 border-l-[3px] transition-colors duration-200 ${
                        active
                          ? 'border-[var(--inso-primary)]'
                          : 'border-transparent group-hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span
                          className={`text-xs font-semibold tabular-nums transition-colors duration-200 shrink-0 ${
                            active
                              ? 'text-[var(--inso-primary)]'
                              : 'text-slate-400 group-hover:text-slate-600'
                          }`}
                        >
                          {val.number}
                        </span>
                        <span
                          className={`font-serif italic text-lg sm:text-[1.3125rem] tracking-tight transition-colors duration-200 ${
                            active
                              ? 'text-[var(--inso-accent-italic)] font-normal'
                              : 'text-slate-500 group-hover:text-slate-800 font-normal'
                          }`}
                        >
                          {val.title[lang] || val.title.en}
                        </span>
                      </div>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pl-7 pt-1.5 text-sm text-slate-600 leading-relaxed font-normal max-w-md">
                            {val.description[lang] || val.description.en}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
