import React, { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO, SectionId } from '../data/shreeBhawaniData';
import { ResilientArchImage } from './ResilientArchImage';

interface HomeHeroParallaxProps {
  onNavigate: (section: SectionId) => void;
}

export const HomeHeroParallax: React.FC<HomeHeroParallaxProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLDivElement>(null);

  const [heroProgress, setHeroProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const measure = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const total = Math.max(1, heroRef.current.offsetHeight - window.innerHeight);
        const p = Math.min(Math.max(-rect.top, 0), total) / total;
        setHeroProgress(p);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  const handleHeroPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const hp = reducedMotion ? 0 : heroProgress;
  const px = reducedMotion ? 0 : pointer.x;
  const py = reducedMotion ? 0 : pointer.y;

  return (
    <div className="w-full">
      <section
        ref={heroRef}
        onMouseMove={handleHeroPointerMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative w-full h-[165vh] bg-gradient-to-b from-[#D7CBB8] via-[#E9E0D1] to-[#F3F0EA]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-8">
          {/* LAYER 0: Sky & Distant Horizon Backdrop */}
          <div
            className="parallax-layer absolute inset-0 z-0"
            style={{
              transform: `translate3d(${px * -8}px, ${hp * -24 + py * -6}px, 0) scale(${1.05 + hp * 0.08})`,
            }}
          >
            <ResilientArchImage
              src={COMPANY_INFO.heroImage}
              alt={COMPANY_INFO.heroAlt}
              className="w-full h-full object-cover object-center opacity-95"
              fallbackTitle={COMPANY_INFO.firmName}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-black/15 to-black/70" />
          </div>

          {/* LAYER 1: GIANT MONUMENTAL FIRM NAME + LIGHT SOFT-WHITE CONSTRUCTIONS SUBLINE */}
          <div
            className="parallax-layer relative z-10 w-full px-4 sm:px-8 pt-6 sm:pt-10 text-center pointer-events-none select-none"
            style={{
              transform: `translate3d(${px * 10}px, ${hp * 110 + py * 8}px, 0) scale(${1 - hp * 0.06})`,
              opacity: Math.max(0.2, 1 - hp * 0.55),
            }}
          >
            <p className="text-xs sm:text-sm tracking-[0.2em] uppercase mb-2 text-[#1E1D1A] font-sb-mono">
              {COMPANY_INFO.districtLocation}
            </p>
            <h1 className="font-sb-display font-bold uppercase tracking-[-0.03em] leading-[0.88] text-[clamp(3.1rem,11.2vw,9.8rem)] drop-shadow-sm text-[#1E1D1A]/90">
              {COMPANY_INFO.giantTitle}
            </h1>
            <p className="mt-2 sm:mt-3 font-sb-display uppercase text-[clamp(1.05rem,2.75vw,2.35rem)] leading-tight text-white/90 font-normal tracking-[0.28em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              {COMPANY_INFO.giantTitleSubline}
            </p>
          </div>

          {/* LAYER 2: FOREGROUND LAYERED BUILDING SHOWCASE RISING IN FRONT OF GIANT FIRM TEXT */}
          <div
            className="parallax-layer absolute inset-x-0 bottom-[14%] sm:bottom-[15%] z-20 flex justify-center px-6 pointer-events-none"
            style={{
              transform: `translate3d(${px * -16}px, ${-hp * 48 + py * -10}px, 0) scale(${0.96 + hp * 0.1})`,
            }}
          >
            <div className="relative w-full max-w-2xl aspect-[16/9] overflow-hidden shadow-[0_32px_70px_-12px_rgba(0,0,0,0.65)] border border-white/75">
              <ResilientArchImage
                src={COMPANY_INFO.heroImage}
                alt={`${COMPANY_INFO.firmName} featured residential elevation`}
                className="w-full h-full object-cover object-center scale-[1.06]"
                fallbackTitle={COMPANY_INFO.firmName}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] sm:text-xs text-white/95">
                <span className="font-sb-mono">{COMPANY_INFO.heroKicker}</span>
                <span className="font-sb-mono hidden sm:inline">30×40 · 40×60 Plots</span>
              </div>
            </div>
          </div>

          {/* LAYER 3: FOREGROUND LANDSCAPING & ARCHITECTURAL SILHOUETTE PLANES */}
          <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden" aria-hidden="true">
            <svg
              className="parallax-layer absolute -bottom-2 -left-6 w-48 sm:w-72 md:w-96 h-auto opacity-90"
              viewBox="0 0 360 220"
              fill="none"
              style={{
                transform: `translate3d(${-hp * 95 + px * 24}px, ${hp * 32}px, 0)`,
              }}
            >
              <path
                d="M0 220 L0 110 Q48 100 84 134 Q118 82 172 128 Q210 158 250 220 Z"
                fill="#2E3A2B"
                fillOpacity="0.92"
              />
              <path
                d="M0 220 L0 155 Q70 135 130 175 Q175 145 215 220 Z"
                fill="#3F4F3A"
              />
            </svg>
            <svg
              className="parallax-layer absolute -bottom-2 -right-6 w-48 sm:w-72 md:w-96 h-auto opacity-90"
              viewBox="0 0 360 220"
              fill="none"
              style={{
                transform: `translate3d(${hp * 95 + px * 24}px, ${hp * 32}px, 0)`,
              }}
            >
              <path
                d="M360 220 L360 105 Q305 110 268 145 Q225 90 175 138 Q135 170 105 220 Z"
                fill="#2E3A2B"
                fillOpacity="0.92"
              />
              <path
                d="M360 220 L360 155 Q290 140 235 180 Q190 155 155 220 Z"
                fill="#3F4F3A"
              />
            </svg>
          </div>

          {/* LAYER 4: GROUNDED FOREGROUND CAPTION & PRIMARY ACTIONS */}
          <div className="relative z-40 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-end justify-between gap-5">
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-white drop-shadow">
              {COMPANY_INFO.heroSubline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="px-5 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap bg-[#9A5B2F] text-[#FAF6EE] hover:bg-[#1E1D1A] hover:text-white"
              >
                Explore Our Projects
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 text-xs sm:text-sm font-medium bg-black/55 text-white border border-white/35 hover:bg-black/80 transition-colors cursor-pointer whitespace-nowrap backdrop-blur-sm"
              >
                WhatsApp Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
