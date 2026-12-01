import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' makes the build work on any GitHub Pages URL.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
