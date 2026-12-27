import { useCallback, useEffect, useRef, useState } from 'react';

export type AppRoute =
  | { view: 'home'; anchor?: string }
  | { view: 'sobre' }
  | { view: 'certificados' }
  | { view: 'projetos' }
  | { view: 'caso'; slug: string };

const BASE = '/portfolio';

export function parsePath(raw: string): AppRoute {
  let path = raw.replace(/^#/, '');
  if (path.startsWith(BASE)) path = path.slice(BASE.length) || '/';
  if (path === '/sobre' || path === '/sobre/') return { view: 'sobre' };
  if (path === '/certificados' || path === '/certificados/') return { view: 'certificados' };
  if (path === '/projetos' || path === '/projetos/') return { view: 'projetos' };
  const m = path.match(/^\/(?:projetos|caso)\/([^/?#]+)\/?$/);
  if (m && m[1]) return { view: 'caso', slug: decodeURIComponent(m[1]) };
  if (path === '' || path === '/') return { view: 'home' };
  if (!path.startsWith('/')) return { view: 'home', anchor: path };
  return { view: 'home' };
}

export function parseHash(rawHash: string): AppRoute { return parsePath(rawHash); }

export function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'sobre': return `${BASE}/sobre/`;
    case 'certificados': return `${BASE}/certificados/`;
    case 'projetos': return `${BASE}/projetos/`;
    case 'caso': return `${BASE}/projetos/${encodeURIComponent(route.slug)}/`;
    default: return route.anchor ? `${BASE}/#${route.anchor}` : `${BASE}/`;
  }
}

function currentRoute(): AppRoute {
  if (typeof window === 'undefined') return { view: 'home' };
  const hash = window.location.hash;
  if (hash.startsWith('#/')) return parsePath(hash);
  const route = parsePath(window.location.pathname);
  if (route.view === 'home' && hash.length > 1) return { view: 'home', anchor: hash.slice(1) };
  return route;
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(currentRoute);
  const scrollMapRef = useRef<Map<string, number>>(new Map());
  const activeKeyRef = useRef<string>(routeToHash(route));
  const isPopRef = useRef(false);

  useEffect(() => {
    const onScroll = () => scrollMapRef.current.set(activeKeyRef.current, window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPop = () => { isPopRef.current = true; setRoute(currentRoute()); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    const target = routeToHash(next);
    scrollMapRef.current.set(activeKeyRef.current, window.scrollY);
    isPopRef.current = false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';
    if (next.view === 'home' && next.anchor && window.location.pathname.replace(/\/$/, '') === BASE) {
      window.history.pushState(null, '', target);
      setRoute(next);
      if (next.anchor === 'topo') window.scrollTo({ top: 0, behavior });
      else document.getElementById(next.anchor)?.scrollIntoView({ behavior });
      return;
    }
    if (window.location.pathname + window.location.hash !== target) {
      window.history.pushState(null, '', target);
    }
    setRoute(next);
  }, []);

  useEffect(() => {
    const key = routeToHash(route);
    activeKeyRef.current = key;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';
    if (route.view === 'home' && route.anchor) {
      isPopRef.current = false;
      if (route.anchor === 'topo') { window.scrollTo({ top: 0, behavior }); return; }
      const id = route.anchor;
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior }));
      return;
    }
    if (isPopRef.current) {
      isPopRef.current = false;
      const y = scrollMapRef.current.get(key) ?? 0;
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  return { route, navigate };
}
