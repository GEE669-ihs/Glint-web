import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// VITE_BASE diisi otomatis oleh GitHub Actions (/nama-repo/). Lokal & Vercel/Netlify memakai "/".
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
})
