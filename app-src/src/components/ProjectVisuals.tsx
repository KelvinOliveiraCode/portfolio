import { useState } from 'react';
import type { CaseStudy, CycleStage } from '../data/content';

interface SelfEvoCycleProps {
  stages: CycleStage[];
  hint: string;
  guardrailLabel: string;
  ariaLabel: string;
}

export function SelfEvoCycle({ stages, hint, guardrailLabel, ariaLabel }: SelfEvoCycleProps) {
  const [selectedId, setSelectedId] = useState<string>(stages[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeId = hoveredId ?? selectedId;
  const active = stages.find((s) => s.id === activeId) ?? stages[0];

  const cx = 190;
  const cy = 132;
  const rx = 136;
  const ry = 86;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-[var(--ink-muted)]">{hint}</span>
      </div>

      <svg
        viewBox="0 0 380 264"
        className="w-full h-auto max-w-[460px] mx-auto select-none"
        role="group"
        aria-label={ariaLabel}
      >
        <defs>
          <pattern id="sevo-dither-bg" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1.5" height="1.5" fill="var(--accent)" opacity="0.28" />
            <rect x="3" y="3" width="1.5" height="1.5" fill="var(--accent-magenta)" opacity="0.22" />
          </pattern>
        </defs>

        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill="url(#sevo-dither-bg)"
          stroke="var(--metallic)"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />

        {/* Center active readout */}
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="15"
          fontWeight="600"
          fontFamily="var(--font-display)"
        >
          {active.label}
        </text>
        <text
          x={cx}
          y={cy + 15}
          textAnchor="middle"
          fill="var(--accent-amber)"
          fontSize="10.5"
          fontFamily="var(--font-mono)"
        >
          v2.0.0 · 1.303
        </text>

        {stages.map((stage, i) => {
          const angle = -Math.PI / 2 + (i / stages.length) * Math.PI * 2;
          const x = cx + Math.cos(angle) * rx;
          const y = cy + Math.sin(angle) * ry;
          const isSelected = stage.id === selectedId;
          const isActive = stage.id === active.id;

          return (
            <g
              key={stage.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={stage.label}
              onClick={() => setSelectedId(stage.id)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredId(stage.id);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') setHoveredId(null);
              }}
              onFocus={() => setHoveredId(stage.id)}
              onBlur={() => setHoveredId(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId(stage.id);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={x - 42}
                y={y - 17}
                width="84"
                height="34"
                rx="4"
                fill={isActive ? 'var(--accent)' : 'var(--surface)'}
                stroke={isActive ? 'var(--accent-amber)' : 'var(--border-strong)'}
                strokeWidth={isActive ? 1.8 : 1.1}
                className="transition-colors duration-150"
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fill={isActive ? '#F2F0EB' : 'var(--ink)'}
                fontSize="11.5"
                fontWeight="500"
                fontFamily="var(--font-mono)"
              >
                {stage.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        key={active.id}
        className="dither-dissolve-in border-t border-[var(--border)] pt-4 space-y-1.5"
        aria-live="polite"
      >
        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{active.summary}</p>
        <p className="text-xs font-mono text-[var(--accent-amber)]">
          {guardrailLabel}: {active.guardrail}
        </p>
      </div>
    </div>
  );
}

export function GarimpoArchiveVisual({ ariaLabel }: { ariaLabel: string }) {
  const rows = [
    [1, 0.74, 0.48],
    [2, 0.9, 0.62],
    [3, 0.64, 0.42],
    [4, 0.95, 0.78],
    [5, 0.58, 0.45],
  ];

  return (
    <svg viewBox="0 0 420 220" className="w-full h-auto" role="img" aria-label={ariaLabel}>
      <defs>
        <pattern id="garimpo-dither" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="var(--surface-subtle)" />
          <rect x="0" y="0" width="1.5" height="1.5" fill="var(--accent)" opacity="0.22" />
          <rect x="3" y="3" width="1.5" height="1.5" fill="var(--metallic)" opacity="0.16" />
        </pattern>
      </defs>
      <rect
        x="1"
        y="1"
        width="418"
        height="218"
        rx="8"
        fill="url(#garimpo-dither)"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />
      <line x1="24" y1="42" x2="396" y2="42" stroke="var(--metallic)" strokeWidth="1" opacity="0.55" />
      <rect x="24" y="19" width="90" height="8" rx="1" fill="var(--ink)" opacity="0.9" />
      <rect x="330" y="19" width="66" height="8" rx="1" fill="var(--accent)" opacity="0.85" />

      {rows.map(([index, w1, w2]) => {
        const y = 62 + (index - 1) * 30;
        return (
          <g key={index}>
            <rect
              x="24"
              y={y}
              width="28"
              height="12"
              rx="1"
              fill={index === 4 ? 'var(--accent-orange)' : 'var(--accent-magenta)'}
              opacity={index === 4 ? 0.95 : 0.65}
            />
            <rect
              x="68"
              y={y + 2}
              width={Math.round(180 * w1)}
              height="8"
              rx="1"
              fill="var(--ink)"
              opacity={0.42 + w1 * 0.42}
            />
            <rect
              x="312"
              y={y + 2}
              width={Math.round(84 * w2)}
              height="8"
              rx="1"
              fill={index === 4 ? 'var(--accent-amber)' : 'var(--metallic)'}
              opacity={index === 4 ? 0.95 : 0.55}
            />
            {index < 5 && (
              <line
                x1="24"
                y1={y + 21}
                x2="396"
                y2={y + 21}
                stroke="var(--border)"
                strokeWidth="0.9"
                strokeDasharray="2 3"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function MethodologyIcon({ id }: { id: 'spec' | 'limits' | 'verify' }) {
  if (id === 'spec') {
    return (
      <svg viewBox="0 0 64 44" className="w-16 h-11" aria-hidden="true">
        <defs>
          <pattern id="m-spec-dots" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1.5" height="1.5" fill="var(--accent)" opacity="0.35" />
          </pattern>
        </defs>
        <rect x="4" y="6" width="56" height="32" rx="3" fill="url(#m-spec-dots)" stroke="var(--metallic)" strokeWidth="1.2" />
        <line x1="12" y1="16" x2="36" y2="16" stroke="var(--ink)" strokeWidth="1.8" />
        <line x1="12" y1="23" x2="50" y2="23" stroke="var(--metallic)" strokeWidth="1.3" />
        <line x1="12" y1="30" x2="28" y2="30" stroke="var(--accent-bright)" strokeWidth="1.8" />
      </svg>
    );
  }
  if (id === 'limits') {
    return (
      <svg viewBox="0 0 64 44" className="w-16 h-11" aria-hidden="true">
        <rect x="8" y="6" width="48" height="32" rx="3" fill="none" stroke="var(--metallic)" strokeWidth="1.2" strokeDasharray="3 3" />
        <rect x="18" y="14" width="28" height="16" rx="2" fill="var(--accent-soft)" stroke="var(--accent-bright)" strokeWidth="1.5" />
        <rect x="29" y="19" width="6" height="6" fill="var(--accent-amber)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 44" className="w-16 h-11" aria-hidden="true">
      <line x1="6" y1="32" x2="58" y2="32" stroke="var(--metallic)" strokeWidth="1.2" />
      <rect x="10" y="20" width="8" height="12" fill="var(--accent-magenta)" opacity="0.85" />
      <rect x="22" y="14" width="8" height="18" fill="var(--accent)" opacity="0.9" />
      <rect x="34" y="18" width="8" height="14" fill="var(--accent-orange)" />
      <rect x="46" y="8" width="8" height="24" fill="var(--accent-amber)" />
    </svg>
  );
}

export function CaseStudyMiniDiagram({ type }: { type: CaseStudy['diagramType'] }) {
  const stroke = 'var(--metallic)';
  const crimson = 'var(--accent)';
  const flame = 'var(--accent-bright)';
  const orange = 'var(--accent-orange)';
  const amber = 'var(--accent-amber)';
  const magenta = 'var(--accent-magenta)';
  const ink = 'var(--ink)';

  switch (type) {
    case 'pipeline':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          <path d="M12 36 Q 55 32, 85 18 T 168 10" fill="none" stroke={flame} strokeWidth="1.8" />
          <line x1="12" y1="38" x2="168" y2="38" stroke={stroke} strokeWidth="1" strokeDasharray="2 3" />
          <rect x="82" y="15" width="6" height="6" fill={orange} />
          <rect x="165" y="7" width="6" height="6" fill={amber} />
        </svg>
      );
    case 'rag':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          <rect x="8" y="12" width="38" height="24" rx="2" fill="none" stroke={stroke} strokeWidth="1.2" />
          <rect x="70" y="12" width="40" height="24" rx="2" fill="var(--accent-soft)" stroke={crimson} strokeWidth="1.3" />
          <rect x="134" y="12" width="38" height="24" rx="2" fill="none" stroke={stroke} strokeWidth="1.2" />
          <line x1="46" y1="24" x2="70" y2="24" stroke={orange} strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1="110" y1="24" x2="134" y2="24" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case 'builder':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          <rect x="10" y="8" width="160" height="32" rx="2" fill="none" stroke={stroke} strokeWidth="1.2" />
          <rect x="18" y="15" width="44" height="18" rx="1" fill="var(--accent-soft)" stroke={crimson} strokeWidth="1.2" />
          <rect x="70" y="15" width="90" height="7" rx="1" fill={stroke} opacity="0.65" />
          <rect x="70" y="26" width="58" height="7" rx="1" fill={orange} opacity="0.85" />
        </svg>
      );
    case 'voice':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          {[18, 28, 42, 60, 74, 90, 108, 126, 142, 160].map((x, idx) => {
            const h = [8, 14, 24, 12, 30, 18, 26, 10, 16, 8][idx];
            return (
              <rect
                key={x}
                x={x - 1.5}
                y={24 - h / 2}
                width="3"
                height={h}
                fill={idx === 4 ? amber : idx === 6 ? flame : idx === 2 ? crimson : stroke}
              />
            );
          })}
        </svg>
      );
    case 'patterns':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          {[12, 38, 64, 90, 116, 142].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y={idx % 2 === 0 ? 10 : 22}
              width="20"
              height="16"
              rx="2"
              fill={idx === 3 ? 'var(--accent-soft)' : 'none'}
              stroke={idx === 3 ? flame : idx === 1 ? magenta : stroke}
              strokeWidth="1.25"
            />
          ))}
        </svg>
      );
    case 'guard':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          <line x1="12" y1="24" x2="168" y2="24" stroke={stroke} strokeWidth="1" strokeDasharray="3 3" />
          <rect x="64" y="10" width="52" height="28" rx="3" fill="var(--accent-soft)" stroke={crimson} strokeWidth="1.4" />
          <line x1="78" y1="24" x2="102" y2="24" stroke={amber} strokeWidth="2" />
        </svg>
      );
    case 'scanner':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          <rect x="14" y="10" width="152" height="28" rx="2" fill="none" stroke={stroke} strokeWidth="1.1" />
          <line x1="62" y1="6" x2="62" y2="42" stroke={flame} strokeWidth="1.8" />
          <rect x="93" y="21" width="6" height="6" fill={magenta} />
          <rect x="125" y="21" width="6" height="6" fill={amber} />
        </svg>
      );
    case 'siem':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((c) =>
            [0, 1].map((r) => (
              <rect
                key={`${c}-${r}`}
                x={18 + c * 30}
                y={10 + r * 16}
                width="22"
                height="10"
                rx="1"
                fill={
                  c === 1 && r === 0
                    ? flame
                    : c === 3 && r === 1
                      ? amber
                      : c === 2 && r === 0
                        ? magenta
                        : stroke
                }
                opacity={(c === 1 && r === 0) || (c === 3 && r === 1) ? 0.95 : 0.35}
              />
            ))
          )}
        </svg>
      );
    case 'protocol':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          <rect x="10" y="14" width="34" height="20" rx="1" fill="none" stroke={stroke} strokeWidth="1.2" />
          <rect x="46" y="14" width="24" height="20" rx="1" fill="var(--accent-soft)" stroke={crimson} strokeWidth="1.3" />
          <rect x="72" y="14" width="98" height="20" rx="1" fill="none" stroke={stroke} strokeWidth="1.2" />
          <rect x="54" y="21" width="8" height="6" fill={orange} />
        </svg>
      );
    case 'network':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          <rect x="12" y="8" width="156" height="8" rx="1" fill={stroke} opacity="0.45" />
          <rect x="28" y="20" width="124" height="8" rx="1" fill={crimson} opacity="0.9" />
          <rect x="44" y="32" width="92" height="8" rx="1" fill={magenta} opacity="0.9" />
        </svg>
      );
    case 'signal':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          <rect x="87" y="33" width="6" height="6" fill={amber} />
          <path d="M74 28 A 20 20 0 0 1 106 28" fill="none" stroke={orange} strokeWidth="1.6" />
          <path d="M60 20 A 38 38 0 0 1 120 20" fill="none" stroke={crimson} strokeWidth="1.3" />
          <path d="M46 12 A 56 56 0 0 1 134 12" fill="none" stroke={stroke} strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      );
    case 'search':
      return (
        <svg viewBox="0 0 180 48" className="w-full h-11" aria-hidden="true">
          <rect x="12" y="12" width="96" height="5" rx="1" fill={flame} />
          <rect x="12" y="22" width="72" height="5" rx="1" fill={ink} opacity="0.7" />
          <rect x="12" y="32" width="44" height="5" rx="1" fill={stroke} />
          <circle cx="144" cy="24" r="10" fill="none" stroke={crimson} strokeWidth="1.5" />
          <line x1="151" y1="31" x2="162" y2="41" stroke={amber} strokeWidth="1.8" />
        </svg>
      );
  }
}
