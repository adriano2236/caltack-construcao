import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import siteMetadata from './scripts/site-metadata.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === 'github-pages' ? '/caltack-construcao/' : '/',
  plugins: [react(), siteMetadata(mode === 'github-pages')],
}))
