import React from 'react';
import { Link } from '../lib/router';
import { IconHome } from '../components/Icons';

export const About: React.FC = () => {
  return (
    <div className="container" style={{ padding: '60px 24px 80px', maxWidth: '680px' }}>
      <div className="card">
        <h2 style={{ fontSize: '1.6rem', marginBottom: '12px' }}>About SnapWeld</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
          SnapWeld combines custom declarative client-side routing with an inlining build pipeline. When you run <code className="code-inline">npm run build:single</code>, everything is inlined into <code className="code-inline">dist/index.html</code>.
        </p>
        <Link to="/" className="btn btn-secondary">
          <IconHome size={16} />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
};
