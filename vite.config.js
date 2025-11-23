import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 38072,
    open: true,
    host: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: './index.html'
      }
    }
  },
  optimizeDeps: {
    include: []
  }
});