// Renders every route to static HTML after `vite build`, so each page
// is served with full content and meta tags (good for SEO and first paint).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const { render, pages } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)

const write = (route, url) => {
  const { html, head } = render(url)
  const out = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)
  const file = path.join(dist, route, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, out)
}

for (const p of pages) write(p.path, p.path)
// 404 page for static hosts (Cloudflare Pages / Netlify serve 404.html)
{
  const { html, head } = render('/__not-found__/')
  fs.writeFileSync(path.join(dist, '404.html'), template.replace('<!--app-head-->', head).replace('<!--app-html-->', html))
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>https://ultimatemusic.ae${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerendered ${pages.length} pages + 404.html + sitemap.xml`)
