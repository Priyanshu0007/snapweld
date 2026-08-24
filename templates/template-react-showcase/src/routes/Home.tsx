import React, { useState } from 'react';
import { Link, useNavigate } from '../lib/router';
import {
  IconSparkles,
  IconZap,
  IconLayers,
  IconCopy,
  IconCheck,
  IconArrowRight,
  IconTerminal,
  IconFile,
  IconChart,
} from '../components/Icons';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const copyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-tag">
            <IconSparkles size={16} />
            <span>SnapWeld Framework</span>
          </div>

          <h1 className="hero-title">
            React Apps Welded into a <br />
            <span className="gradient-text">Single Standalone HTML File</span>
          </h1>

          <p className="hero-subtitle">
            A full-stack style React architecture with custom client-side routing, nested layouts,
            async data loaders, and a single command to weld everything into a <strong>100% portable .html file</strong> that opens anywhere.
          </p>

          <div className="hero-cta">
            <button onClick={() => navigate('/inspector')} className="btn btn-primary">
              <IconFile size={18} />
              <span>Inspect Single HTML Build</span>
            </button>
            <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">
              <IconChart size={18} />
              <span>Live Dashboard & Loaders</span>
              <IconArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Terminal Quick Start */}
      <div className="container" style={{ maxWidth: '820px', marginBottom: '60px' }}>
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            <IconTerminal size={16} />
            <span>One Command to Weld into Single Standalone HTML</span>
          </div>
          <div className="code-block">
            <code>npm run build:single</code>
            <button
              onClick={() => copyCommand('npm run build:single')}
              className="btn-icon"
              style={{ width: '32px', height: '32px' }}
              title="Copy Command"
            >
              {copiedCmd === 'npm run build:single' ? <IconCheck size={14} /> : <IconCopy size={14} />}
            </button>
          </div>
          <div style={{ marginTop: '10px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            ✨ Output: <code className="code-inline">dist/index.html</code> (All JS, CSS, and media inlined — zero server needed!)
          </div>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Why SnapWeld?</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
            Engineered for modern React development with ultimate portability.
          </p>
        </div>

        <div className="grid-3">
          {/* Card 1 */}
          <div className="card card-hover">
            <div className="card-gradient-top" />
            <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8', marginBottom: '16px' }}>
              <IconLayers size={22} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Custom Router Engine</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.5 }}>
              Zero third-party router bloat. Nested layout hierarchies, async route loaders, search params hooks, and active navigation state.
            </p>
          </div>

          {/* Card 2 */}
          <div className="card card-hover">
            <div className="card-gradient-top" />
            <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399', marginBottom: '16px' }}>
              <IconZap size={22} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Adaptive History</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.5 }}>
              Auto-detects when opened via <code className="code-inline">file:///</code> and switches to hash routing seamlessly so navigation never breaks offline.
            </p>
          </div>

          {/* Card 3 */}
          <div className="card card-hover">
            <div className="card-gradient-top" />
            <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(236, 72, 153, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f472b6', marginBottom: '16px' }}>
              <IconFile size={22} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Single-File Welding</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.5 }}>
              Weld dashboards, interactive tools, offline documentation, and client portals into one shareable HTML file.
            </p>
          </div>
        </div>

        {/* Quick Links Showcase */}
        <div className="grid-2" style={{ marginBottom: '60px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span className="badge badge-router" style={{ marginBottom: '12px' }}>Interactive Sandbox</span>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Component Showcase</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
                Test interactive modal dialogs, reactive state counters, theme controls, and data tables working completely in-memory.
              </p>
            </div>
            <Link to="/showcase" className="btn btn-secondary" style={{ alignSelf: 'flex-start' }}>
              <span>Open Showcase</span>
              <IconArrowRight size={16} />
            </Link>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span className="badge badge-single" style={{ marginBottom: '12px' }}>Async Loaders</span>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Live Data Dashboard</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
                Experience route-level data fetching, automatic caching, revalidation triggers, and loading state transitions.
              </p>
            </div>
            <Link to="/dashboard" className="btn btn-secondary" style={{ alignSelf: 'flex-start' }}>
              <span>View Dashboard</span>
              <IconArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
