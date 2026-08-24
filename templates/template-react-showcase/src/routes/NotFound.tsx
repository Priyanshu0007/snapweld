import React from 'react';
import { Link } from '../lib/router';
import { IconHome } from '../components/Icons';

export const NotFound: React.FC = () => {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '10px' }}>
        404
      </div>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '12px' }}>Route Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', margin: '0 auto 24px', lineHeight: 1.6 }}>
        The route you navigated to does not exist in the custom client-side route tree.
      </p>
      <Link to="/" className="btn btn-primary">
        <IconHome size={16} />
        <span>Return to Home</span>
      </Link>
    </div>
  );
};
