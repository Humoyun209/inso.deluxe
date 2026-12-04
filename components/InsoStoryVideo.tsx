'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Language } from '@/lib/insopharm-data';
import { getDictionary } from '@/locales';

/**
 * Wide editorial cinema video frame for "03 · INSO HISTORY" (#about).
 * Plays automatically when visible in viewport (unless user pauses or prefers reduced motion).
 */
export default function InsoStoryVideo({
  lang,
  caption,
}: {
  lang: Language;
  caption?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  const heroCopy = getDictionary(lang).hero;

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => {
      if (reduced.matches) video.pause();
    };
    reduced.addEventListener('change', handleMotionChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !reduced.matches && !userPausedRef.current) {
          void video.play().catch(() => {});
        } else if (!entry.isIntersecting && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      void video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/9] md:aspect-[2.15/1] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-[0_18px_48px_-24px_rgba(17,36,77,0.28)] group"
    >
      <video
        ref={videoRef}
        src="/assets/video/inso-story.mp4"
        poster="/assets/video/inso-story-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        onClick={togglePlayback}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="w-full h-full object-cover object-[50%_28%] cursor-pointer"
      />

      {/* Subtle bottom scrim for caption legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0A1930]/85 via-[#0A1930]/35 to-transparent"
      />

      {caption && (
        <p className="pointer-events-none absolute bottom-4 left-5 sm:bottom-6 sm:left-7 right-20 z-10 text-xs sm:text-sm lg:text-[15px] text-white/95 font-normal leading-snug max-w-md drop-shadow-xs">
          {caption}
        </p>
      )}

      <button
        type="button"
        onClick={togglePlayback}
        aria-label={playing ? heroCopy.pause : heroCopy.play}
        title={playing ? heroCopy.pause : heroCopy.play}
        className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0A1930]/60 hover:bg-[#0A1930]/85 backdrop-blur-md border border-white/30 text-white transition-all cursor-pointer shadow-sm"
      >
        {playing ? (
          <Pause className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
