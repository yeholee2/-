import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 배포 시 base 경로 지정 (저장소 이름으로 변경)
export default defineConfig({
  plugins: [react()],
  base: '/planit-github-pages/',
})
