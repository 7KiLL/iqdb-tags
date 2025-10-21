import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      }
    }
  },
  css: {
    preprocessorOptions: {
      sass: {
        additionalData: '' // Can add global SASS variables here if needed
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
