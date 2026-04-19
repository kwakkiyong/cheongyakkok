import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// envDir 기본값 = 이 파일이 있는 frontend/ → frontend/.env 의 VITE_* 가 로드됨
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // 개발 시 VITE_API_URL 없으면 config.ts가 /api 를 씀 → CORS 없이 로컬 Nest로 전달
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '') || '/',
      },
    },
  },
})
