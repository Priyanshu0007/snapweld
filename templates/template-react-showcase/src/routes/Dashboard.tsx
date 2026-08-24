import React from 'react';
import { useLoaderData, useRouterStatus, useSearchParams } from '../lib/router';
import {
  IconChart,
  IconRefresh,
  IconZap,
  IconCheck,
  IconLayers,
} from '../components/Icons';

export interface DashboardData {
  metrics: {
    totalUsers: number;
    activeSessions: number;
    bundleSizeKb: number;
    offlineScore: number;
  };
  revenueHistory: { month: string; value: number }[];
  activities: {
    id: string;
    type: 'bundle' | 'deploy' | 'route';
    title: string;
    timestamp: string;
    status: 'success' | 'warning' | 'info';
  }[];
  lastUpdated: string;
}

export const Dashboard: React.FC = () => {
  const data = useLoaderData<DashboardData>('/dashboard');
  const { isLoading, revalidate } = useRouterStatus();
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilter = searchParams.get('filter') || 'all';

  const setFilter = (type: string) => {
    setSearchParams({ filter: type });
  };

  const filteredActivities = data?.activities?.filter((item) => {
    if (currentFilter === 'all') return true;
    return item.type === currentFilter;
  }) || [];

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <span className="badge badge-router">
              <IconChart size={12} />
              <span>Route Loader Data</span>
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Loaded at: {data?.lastUpdated || 'Just now'}
            </span>
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Analytics & Metrics</h1>
        </div>

        <button
          onClick={() => revalidate()}
          disabled={isLoading}
          className="btn btn-secondary"
          style={{ opacity: isLoading ? 0.7 : 1 }}
        >
          <span style={{ display: 'inline-block', animation: isLoading ? 'spin 1s linear infinite' : 'none' }}>
            <IconRefresh size={16} />
          </span>
          <span>{isLoading ? 'Fetching fresh data...' : 'Revalidate Loader'}</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid-3" style={{ margin: '0 0 32px 0' }}>
        {/* Metric 1 */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: 500 }}>
              Single HTML Output Size
            </span>
            <span className="badge badge-single">
              <IconCheck size={12} />
              <span>Portable</span>
            </span>
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#38bdf8' }}>
            {data?.metrics?.bundleSizeKb || 42} <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-muted)' }}>KB (gzipped)</span>
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
            Includes full React runtime, router & all inline assets
          </div>
        </div>

        {/* Metric 2 */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: 500 }}>
              Active Virtual Sessions
            </span>
            <span className="badge badge-router">
              <IconZap size={12} />
              <span>Reactive</span>
            </span>
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#818cf8' }}>
            {data?.metrics?.activeSessions ? data.metrics.activeSessions.toLocaleString() : '1,842'}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
            +18.4% from standalone executions
          </div>
        </div>

        {/* Metric 3 */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: 500 }}>
              Offline Fidelity Score
            </span>
            <span className="badge badge-single">
              <IconLayers size={12} />
              <span>100% Zero-Net</span>
            </span>
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#34d399' }}>
            {data?.metrics?.offlineScore || 100} / 100
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
            Tested across Chrome, Safari, Firefox & Edge file:///
          </div>
        </div>
      </div>

      {/* Visual Activity & Chart */}
      <div className="grid-2" style={{ margin: '0 0 40px 0' }}>
        {/* Performance Distribution */}
        <div className="card">
          <h3 style={{ fontSize: '1.15rem', marginBottom: '16px' }}>Client Navigation Latency (ms)</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '14px', height: '140px', padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
            {(data?.revenueHistory || [
              { month: 'Home', value: 1.2 },
              { month: 'Dash', value: 1.8 },
              { month: 'Comp', value: 0.9 },
              { month: 'Spec', value: 1.4 },
              { month: 'Auth', value: 2.1 },
            ]).map((item, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.value}ms</span>
                <div
                  style={{
                    width: '100%',
                    height: `${Math.min(100, item.value * 40)}%`,
                    background: 'var(--gradient-brand)',
                    borderRadius: '4px 4px 0 0',
                    transition: 'all 0.4s ease',
                  }}
                />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{item.month}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '14px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            ⚡ In-memory micro-transitions with zero layout thrash
          </div>
        </div>

        {/* Activity Stream with URL Search Params Sync */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.15rem' }}>System Event Log</h3>
            <div style={{ display: 'flex', gap: '6px' }}>
              {(['all', 'bundle', 'route'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setFilter(filter)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-subtle)',
                    background: currentFilter === filter ? 'var(--accent-primary)' : 'transparent',
                    color: currentFilter === filter ? 'white' : 'var(--text-secondary)',
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                  }}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredActivities.map((act) => (
              <div
                key={act.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  background: 'var(--bg-glass)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.88rem',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{act.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{act.timestamp}</div>
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: act.status === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                    color: act.status === 'success' ? '#34d399' : '#818cf8',
                    fontWeight: 600,
                  }}
                >
                  {act.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
