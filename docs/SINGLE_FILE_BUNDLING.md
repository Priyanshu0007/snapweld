# 📦 Single-File HTML Bundling Guide

SnapWeld allows you to compile your entire React application into a **single `.html` file** with zero external JS, CSS, or image requests.

---

## ⚡ How It Works

When you run:

```bash
npm run build:single
```

Vite executes with `vite.single.config.ts` and performs the following transformations:

1. **Rollup Dynamic Import Inlining**:
   - `rollupOptions.output.inlineDynamicImports: true` merges all code chunks into one single JavaScript execution payload.
2. **CSS Inlining**:
   - `cssCodeSplit: false` collects all CSS variables, tokens, and component styles and injects them directly into a `<style>` tag in the `<head>`.
3. **Asset Base64 Encoding**:
   - `assetsInlineLimit: 100000000` (100MB) transforms SVGs, fonts, and images into Base64 Data URIs (`data:image/svg+xml;base64,...`).
4. **Script Inlining**:
   - `vite-plugin-singlefile` removes `<script type="module" src="...">` references and embeds the raw script content into the HTML body.

---

## 🚀 Standalone Output

The final build is created at:

```
dist/index.html
```

### Why This Matters:
- **Emailable Reports & Dashboards**: Send a complete interactive React application as an email attachment.
- **Zero Web Server Required**: Open directly via `file:///` by double clicking.
- **Offline Reliability**: 100% immune to network outages, CDN downtime, or server crashes.
- **Air-Gapped Systems**: Ideal for enterprise dashboards in restricted or offline environments.

---

## 🔍 Verifying Single-File Output

SnapWeld includes an automatic post-build verification script:

```bash
node scripts/bundle-verifier.js
```

This ensures:
- No external `<script src="...">` tags exist.
- No external `<link rel="stylesheet">` tags exist.
- Reports total uncompressed and gzipped bundle sizes.
