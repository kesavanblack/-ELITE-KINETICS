import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Build trigger comment
export default defineConfig({
  plugins: [react()],
  base: '/-ELITE-KINETICS/',
})
