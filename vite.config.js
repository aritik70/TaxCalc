import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  build: {
    // Optimize build output
    rollupOptions: {
      output: {
        manualChunks: {
          // Split React and React DOM into separate chunk
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],

          // Split Chart.js libraries
          'charts': ['chart.js', 'react-chartjs-2'],

          // Split PDF/Excel export libraries
          'export-libs': ['jspdf', 'jspdf-autotable', 'xlsx'],
        }
      }
    },

    // Set chunk size warning limit
    chunkSizeWarningLimit: 600,

    // Enable source maps for debugging (optional)
    sourcemap: false,

    // Minification settings
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console logs in production
      }
    }
  },

  // Base public path (change if deploying to subdirectory)
  base: './',

  // Server configuration for development
  server: {
    port: 5173,
    open: true, // Auto-open browser on dev server start
  },

  // Preview server configuration
  preview: {
    port: 4173,
    open: true,
  }
})
