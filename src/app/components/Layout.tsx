import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router";

export function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <Link to="/" className="site-name">Dimitry Boreyko</Link>
        <nav aria-label="Primary navigation">
          <Link to="/#work" aria-current={pathname.startsWith("/project/") ? "true" : undefined}>
            Work
          </Link>
          <NavLink to="/resume">Résumé</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer">Tuscaloosa, Alabama</footer>
      <ScrollRestoration />
    </div>
  );
}
