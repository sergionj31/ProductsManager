import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
  resolve: {
    // This forces Vite to always use the React version 
    // in your root node_modules
    dedupe: ['react', 'react-dom', 'react-router-dom'],
  },
})
