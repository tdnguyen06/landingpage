import fs from 'node:fs'
import path from 'node:path'
import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const ALLOWED_PROGRAMS = new Set([
  'ai-engineer-360',
  'ai-mobile-app-engineer-pro',
  'embedded-iot-engineer',
])

const PROGRAM_HTML_CONFIG: Record<string, { theme: string; htmlClass: string }> = {
  'ai-engineer-360': { theme: 'emerald', htmlClass: 'dark' },
  'ai-mobile-app-engineer-pro': { theme: 'indigo', htmlClass: '' },
  'embedded-iot-engineer': { theme: 'teal', htmlClass: 'dark' },
}

function programHtmlMetadataPlugin(programId: string): Plugin {
  return {
    name: 'program-html-metadata',
    transformIndexHtml(html) {
      const safeId = ALLOWED_PROGRAMS.has(programId) ? programId : 'ai-engineer-360'
      const jsonPath = path.resolve(process.cwd(), 'public', 'data', `${safeId}.json`)
      const htmlCfg = PROGRAM_HTML_CONFIG[safeId] ?? PROGRAM_HTML_CONFIG['ai-engineer-360']
      let title = 'AI5 & MMO5A — Chương Trình Đào Tạo Chính Thức'
      let description = 'Chương trình đào tạo kỹ sư công nghệ thực chiến (Online).'

      if (fs.existsSync(jsonPath)) {
        try {
          const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as {
            brand?: string
            slogan?: string
            description?: string
          }
          if (parsed.brand && parsed.slogan) {
            title = `${parsed.brand} — ${parsed.slogan}`
          }
          if (parsed.description) {
            description = parsed.description
          }
        } catch {
          // Keep default metadata if JSON cannot be read
        }
      }

      return html
        .replace(/__APP_HTML_CLASS__/g, htmlCfg.htmlClass)
        .replace(/__APP_THEME__/g, htmlCfg.theme)
        .replace(/__APP_TITLE__/g, title)
        .replace(/__APP_DESCRIPTION__/g, description)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const programId = env.VITE_PROGRAM_ID || process.env.VITE_PROGRAM_ID || 'ai-engineer-360'

  return {
    plugins: [react(), tailwindcss(), programHtmlMetadataPlugin(programId), cloudflare()],
  }
})
