'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type CurtainTone = 'a' | 'b' | 'dark' | 'footer';

const TONE_SURFACE: Record<CurtainTone, string> = {
  a: 'bg-[var(--inso-sheet-a,#F7F4EE)] border-t border-white/85 shadow-[0_-26px_64px_-12px_rgba(10,25,48,0.18)]',
  b: 'bg-[var(--inso-sheet-b,#EFECE4)] border-t border-white/80 shadow-[0_-26px_64px_-12px_rgba(10,25,48,0.18)]',
  dark: 'bg-[#0D1B34] border-t border-white/15 shadow-[0_-28px_68px_-12px_rgba(4,21,27,0.38)]',
  footer: 'inso-footer border-t border-white/15 shadow-[0_-28px_68px_-12px_rgba(4,21,27,0.38)] overflow-hidden isolate',
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function findNextCurtain(el: HTMLElement): HTMLElement | null {
  let node = el.nextElementSibling as HTMLElement | null;
  while (node) {
    if (node.hasAttribute('data-curtain-panel')) return node;
    node = node.nextElementSibling as HTMLElement | null;
  }
  return null;
}

/**
 * Stacked-card deck layer placed directly inside the shared scrolling surface.
 * Each card pins cleanly when its bottom reaches the viewport bottom, allowing
 * the incoming rounded card above it in z-index to rise all the way up and
 * physically close over it.
 */
export default function InsoSectionCurtain({
  zIndex,
  tone = 'a',
  anchorId,
  isFirst = false,
  isLast = false,
  allowTransform = true,
  children,
}: {
  zIndex: number;
  tone?: CurtainTone;
  anchorId?: string;
  isFirst?: boolean;
  isLast?: boolean;
  allowTransform?: boolean;
  children: ReactNode;
}) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const updateTop = () => {
      if (isLast || window.innerWidth < 1024) {
        sheet.style.removeProperty('top');
        return;
      }
      const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const mastheadPx = rootFont * 5;
      const stickyTop = Math.min(mastheadPx, window.innerHeight - sheet.offsetHeight);
      sheet.style.top = `${stickyTop}px`;
    };

    const paint = () => {
      rafId = 0;
      if (reducedMotion.matches) {
        sheet.style.setProperty('--sheet-exit', '0');
        sheet.setAttribute('data-settled', 'true');
        return;
      }

      const vh = window.innerHeight || 1;
      const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const mastheadPx = rootFont * 5;

      // Track the next card in the deck sweeping from bottom of viewport up to header height
      let exit = 0;
      const nextCard = findNextCurtain(sheet);
      if (!isLast && nextCard) {
        const nextRect = nextCard.getBoundingClientRect();
        const span = Math.max(1, vh - mastheadPx);
        const rawExit = clamp01((vh - nextRect.top) / span);
        exit = rawExit * rawExit * (3 - 2 * rawExit);
      }

      sheet.style.setProperty('--sheet-exit', exit.toFixed(4));
      sheet.setAttribute('data-settled', exit <= 0.001 || exit >= 0.999 ? 'true' : 'false');
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(paint);
    };

    const handleResize = () => {
      updateTop();
      schedule();
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(sheet);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    reducedMotion.addEventListener('change', schedule);

    updateTop();
    paint();

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', handleResize);
      reducedMotion.removeEventListener('change', schedule);
    };
  }, [isLast]);

  return (
    <>
      {/* Non-sticky flow sentinel so anchor links jump to this card's exact open offset */}
      {anchorId && (
        <div
          aria-hidden="true"
          data-stack-anchor={anchorId}
          style={{ marginTop: isFirst ? undefined : 'calc(-1 * var(--sheet-overlap, 2.5rem))' }}
          className="pointer-events-none h-0 w-0"
        />
      )}

      <div
        ref={sheetRef}
        data-curtain-panel="true"
        data-curtain-root={anchorId}
        style={{
          zIndex,
          marginTop:
            !anchorId && !isFirst ? 'calc(-1 * var(--sheet-overlap, 2.5rem))' : undefined,
        }}
        className={`relative ${
          !isLast ? 'lg:sticky pb-8 sm:pb-12' : ''
        } inso-curtain-panel rounded-t-[2rem] sm:rounded-t-[2.75rem] ${
          TONE_SURFACE[tone]
        } transition-colors duration-300`}
      >
        <div className={allowTransform ? 'inso-curtain-inner' : 'inso-curtain-inner-static'}>
          {children}
        </div>
      </div>
    </>
  );
}
