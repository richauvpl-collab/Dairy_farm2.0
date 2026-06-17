/**
 * Vite config (equivalent settings for CRA — see package.json homepage).
 * Primary build: npm run build:prod (Create React App).
 * Optional Vite build: npm run build:vite (after npm install vite @vitejs/plugin-react).
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Dairyfarm/',
  build: {
    outDir: 'build',
    emptyOutDir: true,
    assetsDir: 'assets',
  },
  server: {
    port: 5173,
    proxy: {
      '/Dairyfarm/api': {
        target: 'http://localhost',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/Dairyfarm\/api/, '/Dariy_farm2.0/backend/api'),
      },
    },
  },
});
