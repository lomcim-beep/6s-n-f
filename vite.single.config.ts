import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    {
      name: 'rename-singlefile-output',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) return;
        const publicDir = path.resolve(__dirname, 'public');
        const builtIndex = path.join(publicDir, 'index.html');
        const targetHtml = path.join(publicDir, 'turkce-6-akilli-tahta.html');
        if (fs.existsSync(builtIndex)) {
          fs.renameSync(builtIndex, targetHtml);
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    outDir: 'public',
    emptyOutDir: false,
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false,
  },
});
