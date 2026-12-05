import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  // loadEnv with an empty prefix reads all .env keys so the dev-only proxy
  // target can be configured without exposing it to the browser bundle.
  const env = loadEnv(mode, process.cwd(), '')
  const backend = (env.BACKEND_PROXY_TARGET || env.VITE_API_BASE_URL || 'http://localhost:3001').replace(/\/+$/, '')

  // A new id on every build lets a running tab discover that a newer deploy
  // exists and offer a one-click reload, similar to CapCut's update prompt.
  const commit = (process.env.VERCEL_GIT_COMMIT_SHA || '').trim()
  const buildId = commit ? commit.slice(0, 12) : `${Date.now().toString(36)}`

  return {
    define: {
      __BUILD_ID__: JSON.stringify(buildId),
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'pixelcraft-version-file',
        apply: 'build',
        generateBundle() {
          this.emitFile({
            type: 'asset',
            fileName: 'version.json',
            source: JSON.stringify({ version: buildId, builtAt: new Date().toISOString() }),
          })
        },
      },
    ],
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: backend,
          changeOrigin: true,
        },
      },
    },
    build: { target: 'es2022', chunkSizeWarningLimit: 1000 },
  }
})
