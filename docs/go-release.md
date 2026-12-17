# 肥猫开发指南 · Go 发布版

源码在 personal-blog，生产环境只运行 Go。Nuxt 在构建机预渲染网站和公开索引。无需在服务器安装 Node、Go 或独立数据库。支持模块运行时使用内嵌 SQLite，参见下方部署差异。网站沿用 https://feimao2005.com 作为规范域名。

## 选择发布包

在目标 Linux 服务器运行 `uname -m`。x86_64 用 feimao-linux-amd64.tar.gz，aarch64 或 arm64 用 feimao-linux-arm64.tar.gz。用 SHA256SUMS 核对相应文件后，在非公开的空版本目录内解压。保留原站目录、证书和反向代理配置。程序和 public 目录必须属于同一版。

以下以 x86_64 为例。先确认回环地址的 3100 端口空闲，使用普通服务账号从新目录执行。

```sh
tar -xzf /path/to/feimao-linux-amd64.tar.gz
./feimao -web ./public -addr 127.0.0.1:3100
```

在另一个终端检查服务。

```sh
curl -f http://127.0.0.1:3100/healthz
curl -f 'http://127.0.0.1:3100/api/v1/studio/search?q=nginx'
curl -f 'http://127.0.0.1:3100/build/create?from=deploy' -o /dev/null
```

## 持续运行

先结束临时预览进程。可使用 systemd，下面以已有的非特权服务账号 feimao 和版本目录 /srv/feimao/current 为例。根据实际账号、路径和空闲端口调整。配置放在 /etc/systemd/system/feimao.service。

```ini
[Unit]
Description=Feimao website
After=network.target

[Service]
User=feimao
WorkingDirectory=/srv/feimao/current
ExecStart=/srv/feimao/current/feimao -addr 127.0.0.1:3100 -web ./public
Restart=on-failure
NoNewPrivileges=true
ProtectSystem=strict
PrivateTmp=true
TimeoutStopSec=15

[Install]
WantedBy=multi-user.target
```

首次配置使用 `systemctl daemon-reload`、`systemctl enable --now feimao`，再检查 `systemctl status feimao` 和健康接口。后续切换程序目录后要重启该服务。

## 反向代理与回滚

保留现有 Nginx 域名、HTTPS、重定向和证书续期配置。将站点页面、/_nuxt/、/_i18n/、/sitemap.xml、/robots.txt 与 /api/v1/studio/ 交给新进程。若原来 /api/v1/ 已代理到其他服务，给 /api/v1/studio/ 设置更具体的匹配，确保路径不被截断。不要覆盖其他业务的 API。示例仅为站点中需要合并的部分。

```nginx
location / {
    proxy_pass http://127.0.0.1:3100;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
}
location ^~ /api/v1/studio/ {
    proxy_pass http://127.0.0.1:3100;
    proxy_set_header Host $host;
}
```

先运行 nginx -t，成功后再重载。核对知识库搜索「画里寻物」、从部署阶段开始的四步路线、项目备份恢复、旧文章深链与站点地图。保留旧进程直至验收通过。若验收失败，将上游切回之前的端口，恢复原有规则并检查后重载。

## 后台路由

后台位于 `console/`，使用 Vue 3 和 Vue Router。菜单和页面映射由 `console/router.ts` 维护。工单详情使用 `/console/tickets/:id`，查询内容需要管理员会话。主站继续使用 Nuxt。

运行 `npm run build:go` 会依次构建主站、后台和 Go 发行包。独立执行 `npm run build:console` 只生成后台静态资源。Nginx 在后台域名上将 `/console` 和 `/console/` 下的请求转发到 Go。新增后台地址时同步检查 `backend/support.go` 的 consolePage 和刷新测试。回退旧版本时恢复原后台 Nginx 配置。

## 数据边界

- 搜索关键词、类型和起点作为 GET 查询参数发送，代理访问日志可能保留这些参数。后端没有用户账号、云同步或内容管理数据库。
- 项目名、进度、工具表单和备注保存在浏览器或页面内。请定期导出备份，切换 www 与裸域名会使用不同的本地存储。
- 文章、案例和路线由源码维护。修改后重新构建，不依赖 personal-go。旧版 Node 与静态包不包含 Go 接口。

## 本地重建和验证

在 personal-blog 根目录使用 Node 22、Go 1.25+、bash、tar 和 shasum。执行 npm ci、npm run typecheck 和 npm run build:go，发布包输出到 artifacts/go/。使用本机开发版预览时，在 backend 目录运行 `go run . -web ../.output/public -addr 127.0.0.1:4746`。从仓库根目录运行 `TEST_GO=1 PREVIEW_URL=http://127.0.0.1:4746 node scripts/verify-studio.mjs`，非 macOS 环境通过 CHROME_BIN 指定浏览器路径。

## 肥猫技术支持发布差异

当前支持模块独立运行在 feimao-studio.service，监听 127.0.0.1:3101。主站和 console.feimao2005.com 共用该进程。旧 3100 服务仅保留作回退。以 systemd 当前单元为准，不能只按上面的纯网站示例覆盖服务。SUPPORT_LOCAL=1 只用于临时本地测试，生产环境不得设置。SUPPORT_DIR 指向独立状态目录，SUPPORT_KEY 为 32 字节随机值的十六进制表示，CONSOLE_HASH 为随机管理员登录密钥的 SHA-256 十六进制摘要。首次安装默认停收，后台登录后调整。

- POST /api/v1/support/ 下的接口要求同源、JSON 与 X-Feimao 请求头。管理路径只允许 console 域名。登录会话限时一小时，重启将注销。用户须保存查询码，工单编号不能代替查询码。
- 升级前先运行 systemctl start feimao-support-backup.service，确认备份成功。发行包之外保留 /etc/feimao-web/support.env、/var/lib/feimao-support 和 /var/backups/feimao-support。备份不含解密材料。不要单独复制正在写入的 SQLite 主文件。恢复时先停止写入，在独立目录恢复、验证完整性和解密，并逐笔核对付款，再切换服务。勿用旧库覆盖新数据。
- 恢复旧站时保留 /support、/api/v1/support/、/console 和新版哈希资源的访问。优先回退到兼容工单的版本。旧版只可用于公共页面应急。若支持服务不可用，暂停接单并保留联系邮箱。
- 站长在服务设置里控制模式与时段。开启意向不代表允许收款。人工报价前核实服务主体和渠道、服务范围、退款与违约约定，填写条款。付款声明只表示待核款。核对真实渠道并手动登记，不接入任何自动扣款或退款。每日名额按约定交付日计，时区为北京时间。每周新工单额度从北京时间周一零点起计算。管理员在工单详情确认释放后，该单不再占用本周名额，释放不可撤销，不影响工单状态、对话、交易、每日交付额度或防滥用限制。
- 每日独立 IP 由服务端按北京时间去重，按页汇总的浏览量独立累计。仅信任本机反向代理覆盖写入的 X-Real-IP。后台访问统计可按日期查看今天及前六天的加密 IP 和最后访问时间。过期明细由启动和定时维护清理，汇总保留。备份按轮换周期过期，代理访问日志单独管理。
- 隐私与安全维护：禁止打印原始请求、Cookie、查询码或管理员密钥。联系方式和正文加密保存。结案后按 30 / 90 天周期清理，备份按轮换周期过期，交易证据另行处理。轮换管理员密钥时替换摘要并重启，不要修改数据加密密钥。站长接到数据请求需先核实身份。
- 回归命令：在 backend 中 go test ./...、go vet ./...、go build -o ../artifacts/support-local .。回到根目录运行 npm run typecheck、npm run build:go 和 node scripts/verify-support.mjs。后者自行创建隔离数据库，仅操作回环地址。
