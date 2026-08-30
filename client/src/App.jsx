import { Menu, X } from 'lucide-react';
import { useState } from 'react';

import Home from './pages/Home';
import Politician from './pages/Politician';
import Constituency from './pages/Constituency';

function RouterView() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';

  if (path.startsWith('/politician/')) {
    return (
      <Politician
        slug={path.split('/')[2]}
      />
    );
  }

  if (path.startsWith("/constituency/")) {
  return (
    <Constituency
      slug={path.split("/")[2]}
    />
  );
}

  return <Home />;
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a
          className="brand"
          href="/"
          aria-label="HamaraNeta home"
        >
          <span>Hamara</span>
          <strong>Neta</strong>
        </a>

        <nav
          className={
            mobileOpen
              ? 'nav mobile-show'
              : 'nav'
          }
        >
          <a
            href="/#explore"
            onClick={() => setMobileOpen(false)}
          >
            Explore
          </a>

          <a
            href="/#how"
            onClick={() => setMobileOpen(false)}
          >
            How it works
          </a>

          <a
            href="/#sources"
            onClick={() => setMobileOpen(false)}
          >
            Sources
          </a>
        </nav>

        <div className="top-actions">
          <a href="/#about">About</a>

          <button
            className="menu-btn"
            onClick={() =>
              setMobileOpen((v) => !v)
            }
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>
        </div>
      </header>

      <RouterView />

      <footer className="footer wrap-wide">
        <div className="wrap footer-row">
          <div className="brand footer-brand">
            <span>Hamara</span>
            <strong>Neta</strong>
          </div>

          <span>
            Evidence before opinion.
          </span>
        </div>
      </footer>
    </div>
  );
}