import { useEffect, useMemo, useRef, useState } from 'react';

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
  decimalSep: '.' | ',';
  thousandsSep: '.' | ',' | '';
  animatable: boolean;
}

function parseMetric(raw: string): ParsedMetric {
  const trimmed = raw.trim();
  const match = trimmed.match(/^([^\d-]*)(-?[\d.,]+)(.*)$/);
  if (!match) {
    return {
      prefix: '',
      target: 0,
      suffix: raw,
      decimals: 0,
      decimalSep: '.',
      thousandsSep: '',
      animatable: false,
    };
  }

  const [, prefix, numStr, suffix] = match;
  let decimalSep: '.' | ',' = '.';
  let thousandsSep: '.' | ',' | '' = '';
  let decimals = 0;
  let normalized = numStr;

  const hasComma = numStr.includes(',');
  const hasDot = numStr.includes('.');

  if (hasComma && hasDot) {
    const lastComma = numStr.lastIndexOf(',');
    const lastDot = numStr.lastIndexOf('.');
    if (lastComma > lastDot) {
      decimalSep = ',';
      thousandsSep = '.';
      decimals = numStr.length - lastComma - 1;
      normalized = numStr.replace(/\./g, '').replace(',', '.');
    } else {
      decimalSep = '.';
      thousandsSep = ',';
      decimals = numStr.length - lastDot - 1;
      normalized = numStr.replace(/,/g, '');
    }
  } else if (hasComma) {
    const parts = numStr.split(',');
    if (parts.length === 2 && parts[1].length === 3 && parts[0].length <= 3) {
      // e.g. "1,303" (EN thousands)
      thousandsSep = ',';
      decimals = 0;
      normalized = numStr.replace(/,/g, '');
    } else {
      // e.g. "0,94" (PT decimal)
      decimalSep = ',';
      decimals = parts[1]?.length ?? 0;
      normalized = numStr.replace(',', '.');
    }
  } else if (hasDot) {
    const parts = numStr.split('.');
    if (parts.length === 2 && parts[1].length === 3 && parts[0].length <= 3) {
      // e.g. "1.303" (PT thousands)
      thousandsSep = '.';
      decimals = 0;
      normalized = numStr.replace(/\./g, '');
    } else {
      // e.g. "0.94" (EN decimal)
      decimalSep = '.';
      decimals = parts[1]?.length ?? 0;
      normalized = numStr;
    }
  }

  const target = Number.parseFloat(normalized);
  if (!Number.isFinite(target) || target === 0) {
    return {
      prefix: '',
      target: 0,
      suffix: raw,
      decimals: 0,
      decimalSep,
      thousandsSep,
      animatable: false,
    };
  }

  return {
    prefix,
    target,
    suffix,
    decimals,
    decimalSep,
    thousandsSep,
    animatable: true,
  };
}

function formatMetric(value: number, parsed: ParsedMetric): string {
  const fixed = value.toFixed(parsed.decimals);
  let [intPart, decPart] = fixed.split('.');

  if (parsed.thousandsSep) {
    intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, parsed.thousandsSep);
  }

  const body = parsed.decimals > 0 && decPart !== undefined
    ? `${intPart}${parsed.decimalSep}${decPart}`
    : intPart;

  return `${parsed.prefix}${body}${parsed.suffix}`;
}

interface CountUpMetricProps {
  value: string;
  duration?: number;
  className?: string;
}

/**
 * Counts a real numeric metric up once upon entering the viewport,
 * always snapping to the exact original formatted string at completion.
 * Screen readers always read the real final value; reduced motion skips animation.
 */
export function CountUpMetric({ value, duration = 880, className = '' }: CountUpMetricProps) {
  const parsed = useMemo(() => parseMetric(value), [value]);
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const doneRef = useRef(false);

  const [display, setDisplay] = useState<string>(() => {
    if (typeof window === 'undefined' || !parsed.animatable) return value;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return value;
    return value;
  });

  useEffect(() => {
    doneRef.current = false;
    setDisplay(value);

    if (!parsed.animatable) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) return;

    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    let rafId = 0;

    const startCount = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      const startTime = performance.now();

      const frame = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        // Ease-out cubic for calm, precise landing
        const eased = 1 - Math.pow(1 - t, 3);
        if (t >= 1) {
          setDisplay(value);
          return;
        }
        setDisplay(formatMetric(parsed.target * eased, parsed));
        rafId = window.requestAnimationFrame(frame);
      };

      setDisplay(formatMetric(0, parsed));
      rafId = window.requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            startCount();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [value, parsed, duration]);

  return (
    <span ref={spanRef} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
