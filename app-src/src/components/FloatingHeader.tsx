import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Locale, PortfolioContent, Theme } from '../data/content';
import { routeToHash, type AppRoute } from '../hooks/useHashRoute';

interface FloatingHeaderProps {
  content: PortfolioContent['nav'];
  locale: Locale;
  theme: Theme;
  route: AppRoute;
  navigate: (route: AppRoute) => void;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
}

export function FloatingHeader({
  content,
  locale,
  theme,
  route,
  navigate,
  onToggleLocale,
  onToggleTheme,
}: FloatingHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = route.view === 'home';
  const [scrolledPastTop, setScrolledPastTop] = useState(false);

  const isVisible = !isHome || scrolledPastTop;

  useEffect(() => {
    if (!isHome) {
      setScrolledPastTop(true);
      return;
    }

    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const hero = document.getElementById('inicio');
      const heroHeight = hero?.offsetHeight || window.innerHeight || 720;
      const threshold = Math.max(72, Math.min(Math.round(heroHeight * 0.25), 220));
      setScrolledPastTop(window.scrollY > threshold);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluate);
      }
    };

    evaluate();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isVisible && menuOpen) {
      setMenuOpen(false);
    }
  }, [isVisible, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isPt = locale === 'pt';

  const links: { label: string; target: AppRoute; active: boolean }[] = [
    {
      label: isPt ? 'Início' : 'Home',
      target: { view: 'home' },
      active: route.view === 'home' && !route.anchor,
    },
    {
      label: content.opinBot,
      target: { view: 'home', anchor: 'opin-bot' },
      active: route.view === 'home' && route.anchor === 'opin-bot',
    },
    {
      label: content.projects,
      target: { view: 'projetos' },
      active: route.view === 'projetos' || route.view === 'caso',
    },
    {
      label: content.certificates,
      target: { view: 'certificados' },
      active: route.view === 'certificados',
    },
    {
      label: isPt ? 'Sobre' : 'About',
      target: { view: 'sobre' },
      active: route.view === 'sobre',
    },
  ];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, target: AppRoute) => {
    e.preventDefault();
    setMenuOpen(false);
    navigate(target);
  };

  const interactiveClass = isVisible ? 'pointer-events-auto' : 'pointer-events-none';

  return (
    <header
      aria-hidden={!isVisible || undefined}
      inert={!isVisible}
      className={`floating-header-bar fixed top-3 sm:top-4 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none ${
        isVisible ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-3 invisible'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
        {/* Primary floating pill navigation */}
        <div
          className={`${interactiveClass} flex-1 lg:flex-none lg:mx-auto flex items-center justify-between gap-3 sm:gap-5 lg:gap-8 h-12 px-4 sm:px-5 rounded-full border border-[var(--border)] backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.12)] min-w-0`}
          style={{ backgroundColor: 'var(--nav-bg)' }}
        >
          <a
            href="#/"
            onClick={(e) => handleLink(e, { view: 'home' })}
            aria-current={route.view === 'home' && !route.anchor ? 'page' : undefined}
            className="font-display text-sm sm:text-[15px] font-semibold tracking-tight text-[var(--ink)] hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap shrink-0"
          >
            Kelvin Oliveira
          </a>

          <nav
            aria-label={isPt ? 'Navegação principal' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[var(--ink-secondary)]"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={routeToHash(link.target)}
                onClick={(e) => handleLink(e, link.target)}
                aria-current={link.active ? 'page' : undefined}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  link.active
                    ? 'text-[var(--accent-amber)] underline underline-offset-8 decoration-2 decoration-[var(--accent-bright)]'
                    : 'hover:text-[var(--ink)]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contato"
              onClick={(e) => handleLink(e, { view: 'home', anchor: 'contato' })}
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors whitespace-nowrap shrink-0"
            >
              {content.contact}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? content.menuClose : content.menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Compact language & theme utilities on the same single row */}
        <div
          className={`${interactiveClass} flex items-center gap-1 h-12 px-1.5 rounded-full border border-[var(--border)] backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.12)] shrink-0`}
          style={{ backgroundColor: 'var(--nav-bg)' }}
        >
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={content.switchLanguage}
            className="inline-flex items-center justify-center px-2.5 h-9 rounded-full font-mono text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap shrink-0"
          >
            {locale === 'pt' ? 'EN' : 'PT'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? content.switchToLight : content.switchToDark}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className={`${interactiveClass} lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-[var(--border)] p-4 backdrop-blur-xl shadow-2xl dither-dissolve-in`}
          style={{ backgroundColor: 'var(--nav-bg)' }}
        >
          <nav
            aria-label={isPt ? 'Navegação móvel' : 'Mobile navigation'}
            className="flex flex-col gap-1"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={routeToHash(link.target)}
                onClick={(e) => handleLink(e, link.target)}
                aria-current={link.active ? 'page' : undefined}
                className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  link.active
                    ? 'text-[var(--accent-amber)] bg-[var(--surface-subtle)]'
                    : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={(e) => handleLink(e, { view: 'home', anchor: 'contato' })}
              className="mt-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-center bg-[var(--accent)] text-[#F2F0EB]"
            >
              {content.contact}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
