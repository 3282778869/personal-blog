export default defineEventHandler((event) => {
  const configuredUrl = useRuntimeConfig(event).public.siteUrl
  const origin = configuredUrl ? configuredUrl.replace(/\/$/, '') : getRequestURL(event).origin

  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return [
    'User-agent: Baiduspider',
    'Allow: /',
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /_nuxt/',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    ''
  ].join('\n')
})
