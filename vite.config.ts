import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Dev-only middleware so `POST /api/b2b-inquiry` on Vite localhost returns a clear
 * structured 503 JSON response instead of a silent empty 404.
 * Real email sending runs via Cloudflare Pages Functions (`functions/api/b2b-inquiry.ts`).
 */
function b2bInquiryDevGuardPlugin(): Plugin {
  return {
    name: 'b2b-inquiry-dev-guard',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/b2b-inquiry', (req, res, next) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(
            JSON.stringify({
              ok: false,
              code: 'METHOD_NOT_ALLOWED',
              message: 'Only POST requests are supported.',
            })
          )
          return
        }

        // Only intercept in local dev when no proxy target is configured
        if (process.env.VITE_DEV_API_PROXY) {
          next()
          return
        }

        res.statusCode = 503
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(
          JSON.stringify({
            ok: false,
            code: 'DEV_SERVER_NO_FUNCTIONS',
            message:
              'Automated email delivery is only active when deployed to Cloudflare Pages (or running via Wrangler Pages Dev) with RESEND_API_KEY and EMAIL_FROM configured. You can still send your pre-filled details directly via WhatsApp or email below.',
          })
        )
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), b2bInquiryDevGuardPlugin()],
  server: process.env.VITE_DEV_API_PROXY
    ? {
        proxy: {
          '/api': process.env.VITE_DEV_API_PROXY,
        },
      }
    : undefined,
})
