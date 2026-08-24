import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Standard Vite configuration for multi-asset development & production builds
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
