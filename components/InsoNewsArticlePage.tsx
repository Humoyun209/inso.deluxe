'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Images,
  Maximize2,
  Tag,
  X,
} from 'lucide-react';
import type { Language } from '@/lib/insopharm-data';
import { getRelatedNews, type NewsItem } from '@/lib/news-data';
import { getDictionary } from '@/locales';
import InsoHeader from '@/components/InsoHeader';
import InsoFooter from '@/components/InsoFooter';

const ARTICLE_COPY: Record<
  Language,
  {
    allNews: string;
    home: string;
    factsTitle: string;
    tagsTitle: string;
    linksTitle: string;
    galleryLabel: string;
    expandPhoto: string;
    relatedTitle: string;
    relatedSubtitle: string;
    pressCenterTitle: string;
    pressCenterDesc: string;
    openArchive: string;
    photosCount: (n: number) => string;
  }
> = {
  ru: {
    allNews: 'Все новости',
    home: 'Главная',
    factsTitle: 'Ключевые факты',
    tagsTitle: 'Теги материала',
    linksTitle: 'Материалы и источники',
    galleryLabel: 'Фотогалерея события',
    expandPhoto: 'Открыть на весь экран',
    relatedTitle: 'Схожие новости и материалы',
    relatedSubtitle: 'Подобрано по общим темам и тегам публикации',
    pressCenterTitle: 'База новостей INSO Group',
    pressCenterDesc: 'Фильтруйте публикации по темам, стандартам качества и ключевым событиям холдинга.',
    openArchive: 'Перейти в ленту новостей',
    photosCount: (n) => `${n} фото`,
  },
  uz: {
    allNews: 'Barcha yangiliklar',
    home: 'Bosh sahifa',
    factsTitle: 'Asosiy faktlar',
    tagsTitle: 'Maqola teglari',
    linksTitle: 'Qo‘shimcha havolalar',
    galleryLabel: 'Tadbir fotogalereyasi',
    expandPhoto: 'To‘liq ekranda ochish',
    relatedTitle: 'O‘xshash yangiliklar',
    relatedSubtitle: 'Umumiy mavzular va teglar bo‘yicha saralangan',
    pressCenterTitle: 'INSO Group yangiliklar bazasi',
    pressCenterDesc: 'Xoldingning muhim tadbirlari, sifat standartlari va loyihalarini mavzu bo‘yicha ko‘ring.',
    openArchive: 'Yangiliklar lentasiga o‘tish',
    photosCount: (n) => `${n} ta surat`,
  },
  en: {
    allNews: 'All News',
    home: 'Home',
    factsTitle: 'Key Highlights',
    tagsTitle: 'Topics & Tags',
    linksTitle: 'Resources & Links',
    galleryLabel: 'Event Photo Gallery',
    expandPhoto: 'View fullscreen',
    relatedTitle: 'Related Stories',
    relatedSubtitle: 'Selected by matching topics and article tags',
    pressCenterTitle: 'INSO Group News Archive',
    pressCenterDesc: 'Explore all announcements, partnerships, and GDP infrastructure updates filtered by topic.',
    openArchive: 'Open News Feed',
    photosCount: (n) => `${n} photos`,
  },
  zh: {
    allNews: '全部新闻',
    home: '首页',
    factsTitle: '核心要点',
    tagsTitle: '文章标签',
    linksTitle: '相关链接',
    galleryLabel: '活动图集',
    expandPhoto: '全屏查看大图',
    relatedTitle: '相关推荐报道',
    relatedSubtitle: '依据共同主题与文章标签智能推荐',
    pressCenterTitle: 'INSO Group 新闻档案库',
    pressCenterDesc: '按主题标签浏览集团重要盛会、国际合作与医药物流基础设施最新进展。',
    openArchive: '浏览完整新闻流',
    photosCount: (n) => `${n} 张照片`,
  },
};

export default function InsoNewsArticlePage({
  article,
  initialLang = 'ru',
}: {
  article: NewsItem;
  initialLang?: Language;
}) {
  const [lang, setLang] = useState<Language>(initialLang);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const t = getDictionary(lang).news;
  const copy = ARTICLE_COPY[lang];
  const gallery = article.gallery?.length ? article.gallery : [article.image];
  const hasGallery = gallery.length > 1;
  const currentPhoto = gallery[activePhotoIdx] ?? article.image;
  const relatedNews = getRelatedNews(article, 3);

  const handleSetLang = (nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('inso_lang', nextLang);
    } catch {}
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
        return;
      }
      if (hasGallery && (lightboxOpen || document.activeElement?.tagName !== 'INPUT')) {
        if (e.key === 'ArrowRight') {
          setActivePhotoIdx((prev) => (prev + 1) % gallery.length);
        } else if (e.key === 'ArrowLeft') {
          setActivePhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
        }
      }
    };
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [gallery.length, hasGallery, lightboxOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--inso-bg-surface,#F7F4EE)] text-[#132342] font-sans">
      <InsoHeader lang={lang} onSelectLang={handleSetLang} isSubpage />

      <main className="flex-1 pt-24 sm:pt-28 pb-16 sm:pb-24">
        <article className="max-w-[78rem] w-full mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-5 sm:mb-6"
          >
            <Link
              href={`/news?lang=${lang}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#132342] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{copy.allNews}</span>
            </Link>
            <span className="text-slate-300">/</span>
            <Link href={`/?lang=${lang}`} className="hover:text-[#132342] transition-colors">
              {copy.home}
            </Link>
            <span className="text-slate-300">/</span>
            <span className="truncate max-w-xs sm:max-w-md text-slate-400">
              {article.category[lang]}
            </span>
          </nav>

          {/* Editorial Header */}
          <header className="max-w-4xl space-y-3.5 sm:space-y-4 mb-7 sm:mb-9">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center rounded-full bg-[#132342]/[0.07] text-[#132342] px-3 py-1 font-semibold uppercase tracking-wider text-[0.6875rem]">
                {article.category[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                {article.date[lang]}
              </span>
              <span className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime[lang]}
              </span>
              {hasGallery && (
                <>
                  <span className="text-slate-300">·</span>
                  <span className="inline-flex items-center gap-1.5 text-[#132342] font-medium">
                    <Images className="w-3.5 h-3.5" />
                    {copy.photosCount(gallery.length)}
                  </span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[2.5rem] font-serif italic font-normal text-[#132342] tracking-tight leading-[1.12] text-balance">
              {article.title[lang]}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              {article.summary[lang]}
            </p>

            {/* Clickable Topic Tags */}
            {article.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {article.tags.map((tag) => (
                  <Link
                    key={tag.key}
                    href={`/news?lang=${lang}&tag=${tag.key}`}
                    className="inline-flex items-center rounded-full bg-white hover:bg-[#132342] hover:text-white border border-[#132342]/12 px-3 py-1 text-xs font-medium text-[#132342]/80 transition-colors"
                  >
                    #{tag.label[lang]}
                  </Link>
                ))}
              </div>
            )}
          </header>

          {/* Body Content & Editorial Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Main Column: Compact Media Stage + Article Copy */}
            <div className="lg:col-span-8 space-y-6">
              {/* Compact Framed Photo Stage */}
              <section aria-label={copy.galleryLabel}>
                <div className="relative h-[240px] sm:h-[340px] lg:h-[390px] rounded-2xl overflow-hidden bg-[#0E1B33] border border-[#132342]/12 shadow-sm">
                  <Image
                    src={currentPhoto}
                    alt=""
                    fill
                    aria-hidden
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="object-cover scale-110 blur-2xl opacity-35 pointer-events-none select-none"
                  />
                  <Image
                    src={currentPhoto}
                    alt={`${article.imageAlt[lang]} (${activePhotoIdx + 1}/${gallery.length})`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 760px, 100vw"
                    onClick={() => setLightboxOpen(true)}
                    className="object-contain p-2 sm:p-3 cursor-zoom-in transition-all duration-300"
                  />

                  {/* Top Right Expand Lightbox Trigger */}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={copy.expandPhoto}
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white text-[0.6875rem] font-medium px-2.5 py-1.5 backdrop-blur-sm border border-white/15 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span className="hidden sm:inline">{copy.expandPhoto}</span>
                  </button>

                  {hasGallery && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                        }
                        aria-label="Previous photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white flex items-center justify-center backdrop-blur-sm border border-white/15 transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActivePhotoIdx((prev) => (prev + 1) % gallery.length)}
                        aria-label="Next photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white flex items-center justify-center backdrop-blur-sm border border-white/15 transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <span className="absolute bottom-3 right-3 rounded-full bg-slate-950/70 backdrop-blur-sm text-white text-[0.6875rem] font-semibold px-2.5 py-1 border border-white/15">
                        {activePhotoIdx + 1} / {gallery.length}
                      </span>
                    </>
                  )}
                </div>

                {hasGallery && (
                  <div className="mt-2.5 grid grid-cols-5 sm:grid-cols-10 gap-1.5 sm:gap-2">
                    {gallery.map((src, idx) => {
                      const isActive = idx === activePhotoIdx;
                      const isThumbPortrait =
                        article.id === 'eurouz-winter-soiree-2026' && idx > 0;
                      return (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setActivePhotoIdx(idx)}
                          className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#132342] ring-2 ring-[#132342]/20 opacity-100'
                              : 'border-transparent opacity-55 hover:opacity-100'
                          }`}
                        >
                          <Image
                            src={src}
                            alt={`${article.title[lang]} ${idx + 1}`}
                            fill
                            sizes="(min-width: 1024px) 76px, 20vw"
                            className={`object-cover ${
                              isThumbPortrait ? 'object-[50%_20%]' : 'object-center'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>

              <div className="rounded-3xl bg-white border border-[#132342]/10 p-6 sm:p-9 shadow-2xs space-y-5 text-base sm:text-[1.0625rem] text-slate-700 leading-[1.8]">
                {article.paragraphs[lang].map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {article.externalLinks && article.externalLinks.length > 0 && (
                  <div className="pt-6 mt-6 border-t border-[#132342]/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                      {copy.linksTitle}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {article.externalLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#132342] hover:bg-[#1d3461] text-white px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors"
                        >
                          <span>{link.label[lang]}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar: Key Facts, Tags & News Feed CTA */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
              {article.highlights && article.highlights.length > 0 && (
                <div className="rounded-2xl bg-white border border-[#132342]/10 p-6 shadow-2xs">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--inso-badge-color)] mb-4">
                    {copy.factsTitle}
                  </h2>
                  <dl className="divide-y divide-[#132342]/10">
                    {article.highlights.map((fact, idx) => (
                      <div key={idx} className="py-3 first:pt-0 last:pb-0">
                        <dt className="text-xs text-slate-500">{fact.label[lang]}</dt>
                        <dd className="text-sm font-semibold text-[#132342] mt-0.5">
                          {fact.value[lang]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {article.tags.length > 0 && (
                <div className="rounded-2xl bg-white border border-[#132342]/10 p-6 shadow-2xs">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--inso-badge-color)] mb-3.5 inline-flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{copy.tagsTitle}</span>
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <Link
                        key={tag.key}
                        href={`/news?lang=${lang}&tag=${tag.key}`}
                        className="inline-flex items-center rounded-lg bg-[#132342]/[0.05] hover:bg-[#132342] hover:text-white text-[#132342] px-3 py-1.5 text-xs font-medium transition-colors"
                      >
                        #{tag.label[lang]}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-2xl bg-[#132342] text-white p-6 shadow-sm">
                <h2 className="text-lg font-serif italic font-normal">{copy.pressCenterTitle}</h2>
                <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                  {copy.pressCenterDesc}
                </p>
                <Link
                  href={`/news?lang=${lang}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F3EFE6] hover:bg-white text-[#132342] px-4 py-2 text-xs font-semibold transition-colors"
                >
                  <span>{copy.openArchive}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Related / Similar News Band */}
          {relatedNews.length > 0 && (
            <section
              aria-labelledby="related-news-title"
              className="mt-14 sm:mt-20 pt-10 sm:pt-14 border-t border-[#132342]/12"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h2
                    id="related-news-title"
                    className="text-2xl sm:text-3xl font-serif italic font-normal text-[#132342] tracking-tight"
                  >
                    {copy.relatedTitle}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{copy.relatedSubtitle}</p>
                </div>

                <Link
                  href={`/news?lang=${lang}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#132342] hover:underline shrink-0"
                >
                  <span>{copy.allNews}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {relatedNews.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/news/${rel.id}?lang=${lang}`}
                    className="group flex flex-col justify-between rounded-2xl bg-white border border-[#132342]/10 p-4 hover:border-[#132342]/28 hover:shadow-sm transition-all"
                  >
                    <div>
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 border border-[#132342]/8 mb-4">
                        <Image
                          src={rel.image}
                          alt={rel.imageAlt[lang]}
                          fill
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        />
                        {rel.gallery && rel.gallery.length > 1 && (
                          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/70 backdrop-blur-sm text-white text-[0.6875rem] font-medium px-2 py-0.5">
                            <Images className="w-3 h-3" />
                            <span>{rel.gallery.length}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs gap-2">
                        <span className="font-semibold text-[var(--inso-badge-color)] uppercase tracking-wider text-[0.6875rem] truncate">
                          {rel.category[lang]}
                        </span>
                        <span className="text-slate-400 shrink-0">{rel.date[lang]}</span>
                      </div>

                      <h3 className="text-base sm:text-[1.0625rem] font-bold text-[#132342] tracking-tight leading-snug group-hover:text-[var(--inso-primary)] transition-colors mt-2 line-clamp-2">
                        {rel.title[lang]}
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {rel.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag.key}
                            className="inline-flex items-center rounded-md bg-[#132342]/[0.05] text-[#132342]/75 px-2 py-0.5 text-[0.6875rem] font-medium"
                          >
                            #{tag.label[lang]}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-3 border-t border-[#132342]/8 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--inso-primary)] group-hover:underline">
                        <span>{t.readMore}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <span className="text-xs text-slate-400">{rel.readTime[lang]}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>

      {/* Fullscreen Photo Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={article.title[lang]}
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={t.closeModal}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative w-full max-w-6xl h-[75vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentPhoto}
              alt={`${article.imageAlt[lang]} (${activePhotoIdx + 1}/${gallery.length})`}
              fill
              sizes="100vw"
              className="object-contain"
            />

            {hasGallery && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActivePhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                  }
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setActivePhotoIdx((prev) => (prev + 1) % gallery.length)}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {hasGallery && (
            <div
              className="mt-4 text-xs sm:text-sm font-medium text-white/80"
              onClick={(e) => e.stopPropagation()}
            >
              {activePhotoIdx + 1} / {gallery.length}
            </div>
          )}
        </div>
      )}

      <InsoFooter lang={lang} isSubpage />
    </div>
  );
}
