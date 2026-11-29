import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths"
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    // A service worker lets Chrome install the app as a WebAPK, which is
    // what registers the manifest's share_target with Android.
    VitePWA({
      registerType: 'autoUpdate',
      // The manifest lives in public/static/manifest.json and is linked
      // from index.html, so don't generate another one.
      manifest: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        // Serve the app shell for in-app routes such as /share-target/,
        // but never for API calls.
        navigateFallbackDenylist: [/^\/api\//],
      },
    })
  ],
  server: {
    proxy: {
      // string shorthand: http://localhost:5173/foo -> http://localhost:4567/foo
      '/api': 'http://localhost:9000',
    },
  }, 
})
