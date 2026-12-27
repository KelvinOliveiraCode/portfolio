import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import {
  IMAGES,
  LINKS,
  type CaseStudy,
  type CaseStudyArea,
  type Locale,
  type PortfolioContent,
  type Theme,
} from '../data/content';
import {
  CASE_STUDY_DEEP,
  CERTIFICATE_DEEP,
  EVENTS_DEEP,
  LIVE_SITES,
} from '../data/deepContent';
import { CASE_STUDY_REPO_MAP, CASE_STUDY_SLUGS } from '../data/repos';
import { routeToHash, type AppRoute } from '../hooks/useHashRoute';
import { ContactSection } from './ContactSection';
import { CountUpMetric } from './CountUpMetric';
import { DitherDivider, DitheredImage } from './DitherPrimitives';
import { CaseStudyMiniDiagram, MethodologyIcon } from './ProjectVisuals';
import { RepoExplorer } from './RepoExplorer';

interface CommonViewProps {
  t: PortfolioContent;
  locale: Locale;
  theme: Theme;
  navigate: (route: AppRoute) => void;
}

export function AboutView({ t, locale, theme, navigate }: CommonViewProps) {
  const isPt = locale === 'pt';

  return (
    <div className="dither-dissolve-in">
      <section className="relative overflow-hidden bg-[var(--bg)] pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
          <header className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">
              {isPt ? 'Sobre Kelvin Oliveira' : 'About Kelvin Oliveira'}
            </h1>
            <p className="text-lg sm:text-xl leading-relaxed text-[var(--accent-amber)] font-medium">
              {t.hero.role} · Ananindeua, PA
            </p>
          </header>

          <div className="space-y-5 text-base sm:text-[17px] leading-relaxed text-[var(--ink-secondary)] max-w-[68ch]">
            {isPt ? (
              <>
                <p>
                  Sou desenvolvedor júnior de inteligência artificial e automação baseado em
                  Ananindeua, no Pará. Curso simultaneamente Ciência da Computação no IFPA e Análise
                  e Desenvolvimento de Sistemas (ADS) na Uniasselvi, ambos no período noturno,
                  arranjo que me mantém com disponibilidade integral em horário comercial para
                  atuação remota em empresas brasileiras.
                </p>
                <p>
                  Minha trajetória combina base de computação com construção prática e verificável.
                  Em vez de parar em protótipos descartáveis, prefiro transformar ideias em sistemas
                  documentados, testáveis e fáceis de auditar: agentes de IA com limites explícitos,
                  pipelines RAG, integrações MCP e automações com n8n, sustentados por uma base
                  forte em backend e dados com Java e Spring Boot, JavaScript e TypeScript com Node,
                  Python, Go, Rust e o que a stack pedir.
                </p>
                <p>
                  O OPIN BOT é meu projeto principal: um assistente pessoal local executado como
                  daemon Node.js sem nenhuma dependência npm, com interface web própria, Pi Coding
                  Agent como motor, memória em Markdown, aprovações baseadas em regras, trilha de
                  auditoria, metas em background com limites e 138 testes rápidos, 142 na suíte
                  completa. Ele resume minha forma de trabalhar: contrato claro antes de código,
                  controle humano onde há risco e verificação executável.
                </p>
                <p>
                  Ao lado dele mantenho o SelfEvoPI (versão 2.0.0, zero dependências, 1.303 testes),
                  a operação Kodaros (53 ferramentas e 50 demonstrações), o Cloud4All Brasil (atlas
                  aberto com 145 serviços de 16 provedores apresentado no XV CONNEPI 2026, em
                  Fortaleza), a oficina ministrada no VIII SIEPEX 2026 (40h), 7 bootcamps
                  corporativos DIO em 2026 (310h verificáveis) e 118 repositórios públicos únicos no
                  GitHub distribuídos entre dados, web, infraestrutura, cibersegurança, TI e backend.
                </p>
                <p>
                  Tenho inglês nível B2 para leitura técnica, escrita de documentação e comunicação
                  no dia a dia com equipes de engenharia. Busco uma oportunidade júnior remota onde
                  eu possa contribuir entregando código confiável, aprender com engenheiros mais
                  experientes e evoluir em problemas reais de produção.
                </p>
              </>
            ) : (
              <>
                <p>
                  I am a junior AI and automation developer based in Ananindeua, Pará, Brazil. I
                  simultaneously study Computer Science at IFPA and Systems Analysis and Development
                  (ADS) at Uniasselvi, both in the evening program, keeping full business-hours
                  availability for remote roles at Brazilian companies.
                </p>
                <p>
                  My background combines computer science fundamentals with practical, verifiable
                  building. Instead of stopping at throwaway demos, I prefer turning ideas into
                  documented, testable, auditable systems: bounded AI agents, RAG pipelines, MCP
                  integrations, and n8n automations, backed by a strong foundation in backend and data
                  across Java with Spring Boot, JavaScript and TypeScript with Node, Python, Go,
                  Rust, and whatever the stack calls for.
                </p>
                <p>
                  OPIN BOT is my flagship project: a local personal assistant running as a
                  zero-dependency Node.js daemon with its own web interface, Pi Coding Agent as the
                  core engine, Markdown memory, rule-based approvals, audit logging, bounded
                  background goals, and 138 fast tests, 142 in the full suite. It captures how I
                  approach engineering: clear contracts before code, human control where risk
                  exists, and runnable verification.
                </p>
                <p>
                  Alongside it I maintain SelfEvoPI (v2.0.0, zero dependencies, 1,303 tests),
                  Kodaros (53 tools and 50 demos), Cloud4All Brasil (open cloud atlas with 145
                  services across 16 providers presented at XV CONNEPI 2026 in Fortaleza), the VIII
                  SIEPEX 2026 workshop (40h), 7 corporate DIO bootcamps in 2026 (310 verifiable
                  hours), and 118 unique public GitHub repositories spanning data, web,
                  infrastructure, cybersecurity, IT support, and backend.
                </p>
                <p>
                  I hold B2 English proficiency for technical reading, documentation, and everyday
                  written or spoken collaboration. I am looking for a remote junior role where I can
                  ship reliable software, learn from experienced engineers, and work on real
                  production problems.
                </p>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={routeToHash({ view: 'projetos' })}
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'projetos' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors"
            >
              {isPt ? 'Explorar projetos e casos' : 'Explore projects and cases'}
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={routeToHash({ view: 'certificados' })}
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'certificados' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--border-strong)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
            >
              {isPt ? 'Ver certificados (310h)' : 'View certificates (310h)'}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <DitherDivider from="bg" to="alt" accent="red" theme={theme} />

      {/* Education + How I work */}
      <section className="bg-[var(--bg-alt)] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                {t.credentials.educationTitle}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {t.credentials.educationSubtitle}
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.credentials.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="pt-4 border-t border-[var(--border-strong)] space-y-1.5"
                >
                  <p className="text-xs font-mono text-[var(--accent-orange)]">{edu.institution}</p>
                  <h3 className="text-base font-semibold text-[var(--ink)]">{edu.degree}</h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-snug">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-[var(--border-strong)] space-y-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                {t.methodology.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)]">
                {t.methodology.subtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.methodology.pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-col space-y-5 pt-6 border-t border-[var(--border-strong)]"
                >
                  <MethodologyIcon id={pillar.id} />
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--ink)]">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {pillar.statement}
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-bright)]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DitherDivider from="alt" to="bg" accent="ember" theme={theme} />

      <ContactSection contact={t.contact} />
    </div>
  );
}

export function CertificatesView({ t, locale, theme, navigate }: CommonViewProps) {
  const isPt = locale === 'pt';
  const certDetails = CERTIFICATE_DEEP[locale];
  const eventDetails = EVENTS_DEEP[locale];

  return (
    <div className="dither-dissolve-in">
      <section className="relative overflow-hidden bg-[var(--bg)] pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          <header className="max-w-3xl space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">
              {isPt ? 'Certificados e eventos' : 'Certificates and events'}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
              {isPt
                ? '7 bootcamps corporativos DIO concluídos em 2026 somando 310 horas verificáveis, com código individual de autenticidade, contexto prático e projetos finais, além das participações no XV CONNEPI 2026 (24h) e no VIII SIEPEX 2026 (40h).'
                : '7 corporate DIO bootcamps completed in 2026 totaling 310 verifiable hours, complete with individual verification codes, practical context, and capstones, alongside XV CONNEPI 2026 (24h) and VIII SIEPEX 2026 (40h).'}
            </p>
          </header>

          {/* Summary figures */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--border-strong)]">
            <div>
              <CountUpMetric
                value="310h"
                className="font-mono text-3xl sm:text-4xl font-medium text-[var(--accent-amber)] tabular-nums"
              />
              <p className="text-sm text-[var(--ink)] mt-1">
                {isPt ? '7 bootcamps corporativos DIO' : '7 corporate DIO bootcamps'}
              </p>
              <p className="text-xs text-[var(--ink-muted)]">2026</p>
            </div>
            <div>
              <CountUpMetric
                value="24h"
                className="font-mono text-3xl sm:text-4xl font-medium text-[var(--accent-bright)] tabular-nums"
              />
              <p className="text-sm text-[var(--ink)] mt-1">XV CONNEPI 2026</p>
              <p className="text-xs text-[var(--ink-muted)]">
                {isPt
                  ? 'Resumo expandido aprovado e apresentado · Fortaleza'
                  : 'Expanded abstract approved and presented · Fortaleza'}
              </p>
            </div>
            <div>
              <CountUpMetric
                value="40h"
                className="font-mono text-3xl sm:text-4xl font-medium text-[var(--ink)] tabular-nums"
              />
              <p className="text-sm text-[var(--ink)] mt-1">VIII SIEPEX 2026</p>
              <p className="text-xs text-[var(--ink-muted)]">
                {isPt ? 'Oficina ministrada' : 'Workshop delivered'}
              </p>
            </div>
          </div>

          {/* Detailed cards for each of the 7 verifiable DIO bootcamps */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[var(--border)] pb-4">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                {isPt
                  ? 'Bootcamps DIO verificáveis (310h)'
                  : 'Verifiable DIO bootcamps (310h)'}
              </h2>
              <p className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">2026</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {t.credentials.bootcamps.map((b) => {
                const detail = certDetails.find((c) => c.id === b.id);
                return (
                  <article
                    key={b.id}
                    className="dither-card rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] overflow-hidden"
                  >
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
                      {/* Certificate preview / verification frame */}
                      <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[var(--bg-alt)] p-5 sm:p-6 flex flex-col justify-between gap-4">
                        {detail?.image ? (
                          <a
                            href={detail.image}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={
                              isPt
                                ? `Abrir imagem do certificado ${b.partner}: ${b.program} em nova guia`
                                : `Open certificate image ${b.partner}: ${b.program} in a new tab`
                            }
                            className="group block overflow-hidden rounded-xl border border-[var(--border-strong)] bg-white hover:border-[var(--accent)] transition-colors"
                          >
                            <img
                              src={detail.image}
                              alt={
                                isPt
                                  ? `Certificado DIO: ${b.partner}, ${b.program} (${b.hours})`
                                  : `DIO certificate: ${b.partner}, ${b.program} (${b.hours})`
                              }
                              className="w-full h-auto block object-contain"
                              loading="lazy"
                            />
                          </a>
                        ) : (
                          <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg)] p-5 space-y-4">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-amber)]">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                DIO · {detail?.year ?? '2026'}
                              </span>
                              <span className="font-mono text-xs text-[var(--ink)] tabular-nums">
                                {b.hours}
                              </span>
                            </div>
                            <div className="space-y-1">
                              <p className="font-display text-lg font-semibold text-[var(--ink)] leading-snug">
                                {b.partner}
                              </p>
                              <p className="text-sm text-[var(--ink-secondary)] leading-snug">
                                {b.program}
                              </p>
                            </div>
                            <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2 font-mono text-[11px]">
                              <span className="text-[var(--ink-muted)]">
                                {isPt ? 'Código' : 'ID'}: {detail?.code}
                              </span>
                              <Award className="w-4 h-4 text-[var(--accent-orange)]" aria-hidden="true" />
                            </div>
                          </div>
                        )}

                        <a
                          href={b.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors whitespace-nowrap"
                        >
                          {isPt ? 'Abrir certificado na DIO' : 'Open certificate on DIO'}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {/* Deep practical context */}
                      <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h3 className="text-xl sm:text-2xl font-semibold text-[var(--ink)]">
                            {b.partner} · {b.program}
                          </h3>
                          <span className="font-mono text-xs text-[var(--accent-amber)] tabular-nums">
                            {b.hours} · {detail?.year ?? '2026'}
                          </span>
                        </div>

                        <p className="text-sm font-mono text-[var(--ink-muted)]">
                          {isPt ? 'Entrega / foco:' : 'Capstone / focus:'}{' '}
                          <span className="text-[var(--ink)] font-sans font-medium">{b.capstone}</span>
                        </p>

                        {detail && (
                          <>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                              {detail.whatWasDone}
                            </p>

                            <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                              {detail.learned.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-bright)]"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            {detail.relatedCaseSlug && detail.relatedCaseTitle && (
                              <div className="pt-3 border-t border-[var(--border)]">
                                <a
                                  href={routeToHash({ view: 'caso', slug: detail.relatedCaseSlug })}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigate({ view: 'caso', slug: detail.relatedCaseSlug! });
                                  }}
                                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)] hover:underline"
                                >
                                  {isPt
                                    ? `Abrir estudo de caso: ${detail.relatedCaseTitle}`
                                    : `Open case study: ${detail.relatedCaseTitle}`}
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <DitherDivider from="bg" to="alt" accent="ember" theme={theme} />

      {/* Academic Events & Extension (CONNEPI 24h + SIEPEX 40h) */}
      <section className="bg-[var(--bg-alt)] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
              {isPt ? 'Eventos e extensão (2026)' : 'Conferences and extension (2026)'}
            </h2>
            <div className="space-y-6">
              {eventDetails.map((ev) => {
                const heading =
                  ev.id === 'connepi'
                    ? isPt
                      ? 'XV CONNEPI 2026 · Cloud4All Brasil'
                      : 'XV CONNEPI 2026 · Cloud4All Brasil'
                    : isPt
                      ? 'VIII SIEPEX 2026 · Oficina prática'
                      : 'VIII SIEPEX 2026 · Hands-on workshop';

                return (
                  <article
                    key={ev.id}
                    className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 space-y-4"
                  >
                    <p className="font-mono text-xs text-[var(--accent-amber)] tabular-nums">
                      {ev.year} · {ev.hours} · {ev.role}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[var(--ink)]">
                      {heading}
                    </h3>
                    <p className="text-xs font-mono text-[var(--ink-muted)]">{ev.location}</p>
                    <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed">
                      {ev.scope}
                    </p>
                    <ul className="space-y-2 text-sm text-[var(--ink-secondary)] pt-2 border-t border-[var(--border)]">
                      {ev.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-bright)]"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg)]">
              <DitheredImage
                src={IMAGES.connepiStage}
                alt={t.presentations.imageAlt}
                theme={theme}
                mode="bone"
                fallbackTitle="XV CONNEPI 2026"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ProjectsView({ t, locale, theme, navigate }: CommonViewProps) {
  const isPt = locale === 'pt';
  const [activeFilter, setActiveFilter] = useState<CaseStudyArea>('all');

  const filteredStudies =
    activeFilter === 'all'
      ? t.caseStudies.items
      : t.caseStudies.items.filter((item) => item.areas.includes(activeFilter));

  const statusLabel = (status: 'active' | 'archived' | 'preview') => {
    if (status === 'archived') return isPt ? 'Encerrado' : 'Concluded';
    if (status === 'preview') return isPt ? 'Preview 2027' : 'Preview 2027';
    return isPt ? 'No ar / público' : 'Public / live';
  };

  return (
    <div className="dither-dissolve-in">
      {/* Deep Header + Quick jump anchors */}
      <section className="relative overflow-hidden bg-[var(--bg)] pt-28 sm:pt-36 pb-14 sm:pb-20">
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <header className="max-w-3xl space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">
              {isPt ? 'Projetos, sites e repositórios' : 'Projects, live sites, and repositories'}
            </h1>
            <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
              {isPt
                ? 'Catálogo técnico completo: os 12 casos de estudo com página dedicada, os 15 projetos web no ar / públicos e o explorador nominal dos 118 repositórios únicos no GitHub distribuídos nas 6 áreas reais.'
                : 'Complete technical catalog: all 12 dedicated case study pages, the 15 public web projects, and the nominal explorer of all 118 unique public GitHub repositories across the 6 real areas.'}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono">
              <a
                href="#casos"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('casos')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-[var(--accent-amber)] hover:text-[var(--accent-text)] transition-colors"
              >
                {isPt ? '12 casos de estudo ↓' : '12 case studies ↓'}
              </a>
              <a
                href="#sites"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('sites')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-[var(--accent-amber)] hover:text-[var(--accent-text)] transition-colors"
              >
                {isPt ? '15 páginas no ar ↓' : '15 live pages ↓'}
              </a>
              <a
                href="#repositorios"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('repositorios')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-[var(--accent-amber)] hover:text-[var(--accent-text)] transition-colors"
              >
                {isPt ? '118 repositórios ↓' : '118 repositories ↓'}
              </a>
            </div>
          </header>

          {/* Summary figures */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[var(--border-strong)]">
            <div>
              <CountUpMetric
                value="12"
                className="font-mono text-3xl font-medium text-[var(--accent-amber)] tabular-nums"
              />
              <p className="text-xs text-[var(--ink-secondary)] mt-1">
                {isPt ? 'casos de estudo aprofundados' : 'in-depth case studies'}
              </p>
            </div>
            <div>
              <CountUpMetric
                value="15"
                className="font-mono text-3xl font-medium text-[var(--ink)] tabular-nums"
              />
              <p className="text-xs text-[var(--ink-secondary)] mt-1">
                {isPt ? 'sites e páginas públicas' : 'public web pages'}
              </p>
            </div>
            <div>
              <CountUpMetric
                value="118"
                className="font-mono text-3xl font-medium text-[var(--accent-bright)] tabular-nums"
              />
              <p className="text-xs text-[var(--ink-secondary)] mt-1">
                {isPt ? 'repositórios únicos no GitHub' : 'unique GitHub repositories'}
              </p>
            </div>
            <div>
              <CountUpMetric
                value="138"
                className="font-mono text-3xl font-medium text-[var(--ink)] tabular-nums"
              />
              <p className="text-xs text-[var(--ink-secondary)] mt-1">
                {isPt
                  ? 'testes rápidos · 142 na suíte (OPIN BOT)'
                  : 'fast tests · 142 full suite (OPIN BOT)'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <DitherDivider from="bg" to="alt" accent="red" theme={theme} />

      {/* 12 Case Studies */}
      <section id="casos" className="scroll-mt-20 bg-[var(--bg-alt)] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                {isPt ? '12 casos de estudo' : '12 case studies'}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)]">
                {isPt
                  ? 'Cada cartão abre uma página própria com problema, contexto, arquitetura, decisões e trade-offs, entregas e validação real.'
                  : 'Each card opens a dedicated page with problem, context, architecture, decisions and trade-offs, deliverables, and real validation.'}
              </p>
            </div>
            <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums shrink-0">
              {t.caseStudies.countLabel(filteredStudies.length)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={isPt ? 'Filtrar casos de estudo por área' : 'Filter case studies by area'}
            className="flex flex-wrap items-center gap-2"
          >
            {t.caseStudies.filters.map((filter) => {
              const isActive = filter.id === activeFilter;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[var(--accent)] text-[#F2F0EB]'
                      : 'border border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface)]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div key={activeFilter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStudies.map((study, idx) => {
              const slug = CASE_STUDY_SLUGS[study.id] ?? study.id;
              return (
                <a
                  key={study.id}
                  href={routeToHash({ view: 'caso', slug })}
                  style={{ animationDelay: `${Math.min(idx * 30, 220)}ms` }}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ view: 'caso', slug });
                  }}
                  className="dither-card dither-item-in group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--accent)] transition-colors"
                >
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-mono text-[11px] text-[var(--ink-secondary)]">
                        {study.areas.map((a) => t.caseStudies.areaLabels[a]).join(' · ')}
                      </p>
                      <ArrowUpRight className="w-4 h-4 text-[var(--metallic)] group-hover:text-[var(--accent-amber)] transition-colors shrink-0" />
                    </div>
                    <div className="py-1">
                      <CaseStudyMiniDiagram type={study.diagramType} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--ink)]">{study.title}</h3>
                      <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {study.headline}
                      </p>
                    </div>
                  </div>
                  <div className="relative z-10 mt-5 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-[var(--ink-muted)] truncate">
                      {study.stack}
                    </span>
                    <span className="text-xs font-medium text-[var(--accent-text)] whitespace-nowrap shrink-0">
                      {isPt ? 'Ler caso' : 'Read case'}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <DitherDivider from="alt" to="bg" accent="ember" theme={theme} />

      {/* 15 Live Sites */}
      <section id="sites" className="scroll-mt-20 bg-[var(--bg)] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
              {isPt ? '15 páginas e projetos web públicos' : '15 public web pages and projects'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {isPt
                ? 'Seleção com contexto real de cada interface pública. Links externos de hospedagem só aparecem quando confirmados (Portfólio e Evolith); os demais apontam diretamente para o repositório público correspondente no GitHub.'
                : 'Selection with real context for each public web interface. External hosting links are included only where verified (Portfolio and Evolith); all others link straight to their public GitHub repository.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LIVE_SITES.map((site) => (
              <article
                key={site.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[var(--ink-muted)] truncate">{site.repo}</span>
                    <span
                      className={
                        site.status === 'archived'
                          ? 'text-[var(--ink-muted)] whitespace-nowrap'
                          : site.status === 'preview'
                            ? 'text-[var(--accent-amber)] whitespace-nowrap'
                            : 'text-[var(--accent-orange)] whitespace-nowrap'
                      }
                    >
                      {statusLabel(site.status)}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--ink)]">{site.name}</h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {site.context[locale]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center gap-4 text-xs font-medium">
                  {site.liveUrl && (
                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent-amber)] hover:underline whitespace-nowrap"
                    >
                      {isPt ? 'Abrir site' : 'Open site'}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={site.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent-text)] hover:underline whitespace-nowrap"
                  >
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DitherDivider from="bg" to="alt" accent="magenta" theme={theme} />

      {/* Full Nominal 118-Repository Explorer */}
      <section id="repositorios" className="scroll-mt-20 bg-[var(--bg-alt)] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
              {t.repoExplorer.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)]">
              {t.repoExplorer.subtitle}
            </p>
          </div>
          <RepoExplorer locale={locale} />
        </div>
      </section>
    </div>
  );
}

export function CaseStudyPageView({
  study,
  t,
  locale,
  theme,
  navigate,
}: CommonViewProps & { study: CaseStudy }) {
  const isPt = locale === 'pt';
  const items = t.caseStudies.items;
  const idx = items.findIndex((i) => i.id === study.id);
  const prevStudy = items[(idx - 1 + items.length) % items.length];
  const nextStudy = items[(idx + 1) % items.length];
  const prevSlug = CASE_STUDY_SLUGS[prevStudy.id] ?? prevStudy.id;
  const nextSlug = CASE_STUDY_SLUGS[nextStudy.id] ?? nextStudy.id;

  const repoName = CASE_STUDY_REPO_MAP[study.id];
  const repoUrl = repoName ? `${LINKS.github}/${repoName}` : LINKS.github;
  const deep = CASE_STUDY_DEEP[locale][study.id];

  return (
    <div className="dither-dissolve-in">
      <section className="relative overflow-hidden bg-[var(--bg)] pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
          <header className="space-y-4">
            <p className="font-mono text-xs text-[var(--accent-amber)]">
              {study.areas.map((a) => t.caseStudies.areaLabels[a]).join(' · ')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">
              {study.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-2xl">
              {study.headline}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors"
              >
                {repoName ? `github.com/.../${repoName}` : t.caseStudies.modal.repoCta}
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {deep?.siteUrl && (
                <a
                  href={deep.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border border-[var(--border-strong)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                >
                  {isPt ? 'Abrir site' : 'Open site'}
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {deep?.relatedCertLabel && (
                <a
                  href={routeToHash({ view: 'certificados' })}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ view: 'certificados' });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border border-[var(--border-strong)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                >
                  {deep.relatedCertLabel}
                  <Award className="w-4 h-4 text-[var(--accent-amber)]" />
                </a>
              )}
            </div>
          </header>

          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 space-y-6">
            <CaseStudyMiniDiagram type={study.diagramType} />
            <p className="font-mono text-xs text-[var(--ink-muted)]">
              {t.caseStudies.modal.stack}: {study.stack}
            </p>
          </div>

          <div className="space-y-9 border-t border-[var(--border)] pt-8">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-[var(--ink)]">
                {t.caseStudies.modal.problem}
              </h2>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                {study.problem}
              </p>
            </div>

            {deep && (
              <>
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold text-[var(--ink)]">
                    {isPt ? 'Contexto' : 'Context'}
                  </h2>
                  <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                    {deep.context}
                  </p>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-semibold text-[var(--ink)]">
                    {isPt ? 'Arquitetura' : 'Architecture'}
                  </h2>
                  <p className="font-mono text-xs sm:text-sm leading-relaxed text-[var(--ink)] bg-[var(--bg-alt)] border border-[var(--border)] rounded-xl p-4">
                    {deep.architecture}
                  </p>
                </div>
              </>
            )}

            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-[var(--ink)]">
                {t.caseStudies.modal.built}
              </h2>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                {study.approach}
              </p>
            </div>

            {deep && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-[var(--ink)]">
                  {isPt ? 'Decisões e trade-offs' : 'Decisions and trade-offs'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {deep.decisions.map((dec) => (
                    <div
                      key={dec.title}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2"
                    >
                      <h3 className="text-sm font-semibold text-[var(--ink)]">{dec.title}</h3>
                      <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {dec.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-[var(--ink)]">
                {t.caseStudies.modal.deliverables}
              </h2>
              <ul className="space-y-2.5 text-base text-[var(--ink-secondary)]">
                {study.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent-bright)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-[var(--ink)]">
                {t.caseStudies.modal.metrics}
              </h2>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                {study.metricsSummary}
              </p>
            </div>
          </div>

          <DitherDivider from="bg" to="bg" accent="red" theme={theme} />

          {/* Prev / Next case navigation */}
          <nav
            aria-label={isPt ? 'Navegação entre casos de estudo' : 'Case study navigation'}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <a
              href={routeToHash({ view: 'caso', slug: prevSlug })}
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'caso', slug: prevSlug });
              }}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 hover:border-[var(--accent)] transition-colors space-y-1"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--ink-muted)]">
                <ArrowLeft className="w-3 h-3" />
                {isPt ? 'Caso anterior' : 'Previous case'}
              </span>
              <p className="text-sm font-semibold text-[var(--ink)]">{prevStudy.title}</p>
            </a>

            <a
              href={routeToHash({ view: 'caso', slug: nextSlug })}
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'caso', slug: nextSlug });
              }}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 hover:border-[var(--accent)] transition-colors space-y-1 sm:text-right"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--ink-muted)] sm:ml-auto">
                {isPt ? 'Próximo caso' : 'Next case'}
                <ArrowRight className="w-3 h-3" />
              </span>
              <p className="text-sm font-semibold text-[var(--ink)]">{nextStudy.title}</p>
            </a>
          </nav>

          <div className="pt-2">
            <a
              href={routeToHash({ view: 'projetos' })}
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'projetos' });
              }}
              className="inline-flex items-center gap-2 text-xs font-mono text-[var(--ink-secondary)] hover:text-[var(--accent-amber)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {isPt ? 'Voltar para todos os projetos' : 'Back to all projects'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export function MainProjectCaseView({ t, locale, navigate, slug }: CommonViewProps & { slug: string }) {
  const isPt = locale === 'pt';
  const isOpin = slug === 'opin-bot';
  const title = isOpin ? t.opinBot.title : t.mainProjects.selfEvoPi.title;
  const lead = isOpin ? t.opinBot.lead : t.mainProjects.selfEvoPi.description;
  const metrics = isOpin ? t.opinBot.metrics : t.mainProjects.selfEvoPi.metrics;
  const repoUrl = isOpin ? LINKS.opinBotRepo : 'https://github.com/KelvinOliveiraCode/SelfEvoPI';
  const columns = isOpin
    ? t.opinBot.columns
    : t.mainProjects.selfEvoPi.stages.map((s) => ({ title: s.label, body: `${s.summary} ${s.guardrail}` }));
  return (
    <div className="dither-dissolve-in">
      <section className="bg-[var(--bg)] pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
          <header className="space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">{title}</h1>
            <p className="text-lg leading-relaxed text-[var(--ink-secondary)] max-w-[68ch]">{lead}</p>
            <a href={repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium text-[var(--accent)]">
              {isPt ? 'Ver código no GitHub' : 'View code on GitHub'} <ArrowUpRight className="w-4 h-4" />
            </a>
          </header>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {metrics.map((m) => (
              <div key={m.label} className="border-t border-[var(--border-strong)] pt-4">
                <p className="font-display text-3xl font-semibold text-[var(--ink)]">{m.value}</p>
                <p className="text-sm text-[var(--ink-secondary)]">{m.label}</p>
              </div>
            ))}
          </div>
          <div className="space-y-8">
            {columns.map((c) => (
              <article key={c.title} className="space-y-2">
                <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">{c.title}</h2>
                <p className="leading-relaxed text-[var(--ink-secondary)] max-w-[68ch]">{c.body}</p>
              </article>
            ))}
          </div>
          <a href={routeToHash({ view: 'projetos' })} onClick={(e) => { e.preventDefault(); navigate({ view: 'projetos' }); }} className="inline-flex items-center gap-2 font-medium text-[var(--accent)]">
            <ArrowLeft className="w-4 h-4" /> {isPt ? 'Todos os projetos' : 'All projects'}
          </a>
        </div>
      </section>
      <ContactSection contact={t.contact} />
    </div>
  );
}
