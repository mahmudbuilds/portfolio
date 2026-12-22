import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const rootDir = dirname(fileURLToPath(import.meta.url))

function spaceRoutePlugin(): Plugin {
  const rewriteSpace = (req: { url?: string }, _res: unknown, next: () => void) => {
    if (req.url === '/space' || req.url?.startsWith('/space?')) {
      req.url = req.url.replace('/space', '/space/index.html')
    }
    next()
  }

  return {
    name: 'space-route-rewrite',
    configureServer(server) {
      server.middlewares.use(rewriteSpace)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteSpace)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    spaceRoutePlugin(),
    react(),
    tailwindcss(),
  ],
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          input: {
            main: resolve(rootDir, 'index.html'),
            space: resolve(rootDir, 'space/index.html'),
          },
        },
      },
}))
