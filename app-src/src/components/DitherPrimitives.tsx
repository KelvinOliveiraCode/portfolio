import { useEffect, useRef, useState } from 'react';
import type { Theme } from '../data/content';

// Canonical 4x4 Bayer ordered dithering threshold matrix (0..15)
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

interface DitherDividerProps {
  from: 'bg' | 'alt';
  to: 'bg' | 'alt';
  accent?: 'red' | 'ember' | 'bone' | 'magenta';
  theme: Theme;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Responsive Bayer 4x4 ordered-dither dissolve band sized from its real
 * container dimensions so cells stay square on every viewport (360px..1920px).
 * Uses a long smoothstep S-curve so transitions between tones are gradual
 * without jagged stripes or hard borders cutting near text.
 */
export function DitherDivider({
  from,
  to,
  accent = 'red',
  theme,
}: DitherDividerProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const isMobile = rect.width < 640;
      const cell = isMobile ? 3 : 4;
      const cols = Math.max(16, Math.ceil(rect.width / cell));
      const rows = Math.max(8, Math.ceil(rect.height / cell));

      canvas.width = cols;
      canvas.height = rows;

      const isDark = theme === 'dark';
      const bgHex = isDark ? '#0B0B0D' : '#F2F0EB';
      const altHex = isDark ? '#16171B' : '#E7E4DC';

      const fromColor = from === 'bg' ? bgHex : altHex;
      const toColor = to === 'bg' ? bgHex : altHex;

      const accentHex =
        accent === 'ember'
          ? isDark
            ? '#F06414'
            : '#C8102E'
          : accent === 'bone'
            ? isDark
              ? '#A8ABB3'
              : '#565861'
            : accent === 'magenta'
              ? '#8E244D'
              : '#C8102E';

      ctx.fillStyle = fromColor;
      ctx.fillRect(0, 0, cols, rows);

      // Gentle accent fleck density feathered across a wide central band
      const accentStrength = isDark ? (isMobile ? 0.08 : 0.14) : isMobile ? 0.05 : 0.09;

      for (let y = 0; y < rows; y++) {
        const rawT = rows > 1 ? y / (rows - 1) : 0.5;
        // Long cubic ease makes top and bottom edges feather gradually into adjacent sections
        const t = smoothstep(0.02, 0.98, rawT);
        for (let x = 0; x < cols; x++) {
          const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
          // Very subtle low-frequency organic drift so the seam never reads as a rigid ruler
          const wave = Math.sin(x * 0.045) * 0.035 + Math.cos(x * 0.02 + y * 0.08) * 0.02;

          if (t + wave > threshold) {
            ctx.fillStyle = toColor;
            ctx.fillRect(x, y, 1, 1);
          }

          const edgeBand = Math.exp(-Math.pow((rawT - 0.5) / 0.34, 2));
          const fleckHash = (BAYER_4X4[(y + 2) & 3][(x + 1) & 3] + 0.5) / 16;
          if (fleckHash < edgeBand * accentStrength && ((x + y) & 1) === 0) {
            ctx.fillStyle = accentHex;
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    };

    render();
    const ro = new ResizeObserver(render);
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, [from, to, accent, theme]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="w-full h-10 sm:h-14 md:h-16 overflow-hidden leading-none select-none pointer-events-none"
    >
      <canvas ref={canvasRef} className="w-full h-full block pixelated" />
    </div>
  );
}

interface DitherFieldProps {
  theme: Theme;
  variant?: 'opin' | 'hero' | 'contact';
  parallax?: boolean;
  className?: string;
}

/**
 * Aspect-locked Bayer 4x4 ordered dither background field.
 * Uses continuous smoothstep falloffs strictly anchored to outer margins and
 * non-text edges so reading columns always preserve clean WCAG AA contrast.
 */
export function DitherField({
  theme,
  variant = 'opin',
  parallax = false,
  className = '',
}: DitherFieldProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const isMobile = rect.width < 640;
      const cell = isMobile ? 4 : 5;
      const w = Math.max(24, Math.ceil(rect.width / cell));
      const h = Math.max(24, Math.ceil(rect.height / cell));

      canvas.width = w;
      canvas.height = h;
      ctx.clearRect(0, 0, w, h);

      const isDark = theme === 'dark';

      for (let y = 0; y < h; y++) {
        const ny = y / h;
        for (let x = 0; x < w; x++) {
          const nx = x / w;
          const bayer = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;

          let intensity = 0;
          if (variant === 'opin') {
            if (isMobile) {
              // Mobile: only whisper-soft top/bottom perimeter seams : zero dither behind prose
              const topEdge = 1 - smoothstep(0.0, 0.08, ny);
              const botEdge = smoothstep(0.92, 1.0, ny);
              intensity = Math.max(topEdge, botEdge) * 0.28;
            } else {
              // Desktop: frame outer left/right margins and extreme top/bottom corners only
              const leftMargin = 1 - smoothstep(0.0, 0.14, nx);
              const rightMargin = smoothstep(0.86, 1.0, nx);
              const sideFrame = Math.max(leftMargin, rightMargin);
              const verticalFeather = smoothstep(0.0, 0.18, ny) * (1 - smoothstep(0.82, 1.0, ny));
              const cornerGlow = Math.max(
                1 - smoothstep(0.0, 0.24, Math.hypot(nx * 1.15, ny * 1.8)),
                1 - smoothstep(0.0, 0.24, Math.hypot((1 - nx) * 1.15, (1 - ny) * 1.8))
              );
              intensity = Math.max(sideFrame * verticalFeather * 0.42, cornerGlow * 0.34);
            }
          } else if (variant === 'hero') {
            if (isMobile) {
              // Mobile: completely clear behind upper text block; subtle bottom edge framing the globe
              const botHalo = 1 - smoothstep(0.05, 0.46, Math.hypot((nx - 0.5) * 1.3, (ny - 0.86) * 1.3));
              const textGuard = smoothstep(0.46, 0.68, ny);
              intensity = botHalo * textGuard * 0.28;
            } else {
              // Desktop: soft radial halo tucked strictly around the right-side globe area
              const d = Math.hypot((nx - 0.82) * 1.18, (ny - 0.52) * 1.12);
              const halo = 1 - smoothstep(0.08, 0.52, d);
              // Protect the entire left text column cleanly with a wide feather
              const leftGuard = smoothstep(0.44, 0.64, nx);
              intensity = halo * leftGuard * 0.36;
            }
          } else {
            // Contact: outer corners only so the surface card reads effortlessly
            const cornerL = 1 - smoothstep(0.0, 0.34, Math.hypot(nx * 1.25, (1 - ny) * 1.4));
            const cornerR = 1 - smoothstep(0.0, 0.36, Math.hypot((1 - nx) * 1.25, ny * 1.4));
            intensity = Math.max(cornerL, cornerR) * (isMobile ? 0.18 : 0.3);
          }

          if (intensity <= 0.015) continue;

          // Continuous probability-based Bayer dither (zero abrupt step-band rings)
          const prob = Math.pow(intensity, 1.18);
          if (bayer >= prob) continue;

          if (isDark) {
            // Smooth tonal transition: wine-magenta (outer fade) -> crimson (mid) -> subtle flame (peak only)
            const toneMix = bayer / Math.max(0.001, prob);
            if (intensity > 0.3 && toneMix < 0.22) {
              ctx.fillStyle = 'rgba(230, 46, 27, 0.65)';
            } else if (intensity > 0.16 && toneMix < 0.58) {
              ctx.fillStyle = 'rgba(200, 16, 46, 0.58)';
            } else {
              ctx.fillStyle = 'rgba(142, 36, 77, 0.48)';
            }
            ctx.fillRect(x, y, 1, 1);
          } else {
            // Light theme: gentle archival crimson & warm-black stipple matching bone paper
            const toneMix = bayer / Math.max(0.001, prob);
            if (toneMix < 0.52) {
              ctx.fillStyle = 'rgba(200, 16, 46, 0.22)';
            } else {
              ctx.fillStyle = 'rgba(11, 11, 13, 0.09)';
            }
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    };

    render();
    const ro = new ResizeObserver(render);
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, [theme, variant]);

  useEffect(() => {
    if (!parallax) return;
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -40 || rect.top > vh + 40) return;
      const center = rect.top + rect.height * 0.5 - vh * 0.5;
      const offset = Math.max(-16, Math.min(16, center * -0.045));
      canvas.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [parallax]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className={`w-full block pixelated ${
          parallax ? 'absolute inset-x-0 -top-6 h-[calc(100%+48px)] will-change-transform' : 'h-full'
        }`}
      />
    </div>
  );
}

interface DitheredImageProps {
  src: string;
  alt: string;
  theme: Theme;
  fallbackTitle: string;
  mode?: 'crimson' | 'ember' | 'bone';
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

/**
 * Renders any editorial image through a true ordered Bayer 4x4 dithering
 * pipeline locked strictly to the official palette.
 */
export function DitheredImage({
  src,
  alt,
  theme,
  fallbackTitle,
  mode = 'crimson',
  className = '',
}: DitheredImageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const targetW = 320;
      const targetH = Math.max(120, Math.round((img.height / Math.max(1, img.width)) * targetW));
      canvas.width = targetW;
      canvas.height = targetH;

      const off = document.createElement('canvas');
      off.width = targetW;
      off.height = targetH;
      const octx = off.getContext('2d');
      if (!octx) return;

      octx.drawImage(img, 0, 0, targetW, targetH);
      let imageData: ImageData;
      try {
        imageData = octx.getImageData(0, 0, targetW, targetH);
      } catch {
        setStatus('error');
        return;
      }

      const data = imageData.data;
      const isDark = theme === 'dark';

      const rampHex = isDark
        ? mode === 'ember'
          ? ['#0B0B0D', '#16171B', '#8E244D', '#C8102E', '#F06414', '#F5A623', '#F2F0EB']
          : mode === 'bone'
            ? ['#0B0B0D', '#16171B', '#1E1F24', '#8E244D', '#A8ABB3', '#C9CCD1', '#F2F0EB']
            : ['#0B0B0D', '#16171B', '#8E244D', '#C8102E', '#E62E1B', '#F06414', '#F2F0EB']
        : mode === 'bone'
          ? ['#0B0B0D', '#16171B', '#1E1F24', '#A8ABB3', '#C9CCD1', '#F2F0EB']
          : ['#0B0B0D', '#16171B', '#8E244D', '#C8102E', '#E62E1B', '#F2F0EB'];

      const ramp = rampHex.map(hexToRgb);
      const levels = ramp.length - 1;

      const out = ctx.createImageData(targetW, targetH);
      const oData = out.data;

      for (let y = 0; y < targetH; y++) {
        for (let x = 0; x < targetW; x++) {
          const i = (y * targetW + x) * 4;
          let lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
          lum = Math.max(0, Math.min(1, (lum - 0.04) * 1.18));

          const bayerOffset = ((BAYER_4X4[y & 3][x & 3] + 0.5) / 16 - 0.5) * 0.72;
          const scaled = Math.max(0, Math.min(levels, lum * levels + bayerOffset));
          const idx = Math.min(levels, Math.max(0, Math.round(scaled)));
          const [r, g, b] = ramp[idx];

          oData[i] = r;
          oData[i + 1] = g;
          oData[i + 2] = b;
          oData[i + 3] = 255;
        }
      }

      ctx.putImageData(out, 0, 0);
      setStatus('ready');
    };

    img.onerror = () => {
      if (!cancelled) setStatus('error');
    };

    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src, theme, mode]);

  if (status === 'error') {
    return (
      <div
        className={`flex items-center justify-center bg-[var(--surface-subtle)] dither-surface-dark border border-[var(--border)] font-display text-sm text-[var(--ink-secondary)] ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackTitle}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[var(--bg)] ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover pixelated transition-opacity duration-300 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {status === 'loading' && (
        <div aria-hidden="true" className="absolute inset-0 dither-surface-dark animate-pulse" />
      )}
    </div>
  );
}
