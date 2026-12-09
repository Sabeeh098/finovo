import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import headerAdmin from './server/headerAdmin.js'

export default defineConfig({
  plugins: [react(), headerAdmin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        pos: resolve(import.meta.dirname, 'pos-software-uae/index.html'),
        apps: resolve(import.meta.dirname, 'mobile-app-development-uae/index.html'),
      },
    },
  },
})
