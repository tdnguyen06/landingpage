import { defineConfig } from 'cf/config'

const WORKER_NAMES: Record<string, string> = {
  ai360: 'ai-engineer-360',
  mobile: 'ai-mobile-app-engineer-pro',
  embedded: 'embedded-iot-engineer',
}

export default defineConfig(({ mode }) => ({
  worker: {
    name: WORKER_NAMES[mode] ?? 'ai-engineer-360',
    compatibilityDate: '2026-03-01',
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
}))
