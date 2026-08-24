import { RouteDefinition } from './lib/router';
import { RootLayout } from './routes/RootLayout';
import { Home } from './routes/Home';
import { About } from './routes/About';
import { NotFound } from './routes/NotFound';

export const routes: RouteDefinition[] = [
  {
    path: '/',
    component: RootLayout,
    children: [
      {
        path: '/',
        component: Home,
        title: 'SnapWeld App | Home',
      },
      {
        path: '/about',
        component: About,
        title: 'SnapWeld App | About',
      },
      {
        path: '*',
        component: NotFound,
        title: '404 - Page Not Found',
      },
    ],
  },
];
