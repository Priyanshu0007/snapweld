import React, { useState } from 'react';
import { Link } from '../lib/router';
import { IconSparkles, IconTerminal, IconCheck, IconCopy } from '../components/Icons';

export const Home: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyCmd = () => {
    navigator.clipboard.writeText('npm run build:single');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container" style={{ padding: '60px 24px 80px', textAlign: 'center' }}>
      <div className="hero-tag">
        <IconSparkles size={16} />
        <span>SnapWeld Minimal</span>
      </div>

      <h1 className="hero-title">
        Clean, Fast & <br />
        <span className="gradient-text">Single-File Ready</span>
      </h1>

      <p className="hero-subtitle">
        Your minimalist React application is ready. Edit <code className="code-inline">src/routes/Home.tsx</code> to get started.
      </p>

      <div style={{ maxWidth: '520px', margin: '0 auto 40px' }}>
        <div className="code-block">
          <code>npm run build:single</code>
          <button onClick={copyCmd} className="btn-icon" style={{ width: '32px', height: '32px' }}>
            {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
        <Link to="/about" className="btn btn-primary">
          Explore About Route →
        </Link>
      </div>
    </div>
  );
};
