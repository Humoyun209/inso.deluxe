'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Images,
  RotateCcw,
  Search,
  Tag,
  X,
} from 'lucide-react';
import type { Language } from '@/lib/insopharm-data';
import { INSO_NEWS, type NewsTag } from '@/lib/news-data';
import { getDictionary } from '@/locales';
import InsoHeader from '@/components/InsoHeader';
import InsoFooter from '@/components/InsoFooter';

const FEED_COPY: Record<
  Language,
  {
    backHome: string;
    pageTitle: string;
    pageSubtitle: string;
    searchPlaceholder: string;
    allTags: string;
    featuredLabel: string;
    noResultsTitle: string;
    noResultsDesc: string;
    resetFilters: string;
    totalCount: (count: number) => string;
  }
> = {
  ru: {
    backHome: 'На главную',
    pageTitle: 'Лента новостей и пресс-база',
    pageSubtitle:
      'Официальные сообщения, ключевые события, международные партнёрства и развитие логистической инфраструктуры INSO Group.',
    searchPlaceholder: 'Поиск по заголовку, теме или тегу...',
    allTags: 'Все темы',
    featuredLabel: 'Главное событие',
    noResultsTitle: 'Материалы не найдены',
    noResultsDesc: 'Попробуйте изменить поисковый запрос или выбрать другой тег.',
    resetFilters: 'Сбросить фильтры',
    totalCount: (n) => `Найдено материалов: ${n}`,
  },
  uz: {
    backHome: 'Bosh sahifa',
    pageTitle: 'Yangiliklar lentasi va matbuot bazasi',
    pageSubtitle:
      'INSO Group rasmiy xabarlari, muhim tadbirlar, xalqaro hamkorliklar va logistika infratuzilmasi rivojlanishi.',
    searchPlaceholder: 'Sarlavha, mavzu yoki teg bo‘yicha qidirish...',
    allTags: 'Barcha mavzular',
    featuredLabel: 'Asosiy voqea',
    noResultsTitle: 'Maqolalar topilmadi',
    noResultsDesc: 'Qidiruv so‘rovini o‘zgartiring yoki boshqa tegni tanlang.',
    resetFilters: 'Filtrlarni tozalash',
    totalCount: (n) => `Topilgan maqolalar: ${n}`,
  },
  en: {
    backHome: 'Back to Home',
    pageTitle: 'News Feed & Press Archive',
    pageSubtitle:
      'Official announcements, flagship events, international partnerships, and pharmaceutical infrastructure milestones of INSO Group.',
    searchPlaceholder: 'Search by headline, topic, or tag...',
    allTags: 'All Topics',
    featuredLabel: 'Featured Story',
    noResultsTitle: 'No matching articles',
    noResultsDesc: 'Try adjusting your search query or selecting a different topic tag.',
    resetFilters: 'Reset filters',
    totalCount: (n) => `Showing ${n} articles`,
  },
  zh: {
    backHome: '返回首页',
    pageTitle: '新闻动态与媒体档案库',
    pageSubtitle:
      'INSO Group 官方资讯、重要行业盛会、国际战略合作及医药冷链物流基础设施进展。',
    searchPlaceholder: '按标题、主题或标签搜索...',
    allTags: '全部主题',
    featuredLabel: '焦点报道',
    noResultsTitle: '未找到相关报道',
    noResultsDesc: '请尝试更改搜索关键词或切换其他主题标签。',
    resetFilters: '重置筛选',
    totalCount: (n) => `共 ${n} 篇报道`,
  },
};

export default function InsoNewsFeedPage({
  initialLang = 'ru',
  initialTag = 'all',
}: {
  initialLang?: Language;
  initialTag?: string;
}) {
  const [lang, setLang] = useState<Language>(initialLang);
  const [selectedTag, setSelectedTag] = useState<string>(initialTag || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  const t = getDictionary(lang).news;
  const copy = FEED_COPY[lang];

  const handleSetLang = (nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('inso_lang', nextLang);
    } catch {}
  };

  // Collect unique tags present in INSO_NEWS along with item counts
  const availableTags = useMemo(() => {
    const map = new Map<string, { tag: NewsTag; count: number }>();
    for (const item of INSO_NEWS) {
      for (const tag of item.tags) {
        const existing = map.get(tag.key);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(tag.key, { tag, count: 1 });
        }
      }
    }
    return Array.from(map.values());
  }, []);

  const filteredNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSO_NEWS.filter((item) => {
      const matchesTag =
        selectedTag === 'all' || item.tags.some((tag) => tag.key === selectedTag);
      if (!matchesTag) return false;
      if (!q) return true;
      const haystack = [
        item.title[lang],
        item.summary[lang],
        item.category[lang],
        ...item.tags.map((tag) => tag.label[lang]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [lang, searchQuery, selectedTag]);

  const showSpotlight =
    selectedTag === 'all' && searchQuery.trim() === '' && filteredNews.length > 1;
  const spotlightItem = showSpotlight ? filteredNews[0] : null;
  const gridItems = showSpotlight ? filteredNews.slice(1) : filteredNews;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--inso-bg-surface,#F7F4EE)] text-[#132342] font-sans">
      <InsoHeader lang={lang} onSelectLang={handleSetLang} isSubpage />

      <main className="flex-1 pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-[85rem] w-full mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link
              href={`/?lang=${lang}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500 hover:text-[#132342] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{copy.backHome}</span>
            </Link>
          </div>

          {/* Page Header & Search */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#132342]/12">
            <div className="max-w-3xl space-y-3">
              <div className="hero-eyebrow text-xs font-semibold text-[var(--inso-badge-color)] uppercase tracking-[0.16em]">
                <span>{t.badge}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-serif italic font-normal text-[#132342] tracking-tight leading-[1.1]">
                {copy.pageTitle}
              </h1>
              <p className="text-base sm:text-[1.0625rem] text-slate-600 leading-relaxed max-w-2xl">
                {copy.pageSubtitle}
              </p>
            </div>

            <div className="w-full lg:w-88 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="w-full h-11 pl-11 pr-10 rounded-full bg-white border border-[#132342]/15 text-sm text-[#132342] placeholder:text-slate-400 focus:outline-none focus:border-[#132342]/45 shadow-2xs transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Tag Filter Bar */}
          <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
                <Tag className="w-3.5 h-3.5" />
              </span>
              <button
                type="button"
                onClick={() => setSelectedTag('all')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  selectedTag === 'all'
                    ? 'bg-[#132342] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-[#132342]/12 hover:border-[#132342]/35 hover:text-[#132342]'
                }`}
              >
                <span>{copy.allTags}</span>
                <span
                  className={`text-[0.6875rem] ${
                    selectedTag === 'all' ? 'text-white/75' : 'text-slate-400'
                  }`}
                >
                  {INSO_NEWS.length}
                </span>
              </button>

              {availableTags.map(({ tag, count }) => {
                const isActive = selectedTag === tag.key;
                return (
                  <button
                    key={tag.key}
                    type="button"
                    onClick={() => setSelectedTag(isActive ? 'all' : tag.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#132342] text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-[#132342]/12 hover:border-[#132342]/35 hover:text-[#132342]'
                    }`}
                  >
                    <span>#{tag.label[lang]}</span>
                    <span
                      className={`text-[0.6875rem] ${
                        isActive ? 'text-white/75' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-slate-500 shrink-0">
              {copy.totalCount(filteredNews.length)}
            </span>
          </div>

          {/* Spotlight / Lead Article Card */}
          {spotlightItem && (
            <Link
              href={`/news/${spotlightItem.id}?lang=${lang}`}
              className="group block mb-10 sm:mb-12 rounded-3xl bg-white border border-[#132342]/12 overflow-hidden shadow-xs hover:shadow-md transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-slate-100 overflow-hidden">
                  <Image
                    src={spotlightItem.image}
                    alt={spotlightItem.imageAlt[lang]}
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full bg-[#132342]/85 backdrop-blur-sm text-white text-[0.6875rem] font-semibold uppercase tracking-wider px-3 py-1">
                      {copy.featuredLabel}
                    </span>
                  </div>
                  {spotlightItem.gallery && spotlightItem.gallery.length > 1 && (
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-slate-950/70 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 border border-white/15">
                      <Images className="w-3.5 h-3.5" />
                      <span>{spotlightItem.gallery.length}</span>
                    </span>
                  )}
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs mb-3">
                      <span className="font-semibold text-[var(--inso-badge-color)] uppercase tracking-wider text-[0.6875rem]">
                        {spotlightItem.category[lang]}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-500">{spotlightItem.date[lang]}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-500 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {spotlightItem.readTime[lang]}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-[1.75rem] font-serif italic text-[#132342] leading-snug tracking-tight group-hover:text-[var(--inso-primary)] transition-colors">
                      {spotlightItem.title[lang]}
                    </h2>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {spotlightItem.summary[lang]}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {spotlightItem.tags.map((tag) => (
                        <span
                          key={tag.key}
                          className="inline-flex items-center rounded-md bg-[#132342]/[0.06] text-[#132342]/80 px-2.5 py-1 text-xs font-medium"
                        >
                          #{tag.label[lang]}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#132342] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold group-hover:bg-[#1d3461] transition-colors">
                      <span>{t.readMore}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Articles Grid */}
          {gridItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gridItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/news/${item.id}?lang=${lang}`}
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-[#132342]/10 p-4 sm:p-5 hover:border-[#132342]/28 hover:shadow-sm transition-all"
                >
                  <div>
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 border border-[#132342]/8 mb-4">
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

                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="font-semibold text-[var(--inso-badge-color)] uppercase tracking-wider text-[0.6875rem] truncate">
                        {item.category[lang]}
                      </span>
                      <span className="text-slate-400 shrink-0">{item.date[lang]}</span>
                    </div>

                    <h2 className="text-lg font-bold text-[#132342] tracking-tight leading-snug group-hover:text-[var(--inso-primary)] transition-colors mt-2.5 line-clamp-2">
                      {item.title[lang]}
                    </h2>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {item.summary[lang]}
                    </p>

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
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#132342]/8 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--inso-primary)] group-hover:underline">
                      <span>{t.readMore}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.readTime[lang]}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : !spotlightItem ? (
            <div className="rounded-3xl bg-white border border-[#132342]/10 p-10 sm:p-14 text-center max-w-lg mx-auto my-8">
              <h3 className="text-lg font-bold text-[#132342]">{copy.noResultsTitle}</h3>
              <p className="mt-2 text-sm text-slate-600">{copy.noResultsDesc}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTag('all');
                  setSearchQuery('');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#132342] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#1d3461] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{copy.resetFilters}</span>
              </button>
            </div>
          ) : null}
        </div>
      </main>

      <InsoFooter lang={lang} isSubpage />
    </div>
  );
}
