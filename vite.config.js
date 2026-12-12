import { defineConfig } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/static/',
  plugins: [react()],
  build: {
    outDir: path.resolve(import.meta.dirname, './static'),
    emptyOutDir: false,
    manifest: 'manifest.json',
    rollupOptions: {
      input: {
        index: path.resolve(import.meta.dirname, './assets/index.jsx'),
      },
      output: {
        entryFileNames: 'js/[name]-bundle.js',
        assetFileNames: 'css/[name]-bundle.[ext]',
      },
    },
  },
});
