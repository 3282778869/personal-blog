// Read combined Nginx logs from stdin, keeping only aggregate counts of known routes.
import { createInterface } from 'node:readline'
import { readFileSync } from 'node:fs'

const xml = readFileSync(new URL('../.output/public/sitemap.xml', import.meta.url), 'utf8')
const paths = new Map([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => [new URL(m[1]).pathname, 0]))
paths.set('/workspace', 0)
for await (const line of createInterface({ input: process.stdin })) {
  const match = line.match(/"GET (\/[^\s?"]*)(?:\?[^\s"]*)? HTTP\/[\d.]+" (?:200|304) /)
  if (!match) continue
  const path = match[1].replace(/\/$/, '') || '/'
  if (paths.has(path)) paths.set(path, paths.get(path) + 1)
}
for (const [path, visits] of [...paths].sort((a, b) => b[1] - a[1])) {
  if (visits) console.log(visits, path)
}
