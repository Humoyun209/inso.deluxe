'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Images } from 'lucide-react';
import type { Language } from '@/lib/insopharm-data';
import { INSO_NEWS } from '@/lib/news-data';
import { getDictionary } from '@/locales';

export { INSO_NEWS, type NewsItem } from '@/lib/news-data';

const ALL_NEWS_LABEL: Record<Language, string> = {
  ru: 'Все новости и архив',
  uz: 'Barcha yangiliklar',
  en: 'All News & Archive',
  zh: '全部新闻与档案',
};

export default function InsoNews({ lang }: { lang: Language }) {
  const t = getDictionary(lang).news;
  const featuredItems = INSO_NEWS.slice(0, 3);

  return (
    <section
      id="news"
      aria-labelledby="news-title"
      className="scroll-mt-20 pt-10 sm:pt-14 lg:pt-18 pb-12 sm:pb-16 lg:pb-20 text-slate-900"
    >
      <div className="max-w-[85rem] w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-14">
        {/* =================================================================
            1. SECTION HEADER (Consistent Swiss Editorial Typography)
           ================================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="hero-eyebrow text-xs font-semibold text-[var(--inso-badge-color)] uppercase tracking-[0.16em]">
              <span>{t.badge}</span>
            </div>

            <h2
              id="news-title"
              className="text-2xl sm:text-3xl lg:text-[2.375rem] font-normal tracking-tight leading-[1.12] text-balance font-serif italic text-[var(--inso-accent-italic)]"
            >
              <em className="font-serif italic font-normal text-[var(--inso-accent-italic)]">
                {t.titleMain} {t.titleAccent}
              </em>
            </h2>

            <p className="text-base sm:text-[1.0625rem] text-slate-600 font-normal leading-relaxed max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          <Link
            href={`/news?lang=${lang}`}
            className="inline-flex items-center gap-2 self-start sm:self-end rounded-full border border-[#132342]/18 bg-white/80 hover:bg-[#132342] hover:text-white hover:border-[#132342] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#132342] transition-all shrink-0 shadow-2xs"
          >
            <span>{ALL_NEWS_LABEL[lang]}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* =================================================================
            2. THREE LATEST ARTICLES (Each links to its dedicated page)
           ================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {featuredItems.map((item) => (
            <Link
              key={item.id}
              href={`/news/${item.id}?lang=${lang}`}
              className="group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 border border-[var(--inso-border-subtle)] mb-4 sm:mb-5">
                  <Image
                    src={item.image}
                    alt={item.imageAlt[lang]}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                  {item.gallery && item.gallery.length > 1 && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/70 backdrop-blur-sm text-white text-[0.6875rem] font-medium px-2.5 py-1 border border-white/15">
                      <Images className="w-3 h-3" />
                      <span>{item.gallery.length}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs gap-3">
                  <span className="font-semibold text-[var(--inso-badge-color)] uppercase tracking-wider text-[0.6875rem] truncate">
                    {item.category[lang]}
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-400 font-normal shrink-0">
                    <span>{item.date[lang]}</span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-[1.1875rem] font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[var(--inso-primary)] transition-colors mt-2.5 line-clamp-2">
                  {item.title[lang]}
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed font-normal line-clamp-3">
                  {item.summary[lang]}
                </p>

                {item.tags.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag.key}
                        className="inline-flex items-center rounded-md bg-[#132342]/[0.05] text-[#132342]/75 px-2 py-0.5 text-[0.6875rem] font-medium"
                      >
                        #{tag.label[lang]}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--inso-primary)] group-hover:underline transition-colors">
                  <span>{t.readMore}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
