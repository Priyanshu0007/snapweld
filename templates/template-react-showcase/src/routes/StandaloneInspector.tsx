import React, { useState, useEffect } from 'react';
import { useLocation } from '../lib/router';
import {
  IconFile,
  IconCheck,
  IconCopy,
  IconZap,
  IconLayers,
  IconTerminal,
} from '../components/Icons';

export const StandaloneInspector: React.FC = () => {
  const { pathname, mode } = useLocation();
  const [copied, setCopied] = useState<string | null>(null);
  const [envInfo, setEnvInfo] = useState({
    protocol: 'http:',
    host: 'localhost',
    href: '',
    isOffline: false,
    userAgent: '',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setEnvInfo({
        protocol: window.location.protocol,
        host: window.location.host || 'local file system',
        href: window.location.href,
        isOffline: window.location.protocol === 'file:',
        userAgent: navigator.userAgent,
      });
    }
  }, []);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <span className="badge badge-single">
            <IconFile size={12} />
            <span>Standalone Bundler Inspector</span>
          </span>
        </div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Single-File HTML Architecture</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          Inspect your active runtime environment and explore the single-file bundling pipeline.
        </p>
      </div>

      {/* Live Environment Status Card */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconZap size={18} color="#818cf8" />
          <span>Active Runtime Diagnostics</span>
        </h3>

        <div className="grid-3" style={{ margin: 0 }}>
          <div style={{ padding: '12px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Protocol</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '4px', color: envInfo.isOffline ? '#34d399' : '#38bdf8' }}>
              {envInfo.protocol} {envInfo.isOffline ? '(Standalone File)' : '(HTTP Server)'}
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Router Strategy</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '4px', color: '#a855f7' }}>
              {mode.toUpperCase()} Navigation
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Current Route</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '4px', color: '#f472b6' }}>
              {pathname}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '16px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          Full Location URL: <code className="code-inline" style={{ wordBreak: 'break-all' }}>{envInfo.href || 'Loading...'}</code>
        </div>
      </div>

      {/* How It Works Explanation */}
      <div className="grid-2" style={{ marginBottom: '32px' }}>
        <div className="card">
          <h3 style={{ fontSize: '1.2rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IconLayers size={18} color="#06b6d4" />
            <span>How Single-File Bundling Works</span>
          </h3>
          <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>
            <li>
              <strong>Inline JavaScript:</strong> Rollup flattens all module graphs with <code className="code-inline">inlineDynamicImports: true</code> into an inline script.
            </li>
            <li>
              <strong>Inline CSS:</strong> All component styles and CSS variables are embedded into a single <code className="code-inline">&lt;style&gt;</code> block in the head.
            </li>
            <li>
              <strong>Inline Assets:</strong> All SVGs, fonts, and images under 100MB are encoded directly into Base64 Data URIs.
            </li>
            <li>
              <strong>CORS-Proof Execution:</strong> Eliminates cross-origin script restrictions when opening <code className="code-inline">file:///path/index.html</code>.
            </li>
          </ul>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.2rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IconTerminal size={18} color="#10b981" />
            <span>CLI Commands Reference</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>1. Build Single HTML File</div>
              <div className="code-block" style={{ padding: '8px 12px' }}>
                <code>npm run build:single</code>
                <button onClick={() => copyText('npm run build:single', 'single')} className="btn-icon" style={{ width: '28px', height: '28px' }}>
                  {copied === 'single' ? <IconCheck size={12} /> : <IconCopy size={12} />}
                </button>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>2. Scaffold New Project with CLI</div>
              <div className="code-block" style={{ padding: '8px 12px' }}>
                <code>node bin/create.js my-app</code>
                <button onClick={() => copyText('node bin/create.js my-app', 'cli')} className="btn-icon" style={{ width: '28px', height: '28px' }}>
                  {copied === 'cli' ? <IconCheck size={12} /> : <IconCopy size={12} />}
                </button>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>3. Standard Development Server</div>
              <div className="code-block" style={{ padding: '8px 12px' }}>
                <code>npm run dev</code>
                <button onClick={() => copyText('npm run dev', 'dev')} className="btn-icon" style={{ width: '28px', height: '28px' }}>
                  {copied === 'dev' ? <IconCheck size={12} /> : <IconCopy size={12} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
