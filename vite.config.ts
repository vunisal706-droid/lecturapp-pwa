import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Cambia 'REPO_NAME' por el nombre de tu repositorio de GitHub
const repo = process.env.REPO_NAME || 'lecturapp-pwa'

export default defineConfig({
  plugins: [react()],
  base: `/${repo}/`,
  publicDir: 'public'
})
