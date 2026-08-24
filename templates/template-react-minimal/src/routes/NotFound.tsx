import React from 'react';
import { Link } from '../lib/router';
import { IconHome } from '../components/Icons';

export const NotFound: React.FC = () => {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '10px' }}>404</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Page not found.</p>
      <Link to="/" className="btn btn-primary">
        <IconHome size={16} />
        <span>Return Home</span>
      </Link>
    </div>
  );
};
