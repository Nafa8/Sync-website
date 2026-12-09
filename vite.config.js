import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'fs'

const rootDir = dirname(fileURLToPath(import.meta.url))

const ROUTE_META = [
  {
    route: 'capabilities',
    title: 'الحلول والقدرات | Sync | سينك — أنظمة ERPNext وهندسة الشبكات',
    description:
      'اكتشف حلول سينك: تخصيص نظام ERPNext، هندسة شبكات Cisco وFortiGate، ومواءمة سير العمل مع الركائز الاستراتيجية الأربع.',
  },
  {
    route: 'process',
    title: 'آلية العمل | Sync | سينك — من الفوضى إلى نظام متزامن',
    description:
      'منهجية سينك في ثلاث خطوات واضحة: التحليل والتقييم، التنفيذ والربط الفني، والدعم المستدام في طرابلس، ليبيا.',
  },
  {
    route: 'about',
    title: 'من نحن | Sync | سينك — شريكك التقني في ليبيا',
    description:
      'تعرّف على سينك (Sync): فريق هندسي في طرابلس يجمع بين تخصيص ERPNext وبناء الشبكات المؤمنة وتنظيم سير العمل.',
  },
  {
    route: 'contact',
    title: 'تواصل معنا | Sync | سينك — احجز استشارة مجانية',
    description:
      'احجز استشارة مجانية لتنظيم سير عمل شركتك مع فريق سينك في طرابلس، ليبيا عبر النموذج أو واتساب أو info@sync.com.ly.',
  },
]

function escapeHtmlAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function escapeHtmlText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// Custom plugin: creates static per-route index.html files for SEO/GitHub Pages 200 responses
// and copies index.html → 404.html as SPA fallback.
function spaSeoPlugin() {
  return {
    name: 'spa-seo-prerender',
    closeBundle() {
      const outDir = resolve(rootDir, 'dist')
      const baseHtml = readFileSync(resolve(outDir, 'index.html'), 'utf-8')

      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))

      for (const meta of ROUTE_META) {
        const canonicalUrl = `https://sync.com.ly/${meta.route}`
        const safeTitle = escapeHtmlText(meta.title)
        const safeTitleAttr = escapeHtmlAttr(meta.title)
        const safeDescAttr = escapeHtmlAttr(meta.description)

        let routeHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta name="description"[\s\S]*?\/>/,
            `<meta name="description"\n    content="${safeDescAttr}" />`
          )
          .replace(
            /<link rel="canonical" href="https:\/\/sync\.com\.ly\/" \/>/,
            `<link rel="canonical" href="${canonicalUrl}" />`
          )
          .replace(
            /<link rel="alternate" hreflang="en" href="https:\/\/sync\.com\.ly\/\?lang=en" \/>/,
            `<link rel="alternate" hreflang="en" href="${canonicalUrl}?lang=en" />`
          )
          .replace(
            /<link rel="alternate" hreflang="ar-LY" href="https:\/\/sync\.com\.ly\/\?lang=ar" \/>/,
            `<link rel="alternate" hreflang="ar-LY" href="${canonicalUrl}?lang=ar" />`
          )
          .replace(
            /<link rel="alternate" hreflang="x-default" href="https:\/\/sync\.com\.ly\/" \/>/,
            `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*" \/>/,
            `<meta property="og:title" content="${safeTitleAttr}" />`
          )
          .replace(
            /<meta property="og:description"[\s\S]*?\/>/,
            `<meta property="og:description"\n    content="${safeDescAttr}" />`
          )
          .replace(
            /<meta property="og:url" content="https:\/\/sync\.com\.ly\/" \/>/,
            `<meta property="og:url" content="${canonicalUrl}" />`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*" \/>/,
            `<meta name="twitter:title" content="${safeTitleAttr}" />`
          )
          .replace(
            /<meta name="twitter:description"[\s\S]*?\/>/,
            `<meta name="twitter:description"\n    content="${safeDescAttr}" />`
          )

        const routeDir = resolve(outDir, meta.route)
        mkdirSync(routeDir, { recursive: true })
        writeFileSync(resolve(routeDir, 'index.html'), routeHtml, 'utf-8')
      }

      console.log('✔ 404.html and static SEO route HTML files created')
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    spaSeoPlugin(),
  ],
  base: '/',
})
