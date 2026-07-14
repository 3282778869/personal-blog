# 肥猫 · 前端工程与产品实践

Nuxt 3 SSR frontend portfolio with real project experience, GSAP motion, multilingual content, and responsive interaction design.

## Tech Stack

- Nuxt 3 SSR
- Vue 3 + TypeScript
- GSAP + ScrollTrigger
- Nitro prerender and compressed public assets
- Responsive CSS for desktop and mobile

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

Default local URL: `http://localhost:3000`

## Production Deploy

Build Nuxt first, then run the generated Nitro server with PM2:

```bash
npm ci
npm run build
npm run pm2:start
pm2 save
```

Update an existing PM2 process after pulling new code:

```bash
npm ci
npm run deploy:pm2
pm2 save
```

PM2 helpers:

```bash
npm run pm2:logs
npm run pm2:restart
npm run pm2:stop
```

## 百度 SEO

生产环境配置站点正式域名：

```bash
NUXT_PUBLIC_SITE_URL=https://your-domain.com
```

项目已在全局页面头部配置百度站点验证码。部署后可访问 `/robots.txt` 和 `/sitemap.xml`，在百度搜索资源平台完成站点验证后，提交 `https://your-domain.com/sitemap.xml`。
