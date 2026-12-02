import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

/**
 * Build multi-página: index.html (site) + admin.html (painel).
 * - base './'  -> funciona em subpasta, S3, GitHub Pages, Netlify Drop.
 * - assetsDir 'bundle' -> o Vite joga JS/CSS hasheados em dist/bundle/,
 *   deixando dist/assets/video/ livre para a mídia de public/.
 */
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'bundle',
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    reportCompressedSize: true,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        admin: fileURLToPath(new URL('./admin.html', import.meta.url))
      }
    }
  },
  server: {
    port: 5173,
    strictPort: true,
    open: true,
    host: true
  },
  preview: {
    port: 4173,
    strictPort: true
  }
});
