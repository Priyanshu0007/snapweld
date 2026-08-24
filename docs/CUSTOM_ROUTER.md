# 🧭 Custom Scratch Router Engine Guide

Every SnapWeld application includes a custom, zero-dependency client router located in `src/lib/router/`.

---

## 🚀 Defining Routes

Routes are defined in `src/routes.tsx` using the `RouteDefinition` interface:

```tsx
import { RouteDefinition } from './lib/router';
import { RootLayout } from './routes/RootLayout';
import { Home } from './routes/Home';
import { Dashboard } from './routes/Dashboard';

export const routes: RouteDefinition[] = [
  {
    path: '/',
    component: RootLayout,
    children: [
      {
        path: '/',
        component: Home,
        title: 'Home Page',
      },
      {
        path: '/dashboard',
        component: Dashboard,
        loader: async ({ searchParams }) => {
          // Fetch or compute data
          return { stats: 42 };
        },
        title: 'Dashboard',
      },
      {
        path: '/user/:id',
        component: UserProfile,
      },
      {
        path: '*',
        component: NotFound,
      },
    ],
  },
];
```

---

## 📚 Components & Hooks

### `<RouterProvider />`
Mounts the route tree and provides router context.

```tsx
import { RouterProvider } from './lib/router';
import { routes } from './routes';

export const App = () => <RouterProvider routes={routes} defaultMode="auto" />;
```

### `<Outlet />`
Renders matching child routes in a nested layout.

```tsx
import { Outlet } from './lib/router';

export const RootLayout = () => (
  <div>
    <header>Header</header>
    <main><Outlet /></main>
  </div>
);
```

### `<Link />`
Declarative navigation that supports active class names and link hover prefetching:

```tsx
import { Link } from './lib/router';

<Link to="/dashboard" activeClassName="active" prefetch={true}>
  Dashboard
</Link>
```

### Hooks Reference

| Hook | Purpose | Example |
| :--- | :--- | :--- |
| `useNavigate()` | Programmatic navigation | `const navigate = useNavigate(); navigate('/about');` |
| `useLocation()` | Access current path & search | `const { pathname, search } = useLocation();` |
| `useParams()` | Extract URL parameters (`:id`) | `const { id } = useParams();` |
| `useSearchParams()` | Read & update query string | `const [params, setParams] = useSearchParams();` |
| `useLoaderData<T>()` | Access route loader results | `const data = useLoaderData<DashboardData>();` |
| `useRouterStatus()` | Check loading state & revalidate | `const { isLoading, revalidate } = useRouterStatus();` |

---

## ⚡ Adaptive History Strategy

When running in standard HTTP mode:
- Router uses standard HTML5 `window.history.pushState`.

When running in Standalone Single-File mode (`window.location.protocol === 'file:'`):
- Router automatically switches to `hash` routing (`#/dashboard`).
- This ensures full multi-page navigation and back/forward browser button support even when double-clicking `index.html` from the desktop!
