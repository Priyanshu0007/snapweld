# 🏛️ SnapWeld Architecture

SnapWeld is architected around two core engineering goals:
1. **Developer Experience**: A clean, full-featured React framework experience (nested routes, layouts, async loaders, reactive state) with **zero third-party routing dependencies**.
2. **Ultimate Portability**: Compiling the entire application into a single standalone `.html` file that can run locally off the filesystem via `file:///` without cross-origin or script loading failures.

---

## 🏗️ System Overview

```
                          ┌────────────────────────┐
                          │   create-snapweld CLI  │
                          └───────────┬────────────┘
                                      │ (scaffolds)
                                      ▼
                      ┌─────────────────────────────────┐
                      │      SnapWeld Application       │
                      ├────────────────┬────────────────┤
                      │  Custom Router │  React Tree    │
                      │  & Loaders     │  & Components  │
                      └───────┬────────┴────────┬───────┘
                              │                 │
              ┌───────────────┴────────┐ ┌──────┴────────────────┐
              │                        │ │                       │
              ▼                        ▼ ▼                       ▼
      [npm run dev]               [npm run build]       [npm run build:single]
   Vite Dev Server (HMR)       Standard Multi-Asset       Single Standalone HTML
 (Browser History Mode)          (Web Deployment)          (Hash History Mode)
```

---

## 🧩 Key Subsystems

### 1. Scaffolding Engine (`create-snapweld`)
- Interactive CLI built with `prompts` and `kolorist`.
- Auto-detects package manager (`npm`, `pnpm`, `yarn`, `bun`).
- Clones pre-packaged templates without requiring git or network calls.
- Supports both interactive and silent/CI flag execution (`-y`, `--template`, `--pm`, `--no-install`).

### 2. Custom Router Engine (`src/lib/router/`)
- Pure TypeScript implementation with zero external dependencies.
- Features:
  - Nested layouts via `<Outlet />`
  - Declarative navigation via `<Link />` with active state and hover prefetching
  - Async route loaders (`loader: async () => data`) with caching and background revalidation
  - Hooks: `useNavigate`, `useLocation`, `useParams`, `useSearchParams`, `useLoaderData`, `useRouterStatus`

### 3. Adaptive History Strategy
- When hosted on a web server: Uses standard `window.history.pushState` (`/dashboard`).
- When opened offline as a file (`file:///...`): Automatically falls back to hash routing (`#/dashboard`).
- Prevents file protocol path traversal errors.

### 4. Single-File Bundler Pipeline
- Configured in `vite.single.config.ts`.
- Inlines all Javascript bundles into `<script>` tags.
- Inlines all CSS stylesheets into `<style>` tags.
- Converts SVGs, fonts, and assets into Base64 Data URIs.
- Eliminates `<script type="module">` cross-origin errors when opening local files.
