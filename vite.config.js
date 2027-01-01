import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Social crawlers (WhatsApp, LinkedIn, X) need absolute URLs in Open Graph tags.
// Netlify sets URL to the site's primary address during builds; SITE_URL overrides it.
const siteUrl = (process.env.SITE_URL || process.env.URL || '').replace(/\/$/, '')

const siteUrlInHtml = {
  name: 'site-url-in-html',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteUrlInHtml],
  server: {
    port: 5173,
    open: true,
  },
})
