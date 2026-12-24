// IndexNow: tells Bing (and through it ChatGPT search, Copilot, DuckDuckGo),
// Yandex, Seznam and Naver which URLs changed, right after each deploy.
// Google does not use IndexNow; it reads the sitemap (see gsc-sync.mjs).
//
// Sends every sitemap URL whose <lastmod> is within the last INDEXNOW_DAYS
// days (default 3). lastmod only moves when a page's content changes
// (src/seo/lastmod.json), so unchanged pages are not re-sent.
// INDEXNOW_DAYS=all sends every URL. DRY_RUN=1 prints without sending.
// The key file public/<KEY>.txt must stay on the site.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const HOST = 'alphamediassist.com'
const KEY = 'c89d9636854147c59b95ff08cb40c0e8'
const days = process.env.INDEXNOW_DAYS || '3'
const dry = process.env.DRY_RUN === '1'

if (!fs.existsSync(path.join(root, 'public', `${KEY}.txt`))) {
  console.log('IndexNow key file missing from public/: skipping.')
  process.exit(0)
}

const xml = fs.readFileSync(path.join(root, 'dist', 'sitemap.xml'), 'utf8')
const entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => ({ loc: m[1], lastmod: m[2] }))
const cutoff = days === 'all' ? '' : new Date(Date.now() - Number(days) * 86400000).toISOString().slice(0, 10)
const urls = entries.filter((e) => days === 'all' || e.lastmod >= cutoff).map((e) => e.loc)

console.log(`IndexNow: ${urls.length} of ${entries.length} sitemap URLs (${days === 'all' ? 'all' : `lastmod >= ${cutoff}`})`)
urls.forEach((u) => console.log(`  ${u}`))
if (!urls.length || dry) process.exit(0)

// One request per 10,000 URLs (the protocol limit).
for (let i = 0; i < urls.length; i += 10000) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) }),
  })
  // 200 = accepted, 202 = accepted (key check pending). 4xx explains the problem.
  console.log(`IndexNow response: HTTP ${res.status} ${await res.text().catch(() => '')}`.trim())
  if (res.status >= 400) process.exitCode = 1
}
