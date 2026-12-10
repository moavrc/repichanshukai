import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' により、GitHub Pagesのリポジトリ名配下でも相対パスで動作する。
// 集会ページとフォトコン特設ページの構成です。スタッフ専用ページは Cloudflare Access で認証する別パッケージです。
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        photocon: 'photocon/index.html',
      },
    },
  },
})
