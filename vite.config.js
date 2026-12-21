import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync } from 'node:fs'

function sitesWorkerEntry() {
  return {
    name: 'sites-worker-entry',
    closeBundle() {
      mkdirSync('dist/server', { recursive: true })
      copyFileSync('worker.js', 'dist/server/index.js')
    },
  }
}

function localApiEmailsMiddleware(mode) {
  return {
    name: 'local-api-emails-middleware',
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), '')
      for (const [key, value] of Object.entries(env)) {
        if (process.env[key] === undefined) {
          process.env[key] = value
        }
      }

      server.middlewares.use('/api/emails', async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'POST') {
          return next()
        }

        try {
          const chunks = []
          for await (const chunk of req) {
            chunks.push(chunk)
          }
          const rawBody = Buffer.concat(chunks).toString('utf8')
          const url = new URL(req.url || '/', 'http://localhost:5173')
          const webRequest = new Request(url, {
            method: req.method,
            headers: req.headers,
            body: req.method === 'POST' ? rawBody : undefined,
          })

          const mod = await import('./api/emails.js')
          const handler = req.method === 'GET' ? mod.GET : mod.POST
          const webResponse = await handler(webRequest)

          res.statusCode = webResponse.status
          webResponse.headers.forEach((value, key) => {
            res.setHeader(key, value)
          })
          const responseText = await webResponse.text()
          res.end(responseText)
        } catch (error) {
          console.error('Erro no middleware local /api/emails:', error)
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, erro: 'Erro interno no middleware local de API.' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), sitesWorkerEntry(), localApiEmailsMiddleware(mode)],
}))
