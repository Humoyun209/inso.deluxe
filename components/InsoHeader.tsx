'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  Menu,
  Phone,
  Send,
  X,
} from 'lucide-react';
import type { Language } from '@/lib/insopharm-data';
import { getDictionary } from '@/locales';

const LANGUAGE_OPTIONS: {
  code: Language;
  label: string;
  short: string;
}[] = [
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'uz', label: 'O‘zbekcha', short: 'UZ' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'zh', label: '中文', short: 'ZH' },
];

type BrandMenuItem = {
  id: string;
  name: string;
  href: string;
  external?: boolean;
  highlight?: boolean;
  badge: Record<Language, string>;
};

const BRAND_MENU_ITEMS: BrandMenuItem[] = [
  {
    id: 'service',
    name: 'Inso Service',
    href: '/brands/service',
    badge: { ru: 'CTD · GDP', uz: 'CTD · GDP', en: 'CTD · GDP', zh: 'CTD · GDP' },
  },
  {
    id: 'greenwell',
    name: 'Greenwell',
    href: 'https://greenwell.uz/',
    external: true,
    badge: { ru: 'Vitaprotein®', uz: 'Vitaprotein®', en: 'Vitaprotein®', zh: 'Vitaprotein®' },
  },
  {
    id: 'hb',
    name: 'Inso Healthcare Business',
    href: '/brands/hb',
    badge: { ru: 'Скоро', uz: 'Tez kunda', en: 'Soon', zh: '即将上线' },
  },
  {
    id: 'lps',
    name: 'Life Pharma Systems',
    href: '/brands/lps',
    highlight: true,
    badge: { ru: 'Каталог', uz: 'Katalog', en: 'Catalog', zh: '目录' },
  },
  {
    id: 'inom',
    name: 'Inso Inom',
    href: '/brands/inom',
    badge: { ru: 'Скоро', uz: 'Tez kunda', en: 'Soon', zh: '即将上线' },
  },
  {
    id: 'nl',
    name: 'Neues Leben',
    href: 'https://www.neuesleben.uz/',
    external: true,
    badge: { ru: 'Производство', uz: 'Ishlab chiqarish', en: 'Manufacturing', zh: '生产制造' },
  },
];

export default function InsoHeader({
  lang,
  onSelectLang,
  isSubpage = false,
}: {
  lang: Language;
  onSelectLang: (nextLang: Language) => void;
  isSubpage?: boolean;
}) {
  const [brandsDropdownOpen, setBrandsDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const nav = getDictionary(lang).common.nav;
  const navHref = (hash: string) => (isSubpage ? `/?lang=${lang}${hash}` : hash);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBrandsDropdownOpen(false);
        setLangDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const mobileMainLinks = [
    { href: navHref('#values'), label: nav.about, isRoute: isSubpage },
    { href: navHref('#credentials'), label: lang === 'ru' ? 'Экосистема' : lang === 'uz' ? 'Ekotizim' : lang === 'zh' ? '生态体系' : 'Ecosystem', isRoute: isSubpage },
    { href: isSubpage ? `/news?lang=${lang}` : '#news', label: nav.news, isRoute: isSubpage },
    { href: `/career?lang=${lang}`, label: nav.career, isRoute: true },
  ];

  const brandUrl = (item: BrandMenuItem) =>
    item.external ? item.href : `${item.href}?lang=${lang}`;

  const logoNode = (
    <Image
      src="/logos/INSO-Group_A_GROUP_horizontal_black.png"
      alt="INSO Group"
      width={160}
      height={56}
      priority
      className="h-10 sm:h-12 md:h-[50px] w-auto object-contain"
    />
  );

  return (
    <header className="inso-masthead sticky top-0 z-40 h-18 sm:h-20 backdrop-blur-md">
      <div className="max-w-[85rem] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Official Holding Brand Logo */}
        {isSubpage ? (
          <Link
            href={`/?lang=${lang}`}
            onClick={() => setMobileMenuOpen(false)}
            aria-label="INSO Group"
            className="group inline-flex items-center shrink-0 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B60] transition-transform duration-200 hover:scale-[1.03]"
          >
            {logoNode}
          </Link>
        ) : (
          <motion.a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="INSO Group"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="group inline-flex items-center shrink-0 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B60]"
          >
            {logoNode}
          </motion.a>
        )}

        {/* Zone 2: Main Menu on Header: О нас · Бренды ▾ · Новости · Карьера */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-8 text-[1rem] font-semibold text-slate-800"
        >
          {isSubpage ? (
            <Link
              href={navHref('#values')}
              className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
            >
              {nav.about}
            </Link>
          ) : (
            <a
              href="#values"
              className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
            >
              {nav.about}
            </a>
          )}

          {/* Brands Dropdown Menu */}
          <div
            className="relative"
            onMouseEnter={() => setBrandsDropdownOpen(true)}
            onMouseLeave={() => setBrandsDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setBrandsDropdownOpen((prev) => !prev)}
              aria-expanded={brandsDropdownOpen}
              className="inso-nav-link inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-[1rem] cursor-pointer"
            >
              <span>{nav.brands}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#11244D]/70 transition-transform duration-200 ${
                  brandsDropdownOpen ? 'rotate-180 text-[#11244D]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {brandsDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20 lg:hidden"
                    onClick={() => setBrandsDropdownOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-30"
                  >
                    <div className="w-76 rounded-2xl bg-white/95 backdrop-blur-xl border border-[var(--inso-border-subtle)] shadow-[0_22px_48px_-14px_rgba(17,36,77,0.22)] p-2">
                      <div className="space-y-0.5">
                        {BRAND_MENU_ITEMS.map((item) => {
                          const content = (
                            <div className="w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors hover:bg-[var(--inso-bg-surface)] group">
                              <span className="text-[0.875rem] font-semibold text-[#11244D] group-hover:text-[#0A1930] truncate">
                                {item.name}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span
                                  className={`text-[0.6875rem] font-semibold px-2 py-0.5 rounded-full ${
                                    item.highlight
                                      ? 'bg-teal-600/12 text-teal-700'
                                      : 'bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  {item.badge[lang]}
                                </span>
                                {item.external && (
                                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#11244D] transition-colors" />
                                )}
                              </div>
                            </div>
                          );

                          if (item.external) {
                            return (
                              <a
                                key={item.id}
                                href={brandUrl(item)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setBrandsDropdownOpen(false)}
                              >
                                {content}
                              </a>
                            );
                          }

                          return (
                            <Link
                              key={item.id}
                              href={brandUrl(item)}
                              onClick={() => setBrandsDropdownOpen(false)}
                            >
                              {content}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {isSubpage ? (
            <Link
              href={`/news?lang=${lang}`}
              className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
            >
              {nav.news}
            </Link>
          ) : (
            <a
              href="#news"
              className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
            >
              {nav.news}
            </a>
          )}

          <Link
            href={`/career?lang=${lang}`}
            className="inso-nav-link whitespace-nowrap shrink-0 text-[1rem]"
          >
            {nav.career}
          </Link>
        </nav>

        {/* Zone 3: Branded Language Switcher + Primary CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Branded Language Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLangDropdownOpen((prev) => !prev);
                setBrandsDropdownOpen(false);
              }}
              aria-expanded={langDropdownOpen}
              aria-label="Select language"
              className="inline-flex items-center gap-2 h-10 px-3.5 rounded-full bg-white/60 hover:bg-white/90 backdrop-blur-md border border-[var(--inso-border-subtle)] hover:border-[var(--inso-primary)]/40 transition-all cursor-pointer shadow-2xs group"
            >
              <Globe className="w-4 h-4 text-[var(--inso-primary)] group-hover:scale-105 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--inso-primary)]">
                {lang.toUpperCase()}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[var(--inso-primary)]/70 transition-transform duration-200 ${
                  langDropdownOpen ? 'rotate-180 text-[var(--inso-primary)]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {langDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={() => setLangDropdownOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-2 w-44 rounded-2xl bg-white/95 backdrop-blur-xl border border-[var(--inso-border-subtle)] shadow-[0_16px_36px_-10px_rgba(17,36,77,0.18)] p-1.5 z-30"
                  >
                    {LANGUAGE_OPTIONS.map((item) => {
                      const active = lang === item.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => {
                            onSelectLang(item.code);
                            setLangDropdownOpen(false);
                          }}
                          className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--inso-primary)] text-white'
                              : 'text-slate-700 hover:bg-[var(--inso-bg-surface)]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`text-[0.6875rem] font-bold px-1.5 py-0.5 rounded uppercase ${
                                active
                                  ? 'bg-white/20 text-white'
                                  : 'bg-[var(--inso-primary)]/10 text-[var(--inso-primary)] border border-[var(--inso-border-subtle)]'
                              }`}
                            >
                              {item.code.toUpperCase()}
                            </span>
                            <span className="text-xs font-semibold">
                              {item.label}
                            </span>
                          </div>
                          {active && (
                            <Check className="w-3.5 h-3.5 text-white shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Primary CTA */}
          {isSubpage ? (
            <Link
              href={navHref('#contacts')}
              className="inso-action hidden sm:inline-flex items-center gap-2 h-10 sm:h-11 px-5 text-[0.9375rem] sm:text-[1rem] font-semibold rounded-full whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-current opacity-80" />
              <span>{nav.contactCta}</span>
            </Link>
          ) : (
            <a
              href="#contacts"
              className="inso-action hidden sm:inline-flex items-center gap-2 h-10 sm:h-11 px-5 text-[0.9375rem] sm:text-[1rem] font-semibold rounded-full whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-current opacity-80" />
              <span>{nav.contactCta}</span>
            </a>
          )}

          {/* Ergonomic Mobile & Tablet Menu Button (< lg) */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? nav.menuClose : nav.menuOpen}
            className="inso-action lg:hidden inline-flex items-center justify-center gap-2 h-10 px-3.5 rounded-full text-xs font-semibold cursor-pointer"
          >
            {mobileMenuOpen ? (
              <>
                <X className="w-4 h-4" />
                <span>{nav.menuClose}</span>
              </>
            ) : (
              <>
                <Menu className="w-4 h-4 text-teal-300" />
                <span>{nav.menuOpen}</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* High-Craft Mobile & Tablet Navigation Sheet + Backdrop Scrim */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-x-0 top-18 sm:top-20 bottom-0 bg-slate-950/45 backdrop-blur-xs z-40"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden fixed inset-x-0 top-18 sm:top-20 z-50 bg-white border-b border-slate-200 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.18)] max-h-[calc(100dvh-5rem)] overflow-y-auto"
            >
              <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-4 pb-6 space-y-4">
                {/* Branded Language Selector Row in Mobile Drawer */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pb-3 border-b border-slate-100">
                  {LANGUAGE_OPTIONS.map((item) => {
                    const active = lang === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => onSelectLang(item.code)}
                        className={`px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          active
                            ? 'bg-[var(--inso-primary)] text-white border-[var(--inso-primary)] shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100'
                        }`}
                      >
                        <span
                          className={`text-[0.6875rem] font-bold px-1.5 py-0.5 rounded uppercase ${
                            active
                              ? 'bg-white/20 text-white'
                              : 'bg-[var(--inso-primary)]/10 text-[var(--inso-primary)]'
                          }`}
                        >
                          {item.code}
                        </span>
                        <span className="text-xs font-bold">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Primary Navigation List */}
                <nav aria-label="Mobile Navigation" className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {mobileMainLinks.map((navItem) =>
                      navItem.isRoute ? (
                        <Link
                          key={navItem.href}
                          href={navItem.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-slate-200/80 bg-white hover:border-[var(--inso-primary)]/40 text-xs sm:text-sm font-bold text-slate-900 transition-colors"
                        >
                          <span className="truncate">{navItem.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </Link>
                      ) : (
                        <a
                          key={navItem.href}
                          href={navItem.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between px-3.5 py-3 rounded-xl border border-slate-200/80 bg-white hover:border-[var(--inso-primary)]/40 text-xs sm:text-sm font-bold text-slate-900 transition-colors"
                        >
                          <span className="truncate">{navItem.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </a>
                      )
                    )}
                  </div>

                  {/* Mobile Quick Brand Links */}
                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <div className="text-[0.6875rem] font-semibold uppercase tracking-wider text-slate-400 px-1">
                      {nav.brands}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {BRAND_MENU_ITEMS.map((item) =>
                        item.external ? (
                          <a
                            key={item.id}
                            href={brandUrl(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#11244D]"
                          >
                            <span className="truncate">{item.name}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          </a>
                        ) : (
                          <Link
                            key={item.id}
                            href={brandUrl(item)}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#11244D]"
                          >
                            <span className="truncate">{item.name}</span>
                            <span className="text-[0.625rem] text-teal-700 font-semibold shrink-0">
                              {item.highlight ? item.badge[lang] : ''}
                            </span>
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                </nav>

                {/* Mobile Drawer Footer */}
                <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                  <a
                    href="tel:+998935056552"
                    className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-xs font-bold text-[var(--inso-primary)] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--inso-primary)]" />
                    <span>+998 93 505 65 52</span>
                  </a>

                  {isSubpage ? (
                    <Link
                      href={navHref('#contacts')}
                      onClick={() => setMobileMenuOpen(false)}
                      className="inso-action flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-semibold shadow-sm cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 text-current opacity-80" />
                      <span>{nav.contactCta}</span>
                    </Link>
                  ) : (
                    <a
                      href="#contacts"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inso-action flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-semibold shadow-sm cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 text-current opacity-80" />
                      <span>{nav.contactCta}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
