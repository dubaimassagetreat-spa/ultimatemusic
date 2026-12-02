import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  ssr: {
    // bundle CJS-only packages into the prerender build
    noExternal: ['react-helmet-async', 'react-router-dom', 'react-router', '@fontsource-variable/dm-sans', '@fontsource-variable/rethink-sans'],
  },
})
