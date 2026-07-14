import { posts, skills } from '~/data/portfolio-content'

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
  const staticPages: SitemapEntry[] = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/projects', changefreq: 'monthly', priority: '0.8' },
    { path: '/tools', changefreq: 'monthly', priority: '0.8' },
    { path: '/tech-radar', changefreq: 'monthly', priority: '0.7' }
  ]
  const postPages: SitemapEntry[] = posts.map(post => ({
    path: `/posts/${post.slug}`,
    lastmod: post.date,
    changefreq: 'monthly',
    priority: '0.8'
  }))
  const skillPages: SitemapEntry[] = skills.map(skill => ({
    path: `/skills/${skill.slug}`,
    changefreq: 'monthly',
    priority: '0.7'
  }))
  const urls = [...staticPages, ...postPages, ...skillPages]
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
