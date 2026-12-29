import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  // Dev-only: proxy /api → the production API so the admin tool and token gate
  // work locally without tripping the API's CORS (it only allows the prod origin).
  // Requests stay same-origin to the dev server, which forwards them server-side.
  server: {
    proxy: {
      // Demo videos live in S3 under /media (not in the repo). In dev, use the local copy in
      // media/ if there is one (so new clips can be checked before upload), else staging.
      '/media': {
        target: 'https://preview.cameronjim.com',
        changeOrigin: true,
        bypass: (req) => {
          const path = req.url?.split('?')[0]
          return path && existsSync(`.${path}`) ? path : undefined
        },
      },
      '/api': {
        target: 'https://api.cameronjim.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
