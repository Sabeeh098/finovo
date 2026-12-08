import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import headerAdmin from './server/headerAdmin.js'

export default defineConfig({
  plugins: [react(), headerAdmin()],
})
