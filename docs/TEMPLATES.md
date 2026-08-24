# 🎨 SnapWeld Templates Guide

`create-snapweld` packages templates inside the `templates/` directory.

---

## 📦 Existing Templates

### 1. `template-react-showcase`
A full-featured application demonstrating:
- Custom scratch router engine (`src/lib/router/`)
- Async route data loaders (`dashboardLoader`)
- Live metrics and KPI dashboard
- Interactive UI components (Modals, State counters, Data filter table)
- Offline LocalStorage persistence sandbox
- Standalone HTML bundler inspector
- Luxe dark & light theme switcher

### 2. `template-react-minimal`
A clean blank canvas containing:
- Custom scratch router engine (`src/lib/router/`)
- Adaptive history for `file:///` protocol
- Home and About routes
- Pre-configured single-file HTML bundler (`npm run build:single`)

---

## 🛠️ Adding a New Template

To add a new template flavor (e.g. `template-react-tailwind` or `template-react-docs`):

1. **Create the directory**:
   ```bash
   mkdir -p templates/template-react-yourtemplate
   ```
2. **Add standard files**:
   - `package.json`, `vite.config.ts`, `vite.single.config.ts`, `tsconfig.json`, `index.html`
   - `scripts/bundle-verifier.js`
   - `src/lib/router/`
   - `_gitignore`
3. **Register in `src/index.js`**:
   Add your template to the choices array in the prompt in [`src/index.js`](file:///Users/priyanshugupta/Coding/react/create-snapweld/src/index.js):
   ```js
   {
     title: 'Your Template Title',
     value: 'template-react-yourtemplate',
   }
   ```
