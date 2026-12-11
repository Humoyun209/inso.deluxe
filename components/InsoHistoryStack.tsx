'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'motion/react';
import type { Language } from '@/lib/insopharm-data';

interface HistoryPanel {
  id: 'team-car' | 'handshake' | 'lps-lobby';
  step: string;
  src: string;
  alt: Record<Language, string>;
  tag: Record<Language, string>;
  objectPosition: string;
}

const HISTORY_PANELS: HistoryPanel[] = [
  {
    id: 'team-car',
    step: '01',
    src: '/assets/photos/history-team-car.jpg',
    alt: {
      ru: 'Первая команда INSO Group с регистрационными документами',
      uz: 'INSO Groupning ilk jamoasi va hujjatlar',
      en: 'Early INSO Group team with registration dossiers',
      zh: 'INSO Group早期团队与注册文件合影',
    },
    tag: {
      ru: 'Первая команда · Ташкент',
      uz: 'Ilk jamoa · Toshkent',
      en: 'Early Team · Tashkent',
      zh: '创始团队 · 塔什干',
    },
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'handshake',
    step: '02',
    src: '/assets/photos/history-negotiation-v2.jpg',
    alt: {
      ru: 'Международные переговоры и партнёрство INSO Group',
      uz: 'INSO Group xalqaro muzokaralari va hamkorlik',
      en: 'INSO Group international partner negotiations',
      zh: 'INSO Group 国际合作商务洽谈',
    },
    tag: {
      ru: 'Партнёрство и рост · INSO Group',
      uz: 'Hamkorlik va oʻsish · INSO Group',
      en: 'Partnership & Growth · INSO Group',
      zh: '合作与发展 · INSO Group',
    },
    objectPosition: 'object-[50%_40%]',
  },
  {
    id: 'lps-lobby',
    step: '03',
    src: '/assets/photos/history-lps-lobby.jpg',
    alt: {
      ru: 'Команда направления Life Pharm Systems на научной конференции',
      uz: 'Life Pharm Systems jamoasi ilmiy anjumanda',
      en: 'Life Pharm Systems team at medical conference',
      zh: 'Life Pharm Systems 团队学术会议现场',
    },
    tag: {
      ru: 'Запуск Life Pharm Systems',
      uz: 'Life Pharm Systems starti',
      en: 'Life Pharm Systems Launch',
      zh: 'Life Pharm Systems 启动',
    },
    objectPosition: 'object-[50%_20%]',
  },
];

export default function InsoHistoryStack({ lang }: { lang: Language }) {
  const [activeId, setActiveId] = useState<HistoryPanel['id']>('handshake');
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div
      className="flex flex-col sm:flex-row items-stretch gap-2 sm:gap-2.5 w-full h-[430px] sm:h-[360px] lg:h-[400px] select-none"
      role="region"
      aria-label={
        lang === 'ru'
          ? 'Исторические фотографии INSO Group'
          : lang === 'uz'
          ? 'INSO Group tarixiy suratlari'
          : lang === 'zh'
          ? 'INSO Group历史影像'
          : 'INSO Group archival photos'
      }
    >
      {HISTORY_PANELS.map((panel) => {
        const isActive = panel.id === activeId;

        return (
          <button
            key={panel.id}
            type="button"
            onClick={() => setActiveId(panel.id)}
            onMouseEnter={() => setActiveId(panel.id)}
            onFocus={() => setActiveId(panel.id)}
            aria-label={panel.alt[lang]}
            aria-pressed={isActive}
            className={`group relative overflow-hidden rounded-2xl border border-[#132342]/12 bg-[#0D1B34] shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--inso-primary)] ${
              reducedMotion
                ? ''
                : 'transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
            } ${
              isActive
                ? 'flex-[3.6] sm:flex-[3.8]'
                : 'flex-[1] hover:flex-[1.15]'
            }`}
          >
            <Image
              src={panel.src}
              alt={panel.alt[lang]}
              fill
              sizes="(min-width: 1024px) 38vw, (min-width: 640px) 60vw, 100vw"
              className={`object-cover ${panel.objectPosition} ${
                reducedMotion
                  ? ''
                  : 'transition-[filter,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
              } ${
                isActive
                  ? 'saturate-[0.94] contrast-[1.03] brightness-100 scale-100'
                  : 'saturate-[0.55] contrast-[1.04] brightness-[0.82] scale-[1.02] group-hover:saturate-[0.8] group-hover:brightness-95'
              }`}
            />

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D1B34]/75 via-[#0D1B34]/25 to-transparent transition-opacity duration-300 ${
                isActive ? 'opacity-100' : 'opacity-80'
              }`}
            />

            {isActive ? (
              <span className="pointer-events-none absolute bottom-3 left-3 right-3 z-10 inline-flex items-center gap-2 w-fit max-w-[calc(100%-1.5rem)] px-2.5 py-1 rounded-md bg-[#0D1B34]/82 backdrop-blur-md text-white/95 text-[0.6875rem] font-medium tracking-wide border border-white/10 truncate">
                <span className="font-semibold text-white/70 tabular-nums">
                  {panel.step}
                </span>
                <span className="truncate">{panel.tag[lang]}</span>
              </span>
            ) : (
              <span className="pointer-events-none absolute bottom-3 left-3 z-10 inline-flex items-center px-2 py-0.5 rounded-md bg-[#0D1B34]/72 backdrop-blur-xs text-white/90 text-[0.6875rem] font-semibold tabular-nums border border-white/10">
                {panel.step}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
