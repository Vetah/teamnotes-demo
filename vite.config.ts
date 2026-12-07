import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The app is served from https://vetah.github.io/teamnotes-demo/, not the domain root.
  // Without this, the built page asks for /assets/... and gets 404s: a blank screen.
  base: '/teamnotes-demo/',
})
