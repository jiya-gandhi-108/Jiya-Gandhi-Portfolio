import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const SITE = 'https://jiya-gandhi-portfolio.vercel.app'

// Link previews (Instagram, WhatsApp) don't run JavaScript, so /reel/outreach-setup gets its own copy of index.html
// with its own title and description. The app inside it is the same.
const guidePreview = () => ({
  name: 'guide-preview',
  apply: 'build',
  closeBundle() {
    const title = 'The prompt that finds my clients | Jiya Gandhi'
    const desc = 'The full setup guide and copy-paste prompt for running client outreach with a Claude scheduled task.'
    const html = readFileSync('dist/index.html', 'utf8')
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`)
      .replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE}/videos/outreach-reel.jpg`)
    mkdirSync('dist/reel/outreach-setup', { recursive: true })
    writeFileSync('dist/reel/outreach-setup/index.html', html)
  },
})

export default defineConfig({
  plugins: [react(), guidePreview()],
})
