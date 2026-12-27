import { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { Locale, Theme } from '../data/content';
import { DottedGlobe } from './DottedGlobe';

interface HeroScreenProps {
  name: string;
  role: string;
  summary: string;
  primaryCta: string;
  secondaryCta: string;
  globeAlt: string;
  globeCaption: string;
  locale: Locale;
  theme: Theme;
}

/**
 * Single fullscreen first screen (100svh, expanding naturally on compact mobile viewports).
 * Replaces the former split opening screen + duplicated hero with one cohesive entry.
 * Scroll is never locked or hijacked: subtle translateY/scale/opacity parallax tracks real
 * window.scrollY via rAF and clears smoothly into the proof strip below.
 */
export function HeroScreen({
  name,
  role,
  summary,
  primaryCta,
  secondaryCta,
  globeAlt,
  globeCaption,
  locale,
  theme,
}: HeroScreenProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const globeRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLButtonElement | null>(null);

  const isPt = locale === 'pt';

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) {
      if (textRef.current) {
        textRef.current.style.transform = '';
        textRef.current.style.opacity = '';
      }
      if (globeRef.current) {
        globeRef.current.style.transform = '';
        globeRef.current.style.opacity = '';
      }
      if (cueRef.current) {
        cueRef.current.style.opacity = '';
      }
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const height = section.offsetHeight || window.innerHeight || 1;
      const y = window.scrollY;
      const progress = Math.max(0, Math.min(1, y / height));

      if (textRef.current) {
        const ty = -progress * 64;
        const scale = 1 - progress * 0.04;
        const op = Math.max(0, 1 - progress * 1.15);
        textRef.current.style.transform =
          progress === 0
            ? ''
            : `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        textRef.current.style.opacity = progress === 0 ? '' : op.toFixed(3);
      }

      if (globeRef.current) {
        const gty = -progress * 28;
        const gop = Math.max(0, 1 - progress * 1.05);
        globeRef.current.style.transform =
          progress === 0 ? '' : `translate3d(0, ${gty.toFixed(1)}px, 0)`;
        globeRef.current.style.opacity = progress === 0 ? '' : gop.toFixed(3);
      }

      if (cueRef.current) {
        const cueOp = Math.max(0, 1 - progress * 3.4);
        cueRef.current.style.opacity = progress === 0 ? '' : cueOp.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollDown = () => {
    const target = document.getElementById('prova');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (target) {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      aria-label={isPt ? 'Apresentação inicial' : 'Introduction'}
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-x-clip bg-[var(--bg)]"
      style={{
        paddingTop: 'max(4.75rem, calc(env(safe-area-inset-top) + 4.25rem))',
      }}
    >
      <div className="relative flex-1 flex items-center w-full max-w-6xl mx-auto px-5 sm:px-8 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center w-full">
          <div
            ref={textRef}
            className="lg:col-span-7 flex flex-col justify-center will-change-transform"
          >
            <p className="font-display text-lg sm:text-xl font-medium text-[var(--accent-amber)] mb-2">
              {name}
            </p>

            <h1 className="font-display font-semibold tracking-tight text-[clamp(2.2rem,5.2vw,4.35rem)] leading-[1.04] text-[var(--ink)]">
              {role}
            </h1>

            <p className="mt-4 sm:mt-5 max-w-[58ch] text-base sm:text-[17px] leading-relaxed text-[var(--ink-secondary)]">
              {summary}
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#opin-bot"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors whitespace-nowrap"
              >
                {primaryCta}
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#contato"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium border border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap"
              >
                {secondaryCta}
              </a>
            </div>
          </div>

          <div
            ref={globeRef}
            className="lg:col-span-5 flex items-center justify-center will-change-transform"
          >
            <DottedGlobe
              theme={theme}
              alt={globeAlt}
              caption={globeCaption}
              compact
            />
          </div>
        </div>
      </div>

      <div className="relative flex flex-col items-center pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <button
          ref={cueRef}
          type="button"
          onClick={handleScrollDown}
          aria-label={isPt ? 'Rolar para os números' : 'Scroll to proof metrics'}
          className="inline-flex flex-col items-center gap-1 px-4 py-1.5 text-[var(--ink-secondary)] hover:text-[var(--accent-amber)] transition-colors rounded-full"
        >
          <span className="font-mono text-[11px] tracking-wide">
            {isPt ? 'Role para explorar' : 'Scroll to explore'}
          </span>
          <ChevronDown className="w-4 h-4 scroll-cue-bob" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
