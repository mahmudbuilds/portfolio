import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const rootDir = dirname(fileURLToPath(import.meta.url))

/** Pages served from their own HTML entry, next to the main one. */
const PAGES = ['space', '1', '2', '3']

function pageRoutesPlugin(): Plugin {
  const rewritePage = (req: { url?: string }, _res: unknown, next: () => void) => {
    const [path, query] = (req.url ?? '').split('?')
    const page = path.replace(/^\/|\/$/g, '')
    if (PAGES.includes(page)) {
      req.url = `/${page}/index.html${query ? `?${query}` : ''}`
    }
    next()
  }

  return {
    name: 'page-route-rewrite',
    configureServer(server) {
      server.middlewares.use(rewritePage)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewritePage)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    pageRoutesPlugin(),
    react(),
    tailwindcss(),
  ],
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          input: {
            main: resolve(rootDir, 'index.html'),
            ...Object.fromEntries(
              PAGES.map((page) => [`page-${page}`, resolve(rootDir, page, 'index.html')])
            ),
          },
        },
      },
}))
