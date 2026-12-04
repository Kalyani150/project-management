import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const API_ORIGIN = 'https://backend-nhs9.onrender.com'

// https://vite.dev/config/
// BASE_PATH is set by the GitHub Pages workflow (e.g. /project-management/); defaults to / elsewhere (Vercel, local dev).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  server: {
    // Mirror the Vercel rewrite in dev so /api/* reaches the backend without CORS.
    proxy: {
      '/api': { target: API_ORIGIN, changeOrigin: true, secure: true },
    },
  },
})
