import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: '/portfolio/' si vas a desplegar en GitHub Pages como usuario/portfolio
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
