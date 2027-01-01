import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/CIVIC-AI/',
  plugins: [react()],
  server: {
    allowedHosts: true,
  },
})
