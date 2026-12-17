# 肥猫开发指南 V2 发布与回滚

两个包任选一个。沿用仓库现有的 Node + PM2 部署时优先选 feimao-node.tar.gz。只提供静态托管时选 feimao-static.zip。构建使用 Node 22.22.3。新增功能不依赖 Go、数据库或在线 AI 接口。

## 发布前

1. 在服务器新建空的版本目录，保留原站文件、运行配置和上一版入口。不要直接解压到旧目录。
2. 用 sha256sum 对照 SHA256SUMS 中所选文件的校验值。确认现有域名、站点根目录、上游端口、证书、跳转、缓存和备案展示要求。
3. 确认使用统一访问域名。站点地图与 canonical 使用 https://feimao2005.com，www 与裸域名的浏览器存储相互独立。若已有用户在另一域名建立项目，先导出再切换。
4. 两个包都不含生产凭据。保留服务器当前使用的环境变量和证书。

## Node + PM2

在空版本目录中解压，保留隐藏的 .output 目录和内部符号链接。无需 npm install。先用空闲的本地端口预览。

```sh
tar -xzf /path/to/feimao-node.tar.gz
HOST=127.0.0.1 PORT=4739 node .output/server/index.mjs
```

在另一个终端请求 http://127.0.0.1:4739/ 和 /cases/painting，验证后退出预览。ecosystem.config.cjs 的默认进程名为 frontend-portfolio，默认端口为 3000，监听 127.0.0.1。

- 首次上线且确认端口未使用时，可在版本目录运行 pm2 start ecosystem.config.cjs --env production。
- 已有 PM2 服务时，先核对 pm2 describe frontend-portfolio 的脚本路径和工作目录。建议为新版本分配独立进程名和空闲端口，在新目录启动并验证，再切换现有站点的上游指向。仅按旧进程名 reload 可能仍运行旧目录。
- 保留已有 HTTPS、域名与其他服务规则。修改 Nginx 后先执行 nginx -t，通过再重载。确认正式域名可用后再停旧实例。不要把整个 Node 包作为公开目录。

## 静态托管

解压 feimao-static.zip，指定包含 index.html、_nuxt、_i18n、sitemap.xml 的目录为站点根目录，保留所有下划线开头的目录。建议在已有站点配置中按以下方式匹配文件，避免不存在的页面全部返回首页。

```nginx
index index.html;
location / {
    try_files $uri/index.html $uri =404;
}
```

如站点已有 location /，先合并规则。静态包内旧路径有 HTML 跳转页，需要 HTTP 状态码时在托管层设置 /development-process 到 /、/learning-guide/frontend 到 /learning-guide/vue3 的 301 跳转，以及 /projects 到 /cases、/frontend-playbook 到 /tools 的 302 跳转。HTML 和 _payload.json 应及时重新验证，带内容哈希的脚本可长期缓存。

## 验收与回滚

- 检查首页、/build/create?from=deploy、/workspace、/tools/nginx、/cases/painting、/learning-guide/go、/sitemap.xml 和 /robots.txt。
- 创建临时项目，勾选任务、填写备注并刷新。导出后再导入，检查项目副本；清单按当前项目独立保存。测试下载配置和旧文章深链。
- 如果出现持续错误、数据无法恢复或部署后白屏，切回上一个站点目录或上游，检查配置并重载，重新验证首页和关键路径。保留用户浏览器数据，不要清理本地存储。
- 统计仅含浏览器本机的访问天数、项目数量和工具文件下载次数。Node 包另附 scripts/summarize-access.mjs，可从版本目录运行 node scripts/summarize-access.mjs < /path/to/access.log。脚本只输出已知路由的 GET 成功请求数，忽略查询参数。缓存、预取、客户端导航和爬虫会影响计数，无法据此识别独立访客、回访率或任务完成率。
- 在源码仓库运行 npm run typecheck 和 npm run build。启动本地预览后执行 PREVIEW_URL=http://127.0.0.1:4739 node scripts/verify-studio.mjs 回归。非 macOS 环境需用 CHROME_BIN 指向本机 Chromium。
