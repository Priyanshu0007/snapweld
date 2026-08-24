# ⚡ create-snapweld

> The official scaffolding CLI to create **SnapWeld** React single-file web applications.

---

## 🚀 Usage

You can initialize a new SnapWeld project with:

```bash
# With NPM:
npm create snapweld@latest

# Or with NPX:
npx create-snapweld

# With PNPM:
pnpm create snapweld

# With Yarn:
yarn create snapweld

# With Bun:
bun create snapweld
```

Or specify the project name directly:

```bash
npx create-snapweld my-single-app
```

---

## 🎨 Templates Available

1. **`Showcase`**: Full-featured React app with custom scratch router, live analytics dashboard, route loaders, interactive UI sandbox, dark/light theme toggle, and standalone HTML inliner.
2. **`Minimal`**: Clean, minimalist starter with custom scratch router, adaptive history for `file:///`, and standalone HTML inliner.

---

## 🛠️ Development & Building Single-File HTML

```bash
# Start local development
npm run dev

# Weld everything into a 100% standalone single-file HTML
npm run build:single

# Open the standalone HTML file in your browser
open dist/index.html
```
