import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build work on any GitHub Pages URL
// (user site or project site) without extra config.
export default defineConfig({
  plugins: [react()],
  base: './',
})
