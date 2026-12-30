import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' supaya hasil build bisa di-host di subfolder (mis. GitHub Pages)
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
