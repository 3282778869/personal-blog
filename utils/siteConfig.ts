export function siteConfig(host: string, mode: string, root: string, port: string) {
  const domain = host.trim().toLowerCase()
  const labels = domain.split('.')
  if (domain.length > 253 || labels.length < 2 || !/[a-z]/.test(labels.at(-1)!)
    || labels.some(label => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) {
    return { error: '请输入完整的 ASCII 域名，不含协议、路径或端口。' }
  }
  const proxy = mode === 'proxy'
  if (proxy && (!/^[1-9]\d{0,4}$/.test(port) || Number(port) > 65535 || port === '80')) {
    return { error: '请输入 1–65535 的应用端口，避开本站监听的 80 端口。' }
  }
  if (!proxy && !/^\/(?:var\/www|srv)\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(root)) {
    return { error: '请使用 /var/www/ 或 /srv/ 下的目录，仅限字母、数字、短横线和下划线。' }
  }
  const body = proxy ? `location / {
        proxy_pass http://127.0.0.1:${port};
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
    }` : `root ${root};
    index index.html;

    location / {
        try_files $uri $uri/ ${mode === 'spa' ? '/index.html' : '=404'};
    }`
  return { content: `server {
    listen 80;
    server_name ${domain};
    ${body}
}
` }
}
