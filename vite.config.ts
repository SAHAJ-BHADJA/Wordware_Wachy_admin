import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Proxy /api/wordware/* to https://app.wordware.ai/api/*
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/wordware': {
        target: 'https://app.wordware.ai',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/wordware/, '/api'),
      },
    },
  },
})
