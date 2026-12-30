import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/lumina-dashboard/' : '/',
  plugins: [react()],
  server: { host: '0.0.0.0', port: 12000, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 12000, allowedHosts: true },
})
