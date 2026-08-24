import React, { useState, useEffect } from 'react';
import { Outlet, Link, useRouterStatus } from '../lib/router';
import { IconLogo, IconHome, IconMoon, IconSun } from '../components/Icons';

export const RootLayout: React.FC = () => {
  const { mode } = useRouterStatus();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
      setIsStandalone(true);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  return (
    <div className="app-wrapper">
      <div className="ambient-glow" />

      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo">
            <div className="brand-icon">
              <IconLogo size={20} />
            </div>
            <div>
              <span style={{ fontWeight: 800 }}>SnapWeld</span>
            </div>
          </Link>

          <nav className="nav-links">
            <Link to="/" exact className="nav-link" activeClassName="active">
              <IconHome size={16} />
              <span>Home</span>
            </Link>
            <Link to="/about" className="nav-link" activeClassName="active">
              <span>About</span>
            </Link>
          </nav>

          <div className="nav-actions">
            {isStandalone || mode === 'hash' ? (
              <span className="badge badge-single">
                <span className="badge-pulse" />
                <span>Single HTML</span>
              </span>
            ) : (
              <span className="badge badge-router">
                <span>Vite Dev</span>
              </span>
            )}

            <button onClick={toggleTheme} className="btn-icon" aria-label="Toggle theme">
              {theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container" style={{ textAlign: 'center', fontSize: '0.85rem' }}>
          Built with <strong>SnapWeld</strong> — Single-File Standalone React Framework
        </div>
      </footer>
    </div>
  );
};
