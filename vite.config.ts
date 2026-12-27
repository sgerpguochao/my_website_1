import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages 项目站点子路径：https://sgerpguochao.github.io/my_website_1/
  base: '/my_website_1/',
  plugins: [react(), tailwindcss()],
})
