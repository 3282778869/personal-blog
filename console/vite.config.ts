import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: '/console/',
  plugins: [vue()],
  resolve: { alias: { '~': fileURLToPath(new URL('../', import.meta.url)) } },
  build: { outDir: '../.output/public/console', emptyOutDir: false }
})
