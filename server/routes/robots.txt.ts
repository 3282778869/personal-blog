export default defineEventHandler((event) => {
  const configuredUrl = useRuntimeConfig(event).public.siteUrl
  const origin = configuredUrl ? configuredUrl.replace(/\/$/, '') : getRequestURL(event).origin

  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return [
    '# Baidu search crawler',
    'User-agent: Baiduspider',
    'Allow: /',
    '',
    '# Baidu image crawler',
    'User-agent: Baiduspider-image',
    'Allow: /images/',
    'Allow: /favicon.ico',
    'Allow: /favicon.svg',
    '',
    '# Other search engines',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    ''
  ].join('\n')
})
