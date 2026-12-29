import { defineConfig } from 'vite';
// The concepts are a site of their own, built apart from the museum: `npx vite --config concepts/vite.config.ts`.
export default defineConfig({
  root: import.meta.dirname, base: './', publicDir: '../public',
  build: { outDir: '../dist-concepts', emptyOutDir: true, copyPublicDir: false, target: 'es2022', rollupOptions: { input: ['a.html', 'b.html', 'c.html'].map((f) => `${import.meta.dirname}/${f}`) } },
});
