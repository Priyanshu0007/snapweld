import { RouteDefinition } from './lib/router';
import { RootLayout } from './routes/RootLayout';
import { Home } from './routes/Home';
import { Dashboard, DashboardData } from './routes/Dashboard';
import { Showcase } from './routes/Showcase';
import { StandaloneInspector } from './routes/StandaloneInspector';
import { NotFound } from './routes/NotFound';

/**
 * Route loader for the Dashboard page.
 * Simulates an async data fetch with latency, returning typed data.
 */
const dashboardLoader = async (): Promise<DashboardData> => {
  // Simulate latency
  await new Promise((resolve) => setTimeout(resolve, 250));

  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return {
    metrics: {
      totalUsers: 14890,
      activeSessions: Math.floor(1800 + Math.random() * 200),
      bundleSizeKb: 48,
      offlineScore: 100,
    },
    revenueHistory: [
      { month: 'Home', value: 1.1 },
      { month: 'Dash', value: 1.6 },
      { month: 'Comp', value: 0.8 },
      { month: 'Inspect', value: 1.2 },
      { month: 'Assets', value: 0.9 },
    ],
    activities: [
      {
        id: 'act-1',
        type: 'bundle',
        title: 'Single-file bundle welded (dist/index.html)',
        timestamp: `${timeString} - Standalone Build`,
        status: 'success',
      },
      {
        id: 'act-2',
        type: 'route',
        title: 'SnapWeld router switched to hash mode for file://',
        timestamp: `${timeString} - Client Event`,
        status: 'info',
      },
      {
        id: 'act-3',
        type: 'bundle',
        title: 'Inlined 4 component styles and base64 SVGs',
        timestamp: `${timeString} - Rollup Engine`,
        status: 'success',
      },
    ],
    lastUpdated: timeString,
  };
};

export const routes: RouteDefinition[] = [
  {
    path: '/',
    component: RootLayout,
    children: [
      {
        path: '/',
        component: Home,
        title: 'SnapWeld | Home',
      },
      {
        path: '/dashboard',
        component: Dashboard,
        loader: dashboardLoader,
        title: 'SnapWeld | Live Dashboard',
      },
      {
        path: '/showcase',
        component: Showcase,
        title: 'SnapWeld | Component Showcase',
      },
      {
        path: '/inspector',
        component: StandaloneInspector,
        title: 'SnapWeld | Standalone HTML Inspector',
      },
      {
        path: '*',
        component: NotFound,
        title: 'SnapWeld | 404 - Page Not Found',
      },
    ],
  },
];
