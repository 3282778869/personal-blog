import {directory} from '~/data/navigation'

type SitemapEntry = {
  path: string
  lastmod?: string
  changefreq: 'weekly' | 'monthly'
  priority: string
}

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, character => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;'
  })[character]!)
}

export default defineEventHandler((event) => {
  const configuredUrl = useRuntimeConfig(event).public.siteUrl
  const origin = (configuredUrl || getRequestURL(event).origin).replace(/\/$/, '')
  const entries:SitemapEntry[]=directory.filter(d=>!d.hidden).map(d=>({
    path:d.path,lastmod:d.date,changefreq:d.parent==='/'?'weekly':'monthly',
    priority:d.path==='/'?'1.0':d.parent==='/'?'0.9':'0.8'
  }))
  const urls=entries
    .map(item => [
      '  <url>',
      `    <loc>${escapeXml(`${origin}${item.path === '/' ? '' : item.path}`)}</loc>`,
      ...(item.lastmod ? [`    <lastmod>${item.lastmod}</lastmod>`] : []),
      `    <changefreq>${item.changefreq}</changefreq>`,
      `    <priority>${item.priority}</priority>`,
      '  </url>'
    ].join('\n'))
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
