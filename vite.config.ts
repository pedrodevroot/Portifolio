import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages publica o repositório pedrodevroot/Portifolio em /Portifolio/.
// build e preview usam esse base (preview: http://localhost:4173/Portifolio/); o dev roda na raiz.
// Para hospedar na raiz de um domínio (Vercel, Netlify): VITE_BASE=/ npm run build
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? (process.env.VITE_BASE ?? '/Portifolio/') : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
