import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    allowedHosts: ['test.crtd.in','www.test.crtd.in'],
    host: true,
    port: 5174,
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
