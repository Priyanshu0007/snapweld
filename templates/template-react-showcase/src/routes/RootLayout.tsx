import React, { useState, useEffect } from 'react';
import { Outlet, Link, useRouterStatus, useLocation } from '../lib/router';
import {
  IconLogo,
  IconHome,
  IconChart,
  IconShowcase,
  IconFile,
  IconMoon,
  IconSun,
  IconZap,
} from '../components/Icons';

export const RootLayout: React.FC = () => {
  const { isLoading, mode } = useRouterStatus();
  const { pathname } = useLocation();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if loaded from file: protocol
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
      {/* Background Ambient Glows */}
      <div className="ambient-glow" />
      <div className="ambient-glow-secondary" />

      {/* Dynamic Route Progress Bar */}
      {isLoading && <div className="route-progress" />}

      {/* Header / Navbar */}
      <header className="navbar">
        <div className="container navbar-inner">
          {/* Brand */}
          <Link to="/" className="brand-logo">
            <div className="brand-icon">
              <IconLogo size={22} />
            </div>
            <div>
              <span style={{ fontWeight: 800, letterSpacing: '-0.02em' }}>SnapWeld</span>
              <span style={{ fontSize: '0.72rem', opacity: 0.6, display: 'block', fontWeight: 400 }}>
                Single-File React Framework
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="nav-links">
            <Link to="/" exact className="nav-link" activeClassName="active">
              <IconHome size={16} />
              <span>Home</span>
            </Link>
            <Link to="/dashboard" className="nav-link" activeClassName="active">
              <IconChart size={16} />
              <span>Dashboard</span>
            </Link>
            <Link to="/showcase" className="nav-link" activeClassName="active">
              <IconShowcase size={16} />
              <span>Showcase</span>
            </Link>
            <Link to="/inspector" className="nav-link" activeClassName="active">
              <IconFile size={16} />
              <span>Standalone HTML</span>
            </Link>
          </nav>

          {/* Actions & Status */}
          <div className="nav-actions">
            {isStandalone || mode === 'hash' ? (
              <span className="badge badge-single" title="Running in self-contained standalone mode">
                <span className="badge-pulse" />
                <span>Single HTML</span>
              </span>
            ) : (
              <span className="badge badge-router" title="Vite dev/preview server mode">
                <IconZap size={12} />
                <span>Vite Dev</span>
              </span>
            )}

            <button
              onClick={toggleTheme}
              className="btn-icon"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>SnapWeld</strong> — Next-Gen React Architecture with 1-File HTML Bundler
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem' }}>
              Route: <code className="code-inline">{pathname}</code>
            </span>
            <span style={{ opacity: 0.4 }}>|</span>
            <span style={{ fontSize: '0.82rem' }}>
              Mode: <code className="code-inline">{mode.toUpperCase()}</code>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
