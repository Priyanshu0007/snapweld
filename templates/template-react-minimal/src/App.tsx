import React from 'react';
import { RouterProvider } from './lib/router';
import { routes } from './routes';

export const App: React.FC = () => {
  return (
    <RouterProvider
      routes={routes}
      defaultMode="auto"
      errorFallback={(error, reset) => (
        <div style={{ padding: '60px 24px', textAlign: 'center', color: '#ef4444' }}>
          <h2>Application Error</h2>
          <p style={{ marginTop: '10px', color: '#94a3b8' }}>{error.message}</p>
          <button
            onClick={() => reset()}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              borderRadius: '8px',
              background: '#6366f1',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Retry
          </button>
        </div>
      )}
    />
  );
};
