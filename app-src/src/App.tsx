import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
} from 'lucide-react';
import {
  IMAGES,
  LINKS,
  PORTFOLIO_CONTENT,
  type CaseStudyArea,
  type Locale,
  type Theme,
} from './data/content';
import { FloatingHeader } from './components/FloatingHeader';
import { OpinBotDiagram } from './components/OpinBotDiagram';
import {
  DitherDivider,
  DitherField,
  DitheredImage,
} from './components/DitherPrimitives';
import {
  CaseStudyMiniDiagram,
  GarimpoArchiveVisual,
  MethodologyIcon,
  SelfEvoCycle,
} from './components/ProjectVisuals';
import { ContactSection } from './components/ContactSection';
import { CountUpMetric } from './components/CountUpMetric';
import { HeroScreen } from './components/HeroScreen';
import {
  AboutView,
  CaseStudyPageView,
  MainProjectCaseView,
  CertificatesView,
  ProjectsView,
} from './components/Views';
import { CASE_STUDY_SLUGS } from './data/repos';
import { routeToHash, useHashRoute } from './hooks/useHashRoute';
import { useReveal } from './hooks/useReveal';

function RevealContent({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.06);
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

function RevealStagger({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.05);
  return (
    <div ref={ref} className={`reveal-stagger ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'pt';
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'en' || param === 'pt') return param;
    const saved = localStorage.getItem('ko-locale');
    return saved === 'en' ? 'en' : 'pt';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  const [activeFilter, setActiveFilter] = useState<CaseStudyArea>('all');

  const { route, navigate } = useHashRoute();

  const t = PORTFOLIO_CONTENT[locale];

  const activeCaseStudy =
    route.view === 'caso'
      ? t.caseStudies.items.find(
          (item) => (CASE_STUDY_SLUGS[item.id] ?? item.id) === route.slug
        ) ?? null
      : null;

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';

    const isPt = locale === 'pt';
    let pageTitle = t.meta.pageTitle;
    let pageDescription = t.meta.pageDescription;

    if (route.view === 'sobre') {
      pageTitle = isPt ? 'Sobre: Kelvin Oliveira' : 'About: Kelvin Oliveira';
      pageDescription = isPt
        ? 'Formação, metodologia de engenharia e trajetória de Kelvin Oliveira em inteligência artificial e automação.'
        : 'Education, engineering methodology, and background of Kelvin Oliveira in AI and automation.';
    } else if (route.view === 'certificados') {
      pageTitle = isPt
        ? 'Certificados e eventos: Kelvin Oliveira'
        : 'Certificates and events: Kelvin Oliveira';
      pageDescription = isPt
        ? '7 bootcamps corporativos DIO em 2026 (310h verificáveis), XV CONNEPI 2026 (24h) e VIII SIEPEX 2026 (40h).'
        : '7 corporate DIO bootcamps in 2026 (310 verifiable hours), XV CONNEPI 2026 (24h), and VIII SIEPEX 2026 (40h).';
    } else if (route.view === 'projetos') {
      pageTitle = isPt
        ? 'Projetos, sites e repositórios: Kelvin Oliveira'
        : 'Projects, sites, and repositories: Kelvin Oliveira';
      pageDescription = isPt
        ? 'Os 12 casos de estudo aprofundados, 15 páginas e projetos web públicos e explorador nominal dos 118 repositórios no GitHub.'
        : 'All 12 in-depth case studies, 15 public web pages and projects, and nominal explorer of 118 GitHub repositories.';
    } else if (route.view === 'caso' && (route.slug === 'opin-bot' || route.slug === 'selfevopi')) {
      pageTitle = `${route.slug === 'opin-bot' ? 'OPIN BOT' : 'SelfEvoPI'} (${isPt ? 'Projetos' : 'Projects'}): Kelvin Oliveira`;
      pageDescription = route.slug === 'opin-bot' ? t.opinBot.lead : t.mainProjects.selfEvoPi.description;
    } else if (route.view === 'caso' && activeCaseStudy) {
      pageTitle = `${activeCaseStudy.title} (${isPt ? 'Projetos' : 'Projects'}): Kelvin Oliveira`;
      pageDescription = activeCaseStudy.headline;
    }

    document.title = pageTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', pageDescription);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', pageDescription);
    setMeta('meta[property="og:locale"]', t.meta.ogLocale);
    setMeta('meta[property="og:locale:alternate"]', t.meta.ogLocaleAlt);
    setMeta('meta[name="twitter:title"]', pageTitle);
    setMeta('meta[name="twitter:description"]', pageDescription);

    try {
      const url = window.location.origin + routeToHash(route).split('#')[0];
      let canonical = document.getElementById('canonical-url') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.id = 'canonical-url';
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = url;
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) {
        ogUrl.setAttribute('content', url);
      } else {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'og:url');
        meta.setAttribute('content', url);
        document.head.appendChild(meta);
      }
    } catch {
      // ignore URL resolution restrictions
    }

    const ldScript = document.getElementById('person-jsonld');
    if (ldScript) {
      ldScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Kelvin Oliveira',
        jobTitle: t.meta.jobTitle,
        email: `mailto:${LINKS.email}`,
        telephone: '+55-91-98613-4599',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ananindeua',
          addressRegion: 'PA',
          addressCountry: 'BR',
        },
        knowsLanguage: ['pt-BR', 'en'],
        sameAs: [LINKS.github, LINKS.linkedin, LINKS.x],
        hasPart: [
          {
            '@type': 'SoftwareSourceCode',
            name: 'OPIN BOT',
            codeRepository: LINKS.opinBotRepo,
            description: t.opinBot.lead,
          },
          {
            '@type': 'SoftwareSourceCode',
            name: 'SelfEvoPI',
            description: t.mainProjects.selfEvoPi.description,
          },
          {
            '@type': 'WebSite',
            name: 'Kodaros',
            description: t.mainProjects.kodaros.description,
          },
          {
            '@type': 'WebSite',
            name: 'Cloud4All Brasil',
            description: t.mainProjects.cloud4All.description,
          },
          {
            '@type': 'WebSite',
            name: 'Evolith',
            url: LINKS.evolith,
            description: t.evolith.copy,
          },
        ],
      });
    }

    try {
      localStorage.setItem('ko-locale', locale);
    } catch {
      // ignore storage restrictions
    }
  }, [locale, t, route, activeCaseStudy]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('ko-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const filteredStudies =
    activeFilter === 'all'
      ? t.caseStudies.items
      : t.caseStudies.items.filter((item) => item.areas.includes(activeFilter));

  return (
    <div
      id="topo"
      className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-200 dither-canvas-grain"
    >
      <a
        href="#conteudo"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('conteudo');
          if (el) {
            el.setAttribute('tabindex', '-1');
            el.focus();
            el.scrollIntoView({ behavior: 'auto' });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--accent)] focus:text-[#F2F0EB] focus:text-sm"
      >
        {t.nav.skipToContent}
      </a>

      <FloatingHeader
        content={t.nav}
        locale={locale}
        theme={theme}
        route={route}
        navigate={navigate}
        onToggleLocale={() => setLocale((prev) => (prev === 'pt' ? 'en' : 'pt'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main id="conteudo" className="overflow-x-clip">
        {route.view === 'sobre' ? (
          <AboutView key="sobre" t={t} locale={locale} theme={theme} navigate={navigate} />
        ) : route.view === 'certificados' ? (
          <CertificatesView
            key="certificados"
            t={t}
            locale={locale}
            theme={theme}
            navigate={navigate}
          />
        ) : route.view === 'projetos' ? (
          <ProjectsView key="projetos" t={t} locale={locale} theme={theme} navigate={navigate} />
        ) : route.view === 'caso' && (route.slug === 'opin-bot' || route.slug === 'selfevopi') ? (
          <MainProjectCaseView key={`main-${route.slug}`} slug={route.slug} t={t} locale={locale} theme={theme} navigate={navigate} />
        ) : route.view === 'caso' && activeCaseStudy ? (
          <CaseStudyPageView
            key={`caso-${route.slug}`}
            study={activeCaseStudy}
            t={t}
            locale={locale}
            theme={theme}
            navigate={navigate}
          />
        ) : (
          <>
        <HeroScreen
          name={t.hero.name}
          role={t.hero.role}
          summary={t.hero.summary}
          primaryCta={t.hero.primaryCta}
          secondaryCta={t.hero.secondaryCta}
          globeAlt={t.hero.globeAlt}
          globeCaption={t.hero.globeCaption}
          locale={locale}
          theme={theme}
        />

        {/* BAYER DITHER DISSOLVE: Hero -> Proof Strip */}
        <DitherDivider from="bg" to="alt" accent="red" theme={theme} />

        {/* FULL-WIDTH PROOF STRIP : Graphite (#16171B) / Soft Parchment (#E7E4DC) */}
        <section id="prova" className="scroll-mt-16 bg-[var(--bg-alt)]">
          <RevealContent className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
            <RevealStagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8">
              {t.proof.map((metric, idx) => (
                <div
                  key={metric.label}
                  className="space-y-1 pt-4 border-t border-[var(--border-strong)]"
                >
                  <p
                    className={`font-display text-3xl sm:text-[36px] font-semibold tracking-tight tabular-nums leading-none ${
                      idx === 0 || idx === 4
                        ? 'text-[var(--accent-amber)]'
                        : idx === 2
                          ? 'text-[var(--accent-bright)]'
                          : 'text-[var(--ink)]'
                    }`}
                  >
                    <CountUpMetric value={metric.value} />
                  </p>
                  <p className="text-sm font-medium text-[var(--ink)] pt-1">{metric.label}</p>
                  <p className="text-xs text-[var(--ink-secondary)] leading-snug">
                    {metric.context}
                  </p>
                </div>
              ))}
            </RevealStagger>
          </RevealContent>
        </section>

        {/* BAYER DITHER DISSOLVE: Proof -> OPIN BOT Spotlight */}
        <DitherDivider from="alt" to="bg" accent="ember" theme={theme} />

        {/* OPIN BOT EXPANDED CENTERPIECE : Red-over-Black Ordered Dither Backdrop */}
        <section
          id="opin-bot"
          className="scroll-mt-20 relative overflow-hidden bg-[var(--bg)] py-16 sm:py-24 lg:py-28"
        >
          <div className="absolute inset-0 pointer-events-none opacity-55 sm:opacity-85">
            <DitherField theme={theme} variant="opin" parallax />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none reading-veil-column"
          />

          <RevealContent className="relative max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-3xl">
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[var(--ink)] leading-[1.02]">
                  {t.opinBot.title}
                </h2>
                <p className="mt-4 sm:mt-5 text-base sm:text-[18px] leading-relaxed text-[var(--ink-secondary)]">
                  {t.opinBot.lead}
                </p>
              </div>
              <a
                href={t.opinBot.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors whitespace-nowrap self-start lg:self-auto"
              >
                {t.opinBot.codeCta}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Highlighted metric strip with 138 fast / 142 full tests in spotlight */}
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 lg:p-12 space-y-10 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
              <RevealStagger className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-[var(--border-strong)]">
                {t.opinBot.metrics.map((m, idx) => (
                  <div key={m.label} className="space-y-1">
                    <p
                      className={`font-mono text-3xl sm:text-4xl font-medium tabular-nums ${
                        idx === 0
                          ? 'text-[var(--accent-amber)]'
                          : idx === 1
                            ? 'text-[var(--accent-bright)]'
                            : 'text-[var(--ink)]'
                      }`}
                    >
                      <CountUpMetric value={m.value} />
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">{m.label}</p>
                  </div>
                ))}
              </RevealStagger>

              <OpinBotDiagram data={t.opinBot} />

              <RevealStagger className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[var(--border)]">
                {t.opinBot.columns.map((col) => (
                  <div key={col.title} className="space-y-2">
                    <h3 className="text-base font-semibold text-[var(--ink)]">{col.title}</h3>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {col.body}
                    </p>
                  </div>
                ))}
              </RevealStagger>
            </div>
          </RevealContent>
        </section>

        {/* BAYER DITHER DISSOLVE: OPIN BOT -> Other Core Projects */}
        <DitherDivider from="bg" to="alt" accent="red" theme={theme} />

        {/* OTHER MAIN PROJECTS : Graphite (#16171B) / Parchment (#E7E4DC) */}
        <section id="projetos" className="scroll-mt-20 overflow-hidden bg-[var(--bg-alt)] py-16 sm:py-24">
          <RevealContent className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
                {t.mainProjects.title}
              </h2>
              <p className="mt-3 text-base text-[var(--ink-secondary)] leading-relaxed">
                {t.mainProjects.subtitle}
              </p>
            </div>

            <div className="space-y-8">
              {/* 2. SelfEvoPI */}
              <article className="dither-card rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 lg:p-10">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-5">
                    <div>
                      <p className="font-mono text-xs text-[var(--ink-secondary)] mb-1.5">
                        {t.mainProjects.selfEvoPi.meta}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink)]">
                        {t.mainProjects.selfEvoPi.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                        {t.mainProjects.selfEvoPi.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[var(--border)]">
                      {t.mainProjects.selfEvoPi.metrics.map((m, idx) => (
                        <div key={m.label}>
                          <p
                            className={`font-mono text-xl font-medium tabular-nums ${
                              idx === 2 ? 'text-[var(--accent-amber)]' : 'text-[var(--ink)]'
                            }`}
                          >
                            <CountUpMetric value={m.value} />
                          </p>
                          <p className="text-xs text-[var(--ink-muted)] mt-0.5">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-[var(--border)]">
                    <SelfEvoCycle
                      stages={t.mainProjects.selfEvoPi.stages}
                      hint={t.mainProjects.selfEvoPi.cycleHint}
                      guardrailLabel={t.mainProjects.selfEvoPi.guardrailLabel}
                      ariaLabel={
                        locale === 'pt'
                          ? 'Diagrama do ciclo SelfEvoPI'
                          : 'SelfEvoPI cycle diagram'
                      }
                    />
                  </div>
                </div>
              </article>

              {/* 3. Kodaros & 4. Cloud4All Brasil (Bayer-dithered editorial imagery) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                <article className="dither-card flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] overflow-hidden">
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
                    <DitheredImage
                      src={IMAGES.kodarosSystems}
                      alt={t.mainProjects.kodaros.imageAlt}
                      theme={theme}
                      mode="ember"
                      fallbackTitle={t.mainProjects.kodaros.title}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="relative z-10 flex-1 flex flex-col justify-between p-6 sm:p-8 space-y-6">
                    <div>
                      <p className="font-mono text-xs text-[var(--ink-secondary)] mb-1.5">
                        {t.mainProjects.kodaros.meta}
                      </p>
                      <h3 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
                        {t.mainProjects.kodaros.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                        {t.mainProjects.kodaros.description}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-6 pt-5 border-t border-[var(--border)]">
                      {t.mainProjects.kodaros.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="font-mono text-2xl font-medium text-[var(--accent-orange)] tabular-nums">
                            <CountUpMetric value={m.value} />
                          </p>
                          <p className="text-xs text-[var(--ink-muted)] mt-0.5">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="dither-card flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] overflow-hidden">
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
                    <DitheredImage
                      src={IMAGES.cloudAtlas}
                      alt={t.mainProjects.cloud4All.imageAlt}
                      theme={theme}
                      mode="crimson"
                      fallbackTitle={t.mainProjects.cloud4All.title}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="relative z-10 flex-1 flex flex-col justify-between p-6 sm:p-8 space-y-6">
                    <div>
                      <p className="font-mono text-xs text-[var(--ink-secondary)] mb-1.5">
                        {t.mainProjects.cloud4All.meta}
                      </p>
                      <h3 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
                        {t.mainProjects.cloud4All.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                        {t.mainProjects.cloud4All.description}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-6 pt-5 border-t border-[var(--border)]">
                      {t.mainProjects.cloud4All.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="font-mono text-2xl font-medium text-[var(--accent-bright)] tabular-nums">
                            <CountUpMetric value={m.value} />
                          </p>
                          <p className="text-xs text-[var(--ink-muted)] mt-0.5">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </div>

              {/* 5. Garimpo */}
              <article className="dither-card rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 lg:p-10">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="font-mono text-xs text-[var(--ink-secondary)]">
                      {t.mainProjects.garimpo.meta}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink)]">
                      {t.mainProjects.garimpo.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] max-w-xl">
                      {t.mainProjects.garimpo.description}
                    </p>
                    <div className="flex flex-wrap gap-8 pt-4 border-t border-[var(--border)]">
                      {t.mainProjects.garimpo.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="font-mono text-xl font-medium text-[var(--ink)] tabular-nums">
                            <CountUpMetric value={m.value} />
                          </p>
                          <p className="text-xs text-[var(--ink-muted)] mt-0.5">{m.label}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs font-mono text-[var(--accent-amber)]">
                      {t.mainProjects.garimpo.archiveNote}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <GarimpoArchiveVisual
                      ariaLabel={
                        locale === 'pt'
                          ? 'Representação do catálogo estruturado Garimpo com 131 itens'
                          : 'Garimpo structured catalog representation with 131 items'
                      }
                    />
                  </div>
                </div>
              </article>

              {/* Discreet Evolith launch card : exact copy, no tech details, no stack, no decorative tags */}
              <article className="dither-card rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="relative z-10 text-sm sm:text-base leading-relaxed text-[var(--ink)] max-w-2xl">
                  {t.evolith.copy}
                </p>
                <a
                  href={t.evolith.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-amber)] hover:text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.evolith.cta}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </article>
            </div>
          </RevealContent>
        </section>

        {/* BAYER DITHER DISSOLVE: Core Projects -> Case Studies */}
        <DitherDivider from="alt" to="bg" accent="magenta" theme={theme} />

        {/* FILTERABLE CASE STUDIES : Warm Black (#0B0B0D) / Bone Paper (#F2F0EB) */}
        <section id="estudos" className="scroll-mt-20 overflow-hidden bg-[var(--bg)] py-16 sm:py-24">
          <RevealContent className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
                  {t.caseStudies.title}
                </h2>
                <p className="mt-3 text-base text-[var(--ink-secondary)] leading-relaxed">
                  {t.caseStudies.subtitle}
                </p>
              </div>
              <div className="flex flex-col sm:items-end gap-2 shrink-0">
                <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {t.caseStudies.countLabel(filteredStudies.length)}
                </p>
                <a
                  href={routeToHash({ view: 'projetos' })}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ view: 'projetos' });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-amber)] hover:text-[var(--accent-text)] transition-colors whitespace-nowrap"
                >
                  {locale === 'pt' ? 'Abrir catálogo completo' : 'Open full catalog'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Interactive filter bar */}
            <div
              role="tablist"
              aria-label={t.caseStudies.kicker}
              className="flex flex-wrap items-center gap-2 pb-8"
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

            <div className="min-h-[300px]">
              <div
                key={activeFilter}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {filteredStudies.map((study, idx) => {
                  const slug = CASE_STUDY_SLUGS[study.id] ?? study.id;
                  return (
                    <a
                      key={study.id}
                      href={routeToHash({ view: 'caso', slug })}
                      style={{ animationDelay: `${Math.min(idx * 35, 240)}ms` }}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate({ view: 'caso', slug });
                      }}
                      className="dither-card dither-item-in group text-left flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--accent)] transition-colors duration-200"
                    >
                      <div className="relative z-10 space-y-4">
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="font-mono text-[11px] text-[var(--ink-secondary)]">
                            {study.areas.map((a) => t.caseStudies.areaLabels[a]).join(' · ')}
                          </p>
                          <ArrowUpRight className="w-4 h-4 text-[var(--metallic)] group-hover:text-[var(--accent-amber)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                        </div>

                        <div className="py-2">
                          <CaseStudyMiniDiagram type={study.diagramType} />
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-[var(--ink)] tracking-tight">
                            {study.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {study.headline}
                          </p>
                        </div>
                      </div>

                      <div className="relative z-10 mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] text-[var(--ink-muted)] truncate">
                          {study.stack}
                        </span>
                        <span className="text-xs font-medium text-[var(--accent-text)] whitespace-nowrap shrink-0">
                          {locale === 'pt' ? 'Abrir página' : 'Open page'}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Concise 118-repository & 15-site summary linking to /projetos/ */}
            <div className="mt-14 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <p className="font-mono text-xs text-[var(--accent-amber)] tabular-nums">
                  {locale === 'pt'
                    ? '118 repositórios públicos únicos · 15 páginas e projetos web'
                    : '118 unique public repositories · 15 public web pages and projects'}
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold text-[var(--ink)]">
                  {locale === 'pt'
                    ? 'Catálogo completo em /projetos/'
                    : 'Full catalog at /projetos/'}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {locale === 'pt'
                    ? 'Dados (28) · Web (26) · Infraestrutura (24) · Cibersegurança (21) · TI e suporte (12) · Backend (11). A soma dá 122 porque alguns repositórios pertencem a mais de uma área.'
                    : 'Data (28) · Web (26) · Infrastructure (24) · Cybersecurity (21) · IT & support (12) · Backend (11). Counts sum to 122 because some repositories span more than one area.'}
                </p>
              </div>
              <a
                href={routeToHash({ view: 'projetos' })}
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'projetos' });
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors whitespace-nowrap self-start lg:self-auto shrink-0"
              >
                {locale === 'pt'
                  ? 'Explorar 118 repos e 15 sites'
                  : 'Explore 118 repos & 15 sites'}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </RevealContent>
        </section>

        {/* BAYER DITHER DISSOLVE: Case Studies -> Methodology */}
        <DitherDivider from="bg" to="alt" accent="bone" theme={theme} />

        {/* HOW I WORK : Graphite (#16171B) / Parchment (#E7E4DC) */}
        <section className="overflow-hidden bg-[var(--bg-alt)] py-16 sm:py-24">
          <RevealContent className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
                {t.methodology.title}
              </h2>
              <p className="mt-3 text-base text-[var(--ink-secondary)] leading-relaxed">
                {t.methodology.subtitle}
              </p>
            </div>

            <RevealStagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
            </RevealStagger>
          </RevealContent>
        </section>

        {/* BAYER DITHER DISSOLVE: Methodology -> Presentations */}
        <DitherDivider from="alt" to="bg" accent="red" theme={theme} />

        {/* PRESENTATIONS & WORKSHOP : Warm Black (#0B0B0D) / Bone Paper (#F2F0EB) */}
        <section id="percurso" className="scroll-mt-20 overflow-hidden bg-[var(--bg)] py-16 sm:py-24">
          <RevealContent className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
                    {t.presentations.title}
                  </h2>
                  <p className="mt-3 text-base text-[var(--ink-secondary)] leading-relaxed">
                    {t.presentations.subtitle}
                  </p>
                </div>

                <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border-strong)]">
                  {t.presentations.items.map((item) => (
                    <article key={item.id} className="py-6 space-y-2">
                      <p className="font-mono text-xs text-[var(--accent-orange)] tabular-nums">
                        {item.event} · {item.kind}
                      </p>
                      <h3 className="text-xl font-semibold text-[var(--ink)]">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.description}
                      </p>
                      <p className="text-xs font-mono text-[var(--ink-muted)]">{item.location}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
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
          </RevealContent>
        </section>

        {/* BAYER DITHER DISSOLVE: Presentations -> Certificates */}
        <DitherDivider from="bg" to="alt" accent="ember" theme={theme} />

        {/* CERTIFICATES & EDUCATION SUMMARY : Graphite (#16171B) / Parchment (#E7E4DC) */}
        <section id="certificados" className="scroll-mt-20 overflow-hidden bg-[var(--bg-alt)] py-16 sm:py-24">
          <RevealContent className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
                  {t.credentials.title}
                </h2>
                <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
                  {locale === 'pt'
                    ? 'Resumo das 310h em 7 bootcamps corporativos DIO, além de XV CONNEPI 2026 (24h) e VIII SIEPEX 2026 (40h). Todos os códigos de verificação e contextos estão na página de certificados.'
                    : 'Summary of 310h across 7 corporate DIO bootcamps, plus XV CONNEPI 2026 (24h) and VIII SIEPEX 2026 (40h). Verification IDs and full project context live on the certificates page.'}
                </p>
              </div>
              <a
                href={routeToHash({ view: 'certificados' })}
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'certificados' });
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors whitespace-nowrap self-start lg:self-auto shrink-0"
              >
                {locale === 'pt' ? 'Ver certificados completos' : 'View full certificates'}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <RevealStagger className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--border-strong)]">
              <div className="space-y-1">
                <p className="font-mono text-3xl sm:text-4xl font-medium text-[var(--accent-amber)] tabular-nums">
                  <CountUpMetric value="310h" />
                </p>
                <p className="text-sm font-semibold text-[var(--ink)]">
                  {locale === 'pt' ? '7 bootcamps corporativos DIO' : '7 corporate DIO bootcamps'}
                </p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  AWS · Santander · CI&T · Itaú · Riachuelo · Bradesco (2026)
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-3xl sm:text-4xl font-medium text-[var(--accent-bright)] tabular-nums">
                  <CountUpMetric value="24h" />
                </p>
                <p className="text-sm font-semibold text-[var(--ink)]">XV CONNEPI 2026</p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {locale === 'pt'
                    ? 'Resumo expandido aprovado e apresentado · Fortaleza'
                    : 'Expanded abstract approved and presented · Fortaleza'}
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-3xl sm:text-4xl font-medium text-[var(--ink)] tabular-nums">
                  <CountUpMetric value="40h" />
                </p>
                <p className="text-sm font-semibold text-[var(--ink)]">VIII SIEPEX 2026</p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {locale === 'pt' ? 'Oficina prática ministrada' : 'Hands-on workshop delivered'}
                </p>
              </div>
            </RevealStagger>

            {/* Education summary + link to /sobre/ */}
            <div className="pt-10 border-t border-[var(--border-strong)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-3">
                <h3 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
                  {t.credentials.educationTitle}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t.credentials.educationSubtitle}
                </p>
                <a
                  href={routeToHash({ view: 'sobre' })}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ view: 'sobre' });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)] hover:underline pt-1"
                >
                  {locale === 'pt' ? 'Ler página Sobre completa' : 'Read full About page'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <RevealStagger className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {t.credentials.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="pt-4 border-t border-[var(--border-strong)] space-y-1.5"
                  >
                    <p className="text-xs font-mono text-[var(--accent-orange)]">
                      {edu.institution}
                    </p>
                    <h4 className="text-base font-semibold text-[var(--ink)]">{edu.degree}</h4>
                    <p className="text-sm text-[var(--ink-secondary)] leading-snug">
                      {edu.detail}
                    </p>
                  </div>
                ))}
              </RevealStagger>
            </div>
          </RevealContent>
        </section>

        {/* BAYER DITHER DISSOLVE: Certificates -> Contact */}
        <DitherDivider from="alt" to="bg" accent="red" theme={theme} />

        <ContactSection contact={t.contact} id="contato" />
          </>
        )}
      </main>

      <footer className="bg-[var(--bg)] border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 text-xs text-[var(--ink-muted)]">
          <p>{t.footer.line}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'home' });
              }}
              className="hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap"
            >
              {locale === 'pt' ? 'Início' : 'Home'}
            </a>
            <a
              href={routeToHash({ view: 'projetos' })}
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'projetos' });
              }}
              className="hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap"
            >
              {t.nav.projects}
            </a>
            <a
              href={routeToHash({ view: 'certificados' })}
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'certificados' });
              }}
              className="hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap"
            >
              {t.nav.certificates}
            </a>
            <a
              href={routeToHash({ view: 'sobre' })}
              onClick={(e) => {
                e.preventDefault();
                navigate({ view: 'sobre' });
              }}
              className="hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap"
            >
              {locale === 'pt' ? 'Sobre' : 'About'}
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap"
            >
              {t.footer.backToTop}
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
