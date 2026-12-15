import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative asset paths: the built site works at a domain root (Vercel, Netlify)
// and under a sub-path (GitHub Pages) without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
})
