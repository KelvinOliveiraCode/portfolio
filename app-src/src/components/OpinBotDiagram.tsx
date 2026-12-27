import { useState } from 'react';
import type { PortfolioContent } from '../data/content';

interface OpinBotDiagramProps {
  data: PortfolioContent['opinBot'];
}

interface NodeBox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
}

const RELATED: Record<string, string[]> = {
  user: ['daemon'],
  daemon: ['user', 'agent', 'memory', 'goals'],
  agent: ['daemon', 'tools', 'memory', 'goals'],
  tools: ['agent', 'approvals'],
  approvals: ['tools', 'goals'],
  memory: ['daemon', 'agent'],
  goals: ['daemon', 'agent', 'approvals'],
};

export function OpinBotDiagram({ data }: OpinBotDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>('daemon');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeId = hoveredId ?? selectedId;
  const selected = data.nodes[activeId] ?? data.nodes.daemon;
  const connected = new Set(RELATED[activeId] ?? []);

  const nodes: NodeBox[] = [
    {
      id: 'user',
      x: 16,
      y: 44,
      w: 192,
      h: 92,
      title: data.nodeLabels.user,
      subtitle: data.nodeLabels.userSub,
    },
    {
      id: 'daemon',
      x: 242,
      y: 44,
      w: 192,
      h: 92,
      title: data.nodeLabels.daemon,
      subtitle: data.nodeLabels.daemonSub,
    },
    {
      id: 'agent',
      x: 468,
      y: 44,
      w: 192,
      h: 92,
      title: data.nodeLabels.agent,
      subtitle: data.nodeLabels.agentSub,
    },
    {
      id: 'tools',
      x: 694,
      y: 44,
      w: 198,
      h: 92,
      title: data.nodeLabels.tools,
      subtitle: data.nodeLabels.toolsSub,
    },
    {
      id: 'approvals',
      x: 926,
      y: 44,
      w: 178,
      h: 92,
      title: data.nodeLabels.approvals,
      subtitle: data.nodeLabels.approvalsSub,
    },
    {
      id: 'memory',
      x: 256,
      y: 230,
      w: 280,
      h: 90,
      title: data.nodeLabels.memory,
      subtitle: data.nodeLabels.memorySub,
    },
    {
      id: 'goals',
      x: 598,
      y: 230,
      w: 320,
      h: 90,
      title: data.nodeLabels.goals,
      subtitle: data.nodeLabels.goalsSub,
    },
  ];

  const edges: { from: string; to: string; d: string }[] = [
    { from: 'user', to: 'daemon', d: 'M208 90 L242 90' },
    { from: 'daemon', to: 'agent', d: 'M434 90 L468 90' },
    { from: 'agent', to: 'tools', d: 'M660 90 L694 90' },
    { from: 'tools', to: 'approvals', d: 'M892 90 L926 90' },
    { from: 'daemon', to: 'memory', d: 'M338 136 L338 230' },
    { from: 'agent', to: 'memory', d: 'M514 136 L514 186 L464 186 L464 230' },
    { from: 'agent', to: 'goals', d: 'M612 136 L612 186 L686 186 L686 230' },
    { from: 'goals', to: 'approvals', d: 'M918 275 L1015 275 L1015 136' },
  ];

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <h3 className="text-lg font-semibold text-[var(--ink)]">{data.diagramTitle}</h3>
        <p className="font-mono text-xs text-[var(--ink-secondary)]">{data.diagramHint}</p>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 1120 352"
          className="w-full min-w-[820px] h-auto select-none"
          role="group"
          aria-label={data.diagramTitle}
        >
          <defs>
            {/* Bayer halftone pattern for active node fill */}
            <pattern
              id="opin-dither-active"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <rect width="6" height="6" fill="var(--accent-soft)" />
              <rect x="0" y="0" width="2" height="2" fill="var(--accent)" opacity="0.35" />
              <rect x="3" y="3" width="2" height="2" fill="var(--accent-orange)" opacity="0.24" />
            </pattern>

            {/* Subtle metallic pixel grid for linked inactive nodes */}
            <pattern
              id="opin-dither-idle"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <rect width="8" height="8" fill="var(--surface)" />
              <rect x="0" y="0" width="1.5" height="1.5" fill="var(--metallic)" opacity="0.16" />
              <rect x="4" y="4" width="1.5" height="1.5" fill="var(--accent-magenta)" opacity="0.18" />
            </pattern>

            <marker
              id="opin-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--metallic)" />
            </marker>
            <marker
              id="opin-arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent-orange)" />
            </marker>
          </defs>

          {/* Dashed layer separator between main request flow and persistent/background plane */}
          <line
            x1="16"
            y1="184"
            x2="1104"
            y2="184"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeDasharray="2 6"
            opacity="0.7"
          />

          {/* Connections */}
          {edges.map((edge) => {
            const active = edge.from === activeId || edge.to === activeId;
            return (
              <path
                key={`${edge.from}-${edge.to}`}
                d={edge.d}
                fill="none"
                stroke={active ? 'var(--accent-orange)' : 'var(--border-strong)'}
                strokeWidth={active ? 2.2 : 1.35}
                markerEnd={active ? 'url(#opin-arrow-active)' : 'url(#opin-arrow)'}
                className={active ? 'diagram-flow-active' : 'transition-colors duration-200'}
              />
            );
          })}

          {/* Corner pixel brackets & clickable node boxes */}
          {nodes.map((node) => {
            const isSelected = node.id === selectedId;
            const isActive = node.id === activeId;
            const isLinked = connected.has(node.id);
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${node.title}: ${node.subtitle}`}
                onClick={() => setSelectedId(node.id)}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHoveredId(node.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') setHoveredId(null);
                }}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none transition-transform duration-150"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="6"
                  fill={isActive ? 'url(#opin-dither-active)' : 'url(#opin-dither-idle)'}
                  stroke={
                    isActive
                      ? 'var(--accent-bright)'
                      : isLinked
                        ? 'var(--metallic)'
                        : 'var(--border-strong)'
                  }
                  strokeWidth={isActive ? 2.1 : 1.1}
                  className="transition-colors duration-150"
                />

                {/* Top metallic/crimson pixel strip indicator */}
                <rect
                  x={node.x + 1}
                  y={node.y + 1}
                  width={isActive ? node.w - 2 : 28}
                  height="3"
                  fill={
                    isActive
                      ? 'var(--accent-bright)'
                      : isLinked
                        ? 'var(--accent)'
                        : 'var(--accent-magenta)'
                  }
                  className="transition-all duration-200"
                />

                <text
                  x={node.x + node.w / 2}
                  y={node.y + 42}
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontSize="14.5"
                  fontWeight="600"
                  fontFamily="var(--font-display)"
                >
                  {node.title}
                </text>
                <text
                  x={node.x + node.w / 2}
                  y={node.y + 66}
                  textAnchor="middle"
                  fill={isActive ? 'var(--accent-amber)' : 'var(--ink-secondary)'}
                  fontSize="11.5"
                  fontFamily="var(--font-mono)"
                >
                  {node.subtitle}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected node inspection panel with dither dissolve on switch */}
      <div
        key={selected.id}
        className="dither-dissolve-in border-t border-[var(--border-strong)] pt-6 grid grid-cols-1 md:grid-cols-12 gap-6"
        aria-live="polite"
      >
        <div className="md:col-span-5">
          <p className="font-mono text-xs text-[var(--accent-amber)] mb-1.5">
            {data.selectedNodeHeading} · {selected.shortRole}
          </p>
          <h4 className="text-xl font-semibold text-[var(--ink)]">{selected.label}</h4>
          <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {selected.description}
          </p>
        </div>
        <div className="md:col-span-7 md:pl-8 md:border-l md:border-[var(--border)] flex items-center">
          <ul className="space-y-3 text-sm sm:text-[15px] text-[var(--ink-secondary)]">
            {selected.details.map((detail) => (
              <li key={detail} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 bg-[var(--accent-bright)]"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
