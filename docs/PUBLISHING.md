# 🚀 Publishing `create-snapweld` to NPM

This guide explains how to publish `create-snapweld` so that anyone in the world can run:

```bash
npm create snapweld@latest
# or
npx create-snapweld
```

---

## 📋 Pre-Publish Checklist

1. **Verify `package.json` fields**:
   - `name`: `"create-snapweld"`
   - `version`: e.g. `"1.0.0"`
   - `bin`: `{"create-snapweld": "./bin/index.js", "snapweld": "./bin/index.js"}`
   - `files`: `["bin", "src", "templates"]`
2. **Ensure executable permissions**:
   - `bin/index.js` has `#!/usr/bin/env node`
   - `chmod +x bin/index.js`
3. **Verify templates**:
   - Make sure `.gitignore` in template directories is named `_gitignore` so npm packaging doesn't strip it.

---

## 📦 Publishing Steps

```bash
# 1. Login to npm
npm login

# 2. Test package contents locally
npm pack --dry-run

# 3. Publish to npm registry
npm publish --access public
```

---

## 🧪 Testing After Publishing

Once published, you can test directly via:

```bash
npm create snapweld@latest test-live-app
```
