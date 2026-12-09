import { defineConfig } from 'cf/config'

// `wrangler.jsonc` の `previews: {}` は Preview 用の上書きを持たないプレースホルダーだった。
// 名前、compatibility date、SPA のアセット設定は本番と同じなので、isPreview 分岐は不要。
export default defineConfig({
  worker: {
    name: 'tcg-assistant',
    compatibilityDate: '2026-09-23',
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
})
