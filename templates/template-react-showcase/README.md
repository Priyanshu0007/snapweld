# ⚡ SnapWeld Starter

> The modern React framework with a custom scratch router, adaptive history, and a single command to weld your app into a **100% standalone, portable `.html` file**.

---

## ✨ Features

- ⚡ **Zero Third-Party Router Dependencies**: Lightweight declarative router built from scratch in TypeScript (`<RouterProvider>`, `<Link>`, `<Outlet>`, `useNavigate`, `useLocation`, `useParams`, `useSearchParams`, `useLoaderData`).
- 📁 **Single-File HTML Welding**: Inlines all JavaScript, CSS, and media assets into one `.html` file that works offline and via `file:///` protocol.
- 🔄 **Adaptive Protocol & History**: Automatically detects `file:///` protocol and switches to hash routing seamlessly with zero configuration.
- 📊 **Async Route Loaders**: Data fetching and caching at the route level with loading states and background revalidation.
- 🎨 **Luxe Modern UI**: Dark & light theme support, glassmorphism, responsive navigation, and micro-animations.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Weld into a Single-File Standalone HTML
npm run build:single
```

The compiled standalone single-file bundle will be at:
```
dist/index.html
```

You can open it directly in any browser:
- **macOS**: `open dist/index.html`
- **Windows**: `start dist/index.html`
- **Linux**: `xdg-open dist/index.html`
- Or simply double-click `dist/index.html` in your file manager!
