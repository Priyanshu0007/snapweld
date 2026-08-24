# AGENTS.md — Guidelines for Antigravity & AI Agents

Welcome to **`create-snapweld`**! This document provides context, architectural design principles, and guidelines for AI agents working in this codebase.

---

## ⚡ Project Summary

`create-snapweld` is an interactive scaffolding CLI tool (similar to `create-vite` and `create-tanstack-start`) designed to generate modern React applications that feature:
1. A **custom client-side router** built from scratch (no external routing libraries).
2. An **adaptive history engine** that auto-detects `file:///` protocol and falls back to hash routing for seamless offline navigation.
3. A **single-file HTML bundler** (`npm run build:single`) that welds all JavaScript, CSS, and media assets into one standalone `.html` file that anyone can open without a server.

---

## 📁 Repository Structure

```
create-snapweld/
├── bin/
│   └── index.js                        # CLI executable entrypoint (shebang #!/usr/bin/env node)
├── src/
│   └── index.js                        # Scaffolding engine, interactive prompts, and flag parser
├── templates/
│   ├── template-react-showcase/        # Full showcase template
│   │   ├── src/
│   │   │   ├── lib/router/             # Custom Scratch Router engine
│   │   │   │   ├── types.ts            # Route, context, and loader types
│   │   │   │   ├── history.ts          # Adaptive URL & history manager
│   │   │   │   ├── router.tsx          # RouterProvider, Outlet, Link
│   │   │   │   ├── hooks.ts            # useNavigate, useLoaderData, etc.
│   │   │   │   └── index.ts            # Router public exports
│   │   │   ├── routes/                 # Pages (Home, Dashboard, Showcase, Inspector, NotFound)
│   │   │   ├── routes.tsx              # Route tree & async loader definitions
│   │   │   ├── index.css               # Design system & dark/light theme tokens
│   │   │   └── main.tsx                # React entrypoint
│   │   ├── scripts/bundle-verifier.js  # Verifies inlined HTML bundle
│   │   ├── vite.config.ts              # Standard multi-file Vite build
│   │   └── vite.single.config.ts       # Single-file inlining Vite config
│   └── template-react-minimal/         # Minimal clean template
├── docs/                               # Developer & Architecture documentation
├── package.json
└── README.md
```

---

## 🛠️ CLI Development & Commands

### CLI Tool & Template Development Commands:
```bash
# Install root CLI dependencies:
npm install

# Install dependencies in all templates:
npm run install:templates

# Develop template directly with hot module reload:
npm run dev:showcase
npm run dev:minimal

# Build standalone HTML in template:
npm run build:showcase
npm run build:minimal

# Test running the CLI locally into playground:
npm run test:cli
```
# Link globally for local testing:
npm link
create-snapweld my-test-app
```

### Generated Project Commands:
```bash
cd my-test-app

# 1. Start development server
npm run dev

# 2. Weld into single standalone HTML file
npm run build:single

# 3. Open single HTML bundle in browser
open dist/index.html
```

---

## 🧭 Core Architectural Guidelines

1. **No External Router Dependencies in Templates**:
   - The router inside `src/lib/router/` must remain lightweight, dependency-free, and self-contained in pure TypeScript/React.
2. **Adaptive History Strategy**:
   - Navigation must function properly when opened via `http://localhost:...` (browser `pushState`) AND when opened directly as a file via `file:///...` (`hash` routing `#/route`).
   - The router auto-resolves this via `window.location.protocol === 'file:'`.
3. **Single-File Bundling Integrity**:
   - `vite.single.config.ts` must ensure `assetsInlineLimit: 100000000`, `cssCodeSplit: false`, and `inlineDynamicImports: true` so all assets and code chunks are fully embedded in the single output HTML.
4. **Template Maintenance**:
   - When updating or adding templates in `templates/`, keep `.gitignore` files named as `_gitignore` so npm packaging does not strip them during distribution.
