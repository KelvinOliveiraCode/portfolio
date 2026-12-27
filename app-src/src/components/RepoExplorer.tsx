import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { LINKS, type Locale } from '../data/content';
import { REPO_AREAS, type RepoAreaId } from '../data/repos';
import { useReveal } from '../hooks/useReveal';
import { CountUpMetric } from './CountUpMetric';

interface RepoExplorerProps {
  locale: Locale;
}

const AREA_COPY: Record<
  Locale,
  Record<RepoAreaId, { label: string; summary: string }>
> = {
  pt: {
    dados: {
      label: 'Dados',
      summary: 'Análise, classificação, RAG, dashboards e agentes apoiados em dados.',
    },
    web: {
      label: 'Web',
      summary: 'Interfaces web, catálogos abertos, portfólios e ferramentas no navegador.',
    },
    infra: {
      label: 'Infraestrutura',
      summary: 'Redes TCP/IP, IaC, containers, protocolos industriais e diagnóstico RF.',
    },
    cyber: {
      label: 'Cibersegurança',
      summary: 'Segurança em laboratório, CWE, SIEM com MITRE ATT&CK e forense.',
    },
    ti: {
      label: 'TI e suporte',
      summary: 'Automação de manutenção, suporte técnico, inventário e chamados.',
    },
    backend: {
      label: 'Backend',
      summary: 'Daemon Node.js, harness de agente, Java 21, Spring Boot, APIs e Rust.',
    },
  },
  en: {
    dados: {
      label: 'Data',
      summary: 'Analysis, classification, RAG, dashboards, and data-backed agents.',
    },
    web: {
      label: 'Web',
      summary: 'Web interfaces, open catalogs, portfolios, and browser-based tools.',
    },
    infra: {
      label: 'Infrastructure',
      summary: 'TCP/IP networking, IaC, containers, industrial protocols, and RF surveys.',
    },
    cyber: {
      label: 'Cybersecurity',
      summary: 'Lab security testing, CWE, SIEM with MITRE ATT&CK, and forensics.',
    },
    ti: {
      label: 'IT & support',
      summary: 'Maintenance scripts, technical support, asset tracking, and helpdesk.',
    },
    backend: {
      label: 'Backend',
      summary: 'Node.js daemon, agent harness, Java 21, Spring Boot, APIs, and Rust.',
    },
  },
};

export function RepoExplorer({ locale }: RepoExplorerProps) {
  const [selectedArea, setSelectedArea] = useState<'all' | RepoAreaId>('all');
  const [query, setQuery] = useState('');
  const { ref: explorerRef, visible: explorerVisible } = useReveal<HTMLDivElement>(0.05);

  const isPt = locale === 'pt';
  const copy = AREA_COPY[locale];

  const maxCount = Math.max(...REPO_AREAS.map((a) => a.count));

  const filteredAreas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REPO_AREAS.map((area) => {
      const areaLabel = copy[area.id].label;
      if (selectedArea !== 'all' && area.id !== selectedArea) return null;

      if (!q) {
        return {
          ...area,
          label: areaLabel,
          summary: copy[area.id].summary,
          visibleRepos: area.repos,
          showUnlisted: Boolean(area.unlistedCount),
        };
      }

      const areaMatches = areaLabel.toLowerCase().includes(q);
      const matchingRepos = area.repos.filter((name) => name.toLowerCase().includes(q));
      if (!areaMatches && matchingRepos.length === 0) return null;

      return {
        ...area,
        label: areaLabel,
        summary: copy[area.id].summary,
        visibleRepos: areaMatches ? area.repos : matchingRepos,
        showUnlisted: areaMatches && Boolean(area.unlistedCount),
      };
    }).filter((x): x is NonNullable<typeof x> => x !== null);
  }, [selectedArea, query, copy]);

  const totalVisibleMatches = useMemo(() => {
    const seen = new Set<string>();
    for (const a of filteredAreas) {
      for (const r of a.visibleRepos) seen.add(r);
    }
    return seen.size;
  }, [filteredAreas]);

  return (
    <div
      ref={explorerRef}
      className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 sm:p-7 space-y-6"
    >
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[var(--border)]">
        <div className="space-y-1.5">
          <div className="flex items-baseline gap-3 flex-wrap">
            <CountUpMetric
              value="118"
              className="font-mono text-3xl sm:text-4xl font-medium text-[var(--accent-amber)] tabular-nums"
            />
            <span className="text-sm font-medium text-[var(--ink)]">
              {isPt ? 'repositórios públicos únicos no GitHub' : 'unique public GitHub repositories'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
            {isPt
              ? 'As contagens por área somam 122 porque alguns repositórios pertencem a mais de uma área; o total de repositórios únicos é 118. Cada nome confirmado abre o repositório real no GitHub.'
              : 'Area counts sum to 122 because some repositories belong to more than one area; the total of unique repositories is 118. Each confirmed name links directly to its GitHub repository.'}
          </p>
        </div>

        <a
          href={`${LINKS.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors whitespace-nowrap self-start sm:self-auto shrink-0"
        >
          {isPt ? 'Ver perfil no GitHub' : 'View GitHub profile'}
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Filter tabs + search input */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={isPt ? 'Filtrar repositórios por área' : 'Filter repositories by area'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedArea === 'all'}
            onClick={() => setSelectedArea('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedArea === 'all'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'border border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            {isPt ? 'Todos (118)' : 'All (118)'}
          </button>

          {REPO_AREAS.map((area) => {
            const active = selectedArea === area.id;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedArea(area.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  active
                    ? 'bg-[var(--accent)] text-[#F2F0EB]'
                    : 'border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]'
                }`}
              >
                {copy[area.id].label} ({area.count})
              </button>
            );
          })}
        </div>

        <label className="relative flex items-center w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isPt ? 'Buscar por nome ou área' : 'Search by name or area'}
            aria-label={isPt ? 'Buscar repositório por nome ou área' : 'Search repository by name or area'}
            className="w-full h-9 pl-9 pr-8 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] text-xs sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={isPt ? 'Limpar busca' : 'Clear search'}
              className="absolute right-2.5 text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </label>
      </div>

      {/* Grouped nominal list */}
      <div className="min-h-[260px]">
        {filteredAreas.length === 0 ? (
          <div className="py-10 text-center border-t border-[var(--border)] dither-item-in">
            <p className="text-sm text-[var(--ink-secondary)]">
              {isPt ? 'Nenhum repositório encontrado para essa busca.' : 'No repository matched that search.'}
            </p>
          </div>
        ) : (
          <div
            key={`${selectedArea}-${query.trim().toLowerCase()}`}
            className="space-y-8 pt-2"
          >
            {filteredAreas.map((area, areaIdx) => {
              const pct = Math.max(12, Math.round((area.count / maxCount) * 100));
              return (
                <div
                  key={area.id}
                  style={{ animationDelay: `${Math.min(areaIdx * 45, 220)}ms` }}
                  className="dither-item-in border-t border-[var(--border-strong)] pt-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex items-baseline gap-2.5">
                        <h3 className="text-base sm:text-lg font-semibold text-[var(--ink)]">
                          {area.label}
                        </h3>
                        <span className="font-mono text-xs text-[var(--accent-amber)] tabular-nums">
                          {area.count}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-secondary)]">{area.summary}</p>
                    </div>

                    {/* Ordered dither proportion bar animating via transform scaleX once on reveal */}
                    <div className="w-full sm:w-44 h-2 bg-[var(--bg-alt)] rounded-xs overflow-hidden border border-[var(--border)] shrink-0">
                      <div
                        className={`h-full bg-[var(--accent)] bar-grow ${
                          explorerVisible ? 'is-visible' : ''
                        }`}
                        style={{
                          width: `${pct}%`,
                          transitionDelay: `${Math.min(areaIdx * 60, 260)}ms`,
                          backgroundImage:
                            'radial-gradient(rgba(245,166,35,0.5) 1px, transparent 1px)',
                          backgroundSize: '4px 4px',
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                {/* Responsive repo link grid with zero horizontal overflow on 360px */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-1.5">
                  {area.visibleRepos.map((repo) => (
                    <li key={`${area.id}-${repo}`} className="min-w-0">
                      <a
                        href={`${LINKS.github}/${repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-2 py-1.5 border-b border-[var(--border)] font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors min-w-0"
                      >
                        <span className="truncate">{repo}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[var(--metallic)] group-hover:text-[var(--accent-amber)] transition-colors" />
                      </a>
                    </li>
                  ))}
                  {area.showUnlisted && area.unlistedCount && (
                    <li className="min-w-0">
                      <a
                        href={`${LINKS.github}?tab=repositories`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-2 py-1.5 border-b border-dashed border-[var(--border-strong)] font-mono text-xs text-[var(--accent-amber)] hover:text-[var(--accent-text)] transition-colors min-w-0"
                      >
                        <span className="truncate">
                          {isPt
                            ? `+${area.unlistedCount} repositórios públicos no GitHub`
                            : `+${area.unlistedCount} public repositories on GitHub`}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </li>
                  )}
                </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-[var(--ink-muted)] tabular-nums">
        <span>
          {isPt
            ? `${totalVisibleMatches} nomes únicos exibidos · total real de 118 repositórios públicos`
            : `${totalVisibleMatches} unique names shown · 118 unique public repositories total`}
        </span>
        <a
          href={`${LINKS.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent-text)] hover:underline whitespace-nowrap"
        >
          github.com/KelvinOliveiraCode
        </a>
      </div>
    </div>
  );
}
