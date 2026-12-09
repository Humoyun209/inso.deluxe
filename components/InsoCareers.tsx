'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '@/lib/insopharm-data';
import { getDictionary } from '@/locales';

export default function InsoCareers({
  lang,
  onApply,
}: {
  lang: Language;
  onApply?: (trackTitle?: string) => void;
}) {
  const t = getDictionary(lang).career;

  const handleApply = (trackTitle?: string) => {
    if (onApply) {
      onApply(trackTitle);
      document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const subject = trackTitle ? `INSO Career · ${trackTitle}` : 'INSO Career · CV';
    window.location.href = `mailto:hr@inso.uz?subject=${encodeURIComponent(subject)}`;
  };

  return (
    <section
      id="career"
      aria-labelledby="career-title"
      className="scroll-mt-20 pt-10 sm:pt-14 lg:pt-18 pb-12 sm:pb-16 lg:pb-20 text-slate-900"
    >
      <div className="max-w-[85rem] w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
        {/* =================================================================
            1. EDITORIAL HERO BANNER (Blended Dark Navy + Right Team Photo)
           ================================================================= */}
        <div className="relative rounded-2xl overflow-hidden inso-vision-banner border border-slate-200/40 shadow-xs isolate min-h-[340px] sm:min-h-[380px] grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Right-side blended background photo */}
          <div className="relative md:absolute md:inset-y-0 md:right-0 md:w-[58%] min-h-[240px] md:min-h-full order-2 md:order-none">
            <Image
              src="/assets/photos/team-mentoring-dialogue.jpg"
              alt={t.photoMentoringCaption}
              fill
              sizes="(min-width: 1280px) 780px, (min-width: 768px) 58vw, 100vw"
              className="object-cover object-center brightness-[0.88]"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 bg-gradient-to-r from-[var(--inso-midnight,#0A1930)] via-[var(--inso-midnight,#0A1930)]/55 via-30% to-transparent"
            />
            <div
              aria-hidden="true"
              className="md:hidden absolute inset-0 bg-gradient-to-b from-[var(--inso-midnight,#0A1930)]/70 via-transparent to-transparent"
            />
          </div>

          {/* Left panel with footer-style watermark emblem */}
          <div className="relative z-10 md:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-24 -left-16 sm:-bottom-28 sm:-left-12 w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] opacity-[0.05] mix-blend-screen -z-10"
            >
              <Image
                src="/photos/bg-element.svg"
                alt=""
                width={460}
                height={460}
                className="w-full h-full object-contain"
                priority={false}
              />
            </div>

            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--inso-dark-accent)]">
              <span aria-hidden="true" className="h-px w-6 bg-[var(--inso-dark-accent)]" />
              <span>{t.badge}</span>
            </div>

            <div className="space-y-4 max-w-xl">
              <h2
                id="career-title"
                className="text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.15] font-normal tracking-tight text-white text-balance font-serif italic"
              >
                <em className="font-serif italic font-normal text-white">
                  {t.titleMain} {t.titleAccent}
                </em>
              </h2>

              <p className="text-sm sm:text-[0.9375rem] text-white/75 font-light leading-relaxed max-w-md">
                {t.ctaDesc}
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => handleApply()}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[var(--inso-primary)] px-6 py-2.5 text-xs sm:text-sm font-semibold hover:bg-[var(--inso-bg-surface)] transition-colors cursor-pointer shadow-sm group"
                >
                  <span>{t.ctaButton}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href="mailto:hr@inso.uz"
                  className="text-xs sm:text-sm font-medium text-white/80 hover:text-white underline underline-offset-4 decoration-white/30 transition-colors"
                >
                  hr@inso.uz
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================
            2. OPEN CAREER TRACKS (4 Clean White Cards with Circular Arrow)
           ================================================================= */}
        <div className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="text-xl sm:text-2xl lg:text-[1.625rem] font-serif italic font-normal tracking-tight text-[var(--inso-accent-italic)]">
              {t.tracksTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 font-normal">
              {t.tracksSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {t.tracks.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => handleApply(track.title)}
                className="group text-left p-5 sm:p-6 rounded-2xl bg-white hover:bg-white border border-[var(--inso-border-subtle)] hover:border-[var(--inso-primary)]/50 transition-all flex flex-col justify-between gap-6 cursor-pointer shadow-[0_6px_20px_-14px_rgba(17,36,77,0.14)] hover:shadow-[0_14px_30px_-14px_rgba(17,36,77,0.22)]"
              >
                <div className="space-y-1.5">
                  <div className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[var(--inso-primary)]/80">
                    {track.subbrand}
                  </div>
                  <div className="text-base sm:text-[1.0625rem] font-bold text-slate-900 group-hover:text-[var(--inso-primary)] transition-colors leading-snug">
                    {track.title}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-slate-500 font-normal">
                    {track.location}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-slate-200 group-hover:border-[var(--inso-primary)] group-hover:bg-[var(--inso-primary)] text-[var(--inso-primary)] group-hover:text-white flex items-center justify-center transition-all shrink-0">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
