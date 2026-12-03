import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset URLs: the same build works at https://<user>.github.io/<repo>/
  // and at the root of a custom domain.
  base: './',
  plugins: [react()],
  define: {
    __BUILD_YEAR__: new Date().getFullYear(),
  },
  build: {
    rollupOptions: {
      input: {
        index: 'index.html',
        developer: 'developer/index.html',
        building: 'building/index.html',
        notFound: '404.html',
      },
    },
  },
});
