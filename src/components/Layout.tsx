// Visual shell; routes, native fragment links and landmarks remain stable.
import { useRef } from 'react';
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router';
import type { MouseEvent } from 'react';
import { site } from '../data/site';
import ThemeToggle from './ThemeToggle';
import { DeckMark } from './NameCards';
const nav = [
  { to: '/projects', label: 'Projects' },
  { to: '/#about', label: 'About' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#skills', label: 'Skills' },
  { to: '/#contact', label: 'Contact' },
];
export default function Layout() {
  const menu = useRef<HTMLDetailsElement>(null);
  const { pathname } = useLocation();
  // Router links (no full reloads). A section link on the page you're already on
  // glides to the section instead of teleporting; other pages navigate instantly
  // (a view transition here froze 100 ms+ while the big pages render) and ScrollRestoration lands on the #hash.
  const onNav = (to: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (menu.current) menu.current.open = false;
    const [path, hash] = to.split('#');
    if (!hash || path !== pathname || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const target = document.getElementById(hash);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.pushState(history.state, '', `#${hash}`);
  };
  const links = (
    <>
      {nav.map((n) => (
        <Link key={n.to} to={n.to} onClick={onNav(n.to)}>
          {n.label}
        </Link>
      ))}
      <a className="nav-resume" href={site.links.resume}>
        Résumé<span className="sr-only"> (PDF)</span>
      </a>
    </>
  );
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="page-width">
          <Link
            className="brand"
            to="/"
            aria-label={`${site.name}, home`}
          >
            <DeckMark />
          </Link>
          <nav className="desktop-nav" aria-label="Main">
            {links}
          </nav>
          <div className="header-controls">
            <ThemeToggle />
            <details className="mobile-nav" ref={menu}>
              <summary>
                Menu
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3 6h14M3 10h14M3 14h14" />
                </svg>
              </summary>
              <nav aria-label="Mobile">{links}</nav>
            </details>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <noscript>
        <style>{'.theme-toggle,.suits{display:none}'}</style>
      </noscript>
      <ScrollRestoration />
    </>
  );
}
