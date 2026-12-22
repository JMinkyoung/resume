import { readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/resume/',
  define: {
    __POCAMERA_ASSETS__: JSON.stringify(readdirSync(new URL('./public/images/pocamera/', import.meta.url))),
  },
})
