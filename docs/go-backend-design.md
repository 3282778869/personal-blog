# 个人博客动态内容后端设计文档

## 1. 项目现状

当前项目是一个基于 Nuxt 3 SSR、Vue 3 和 TypeScript 的个人技术博客。以下三块栏目目前均由前端静态数据驱动：

| 栏目 | 当前数据来源 | 主要问题 |
| --- | --- | --- |
| 前端实践与技术判断 | `data/portfolio-content.ts` | 发布文章需要修改代码并重新构建 |
| 技术雷达 | `i18n/i18n.config.ts` | 状态、来源和排序无法动态维护 |
| 工具箱 | `pages/tools.vue` | 工具增删和分类调整需要修改页面 |
| Sitemap | Nuxt 服务端直接导入静态文章 | 新内容无法在发布后自动进入站点地图 |

后端建设的核心目标是将这三类业务内容从前端源码中抽离，为 Nuxt SSR 提供稳定、动态、可管理的内容 API，同时保持现有页面路由和 SEO 结构。

## 2. 建设目标

后端需要支持：

1. 动态发布、编辑、下线“前端实践与技术判断”文章。
2. 管理技术雷达的 Adopt、Evaluate、Track、Hold 状态。
3. 管理工具箱的分类、标签、链接、推荐状态和排序。
4. 为 Nuxt SSR 提供公开、稳定、可缓存的 API。
5. 保持现有 `/posts/{slug}` 等公开 URL 不变。
6. 自动提供 Sitemap 所需的已发布内容。
7. 提供单管理员内容管理能力。

首期暂不建设：

- 用户注册和评论系统。
- 多租户和复杂 RBAC。
- 微服务。
- Elasticsearch。
- Redis 强依赖。
- 完整媒体资源管理系统。

本项目属于个人内容站，推荐优先采用低运维成本的模块化单体架构。

## 3. 技术方案

### 3.1 技术栈

| 层级 | 推荐方案 |
| --- | --- |
| 开发语言 | Go 1.24+ |
| HTTP 路由 | `chi` |
| 数据库 | MySQL 8.4 LTS |
| 数据访问 | `database/sql` + `sqlc` |
| MySQL 驱动 | `github.com/go-sql-driver/mysql` |
| 数据迁移 | `golang-migrate` |
| 参数校验 | `go-playground/validator` |
| 日志 | Go `slog`，JSON 格式 |
| 密码存储 | Argon2id |
| 管理员认证 | 服务端 Session + HttpOnly Cookie |
| API 文档 | OpenAPI 3.1 |
| 部署 | Docker Compose 或 systemd |
| 反向代理 | Nginx 或 Caddy |

不建议首期引入大型 ORM。`chi + database/sql + sqlc` 能保持查询明确、结构简单，并方便控制分页与索引。

### 3.2 部署结构

```text
浏览器
   │
   ▼
Nginx / Caddy
   ├── /              → Nuxt SSR
   ├── /api/v1/*      → Go 公开 API
   └── /admin/api/*   → Go 管理 API
                          │
                          ▼
                     MySQL 8.4
```

建议 Nuxt 与 Go API 使用同一个域名，通过 `/api` 路径转发，减少跨域、Cookie 和 SEO 集成成本。

## 4. 后端模块划分

```text
internal/
├── article        # 前端实践与技术判断
├── radar          # 技术雷达
├── toolbox        # 工具箱
├── taxonomy       # 分类与标签
├── admin          # 管理员与认证
├── sitemap        # 站点地图
├── platform
│   ├── config
│   ├── database
│   ├── http
│   └── logging
└── shared
```

三个内容模块共享分类、标签、日志等基础能力，但业务写入逻辑保持独立。

## 5. MySQL 基础约定

数据库统一使用：

```sql
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_0900_ai_ci
```

连接参数建议：

```text
charset=utf8mb4
parseTime=true
loc=UTC
collation=utf8mb4_0900_ai_ci
```

其他约定：

- 数据库和 Go 服务统一使用 UTC。
- 时间字段使用 `DATETIME(3)`。
- 主键使用 `BIGINT UNSIGNED AUTO_INCREMENT`。
- 布尔值使用 `TINYINT(1)`。
- 内容块和功能点使用 MySQL `JSON`。
- 状态字段使用 `VARCHAR`，不使用 MySQL `ENUM`，便于后续扩展。
- 默认事务隔离级别建议使用 `READ COMMITTED`。

slug 建议使用 ASCII 大小写敏感排序规则：

```sql
slug VARCHAR(160)
  CHARACTER SET ascii
  COLLATE ascii_bin
  NOT NULL
```

这样可以避免 `/posts/vue` 和 `/posts/Vue` 被当成相同或混乱的地址。

## 6. 数据模型

### 6.1 文章分类 `article_categories`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | BIGINT UNSIGNED | 主键 |
| slug | VARCHAR(80) | 分类唯一标识 |
| name | VARCHAR(80) | 展示名称 |
| description | VARCHAR(300) | 分类说明 |
| sort_order | INT | 排序值 |
| enabled | TINYINT(1) | 是否启用 |
| created_at | DATETIME(3) | 创建时间 |
| updated_at | DATETIME(3) | 更新时间 |

初始分类建议迁移为：

- `foundation`：基础原理。
- `engineering`：工程实践。
- `experience`：体验优化。

当前项目通过文章 slug 推导分类，动态化后分类必须作为显式数据保存。

### 6.2 文章 `articles`

对应“前端实践与技术判断”。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | BIGINT UNSIGNED | 主键 |
| slug | VARCHAR(160) | URL 标识，全局唯一 |
| title | VARCHAR(200) | 标题 |
| description | VARCHAR(500) | 卡片摘要和 SEO 描述 |
| lead | TEXT | 文章导语 |
| category_id | BIGINT UNSIGNED | 文章分类 |
| read_time_minutes | SMALLINT UNSIGNED | 阅读时长 |
| cover_url | TEXT | 可选封面地址 |
| content | JSON | 正文内容块 |
| seo_title | VARCHAR(200) | 可选 SEO 标题 |
| seo_description | VARCHAR(500) | 可选 SEO 描述 |
| status | VARCHAR(20) | draft/published/archived |
| featured | TINYINT(1) | 是否首页推荐 |
| sort_order | INT | 人工排序 |
| published_at | DATETIME(3) | 发布时间 |
| created_at | DATETIME(3) | 创建时间 |
| updated_at | DATETIME(3) | 更新时间 |

当前文章包含“小白解释、问题原因、解决方案、代码示例、术语”等多种结构，因此正文建议采用受约束的内容块，而不是只保存一段 HTML。

示例：

```json
[
  {
    "type": "intro",
    "plain": "性能优化就是让内容更快出现。",
    "scenario": "页面慢可能是图片太大，也可能是脚本执行太久。"
  },
  {
    "type": "problem_solution",
    "question": "页面很慢，应该先优化什么？",
    "cause": "没有测量就开始优化。",
    "solutions": ["检查网络资源", "定位长任务", "复测结果"]
  },
  {
    "type": "section",
    "title": "先测量再修改",
    "paragraphs": ["使用 Network 和 Performance 确认瓶颈。"],
    "points": ["建立基线", "一次修改一类问题"]
  },
  {
    "type": "code",
    "language": "typescript",
    "label": "请求示例",
    "code": "const data = await $fetch('/api/v1/articles')"
  }
]
```

Go 后端写入时必须校验内容块的 `type` 和必填字段，不能接受完全无约束的 JSON。

### 6.3 技术雷达 `radar_items`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | BIGINT UNSIGNED | 主键 |
| slug | VARCHAR(160) | 唯一标识 |
| title | VARCHAR(200) | 技术主题 |
| summary | TEXT | 技术判断说明 |
| ring | VARCHAR(20) | adopt/evaluate/track/hold |
| area | VARCHAR(40) | framework/build/language/web-platform 等 |
| source_name | VARCHAR(120) | 来源名称 |
| source_url | TEXT | 官方来源地址 |
| source_published_at | DATE | 来源发布日期，可选 |
| review_due_at | DATE | 下次复核日期 |
| status | VARCHAR(20) | draft/published/archived |
| sort_order | INT | 排序值 |
| published_at | DATETIME(3) | 发布时间 |
| created_at | DATETIME(3) | 创建时间 |
| updated_at | DATETIME(3) | 更新时间 |

雷达状态定义：

| 状态 | 含义 |
| --- | --- |
| Adopt | 已适合正式采用 |
| Evaluate | 值得小范围试点 |
| Track | 持续观察，不急于接入 |
| Hold | 当前不建议采用或扩大使用 |

技术判断具有时效性。超过 `review_due_at` 后，管理端应提示复核，但不应自动改变雷达状态。

### 6.4 标签 `tags`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | BIGINT UNSIGNED | 主键 |
| slug | VARCHAR(80) | 唯一标识 |
| name | VARCHAR(80) | 标签名称 |
| created_at | DATETIME(3) | 创建时间 |

关联表：

- `article_tags(article_id, tag_id)`。
- `radar_item_tags(radar_item_id, tag_id)`。
- `tool_tags(tool_id, tag_id)`。

### 6.5 工具分类 `tool_categories`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | BIGINT UNSIGNED | 主键 |
| slug | VARCHAR(80) | 分类标识 |
| name | VARCHAR(80) | 分类名称 |
| description | VARCHAR(300) | 分类说明 |
| accent | VARCHAR(30) | 前端展示色标识 |
| sort_order | INT | 排序值 |
| enabled | TINYINT(1) | 是否启用 |
| created_at | DATETIME(3) | 创建时间 |
| updated_at | DATETIME(3) | 更新时间 |

可以从当前页面迁移以下分类：网络检测、域名信息、数据处理、开发调试、前端兼容、安全检测、网络信息。

### 6.6 工具 `tools`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | BIGINT UNSIGNED | 主键 |
| slug | VARCHAR(160) | 唯一标识 |
| category_id | BIGINT UNSIGNED | 工具分类 |
| title | VARCHAR(160) | 工具名称 |
| description | VARCHAR(500) | 工具说明 |
| target_url | TEXT | 外部工具链接 |
| display_url | VARCHAR(200) | 页面展示地址 |
| features | JSON | 功能点字符串数组 |
| accent | VARCHAR(30) | 卡片颜色标识 |
| status | VARCHAR(20) | draft/published/archived |
| featured | TINYINT(1) | 是否推荐 |
| sort_order | INT | 排序值 |
| last_checked_at | DATETIME(3) | 最近人工检查时间 |
| published_at | DATETIME(3) | 发布时间 |
| created_at | DATETIME(3) | 创建时间 |
| updated_at | DATETIME(3) | 更新时间 |

首期不建议由后端主动访问第三方地址进行可用性检查，避免引入 SSRF 风险和定时任务维护成本。保留 `last_checked_at` 供管理员人工确认即可。

## 7. 公开 API

统一前缀：

```text
/api/v1
```

统一成功响应：

```json
{
  "data": {},
  "meta": {},
  "request_id": "01J..."
}
```

统一错误响应：

```json
{
  "error": {
    "code": "ARTICLE_NOT_FOUND",
    "message": "文章不存在"
  },
  "request_id": "01J..."
}
```

### 7.1 文章接口

```http
GET /api/v1/articles
GET /api/v1/articles/{slug}
GET /api/v1/article-categories
```

列表参数：

```text
category=engineering
tag=nuxt
featured=true
page=1
page_size=12
sort=published_at_desc
```

文章列表只返回卡片字段，不返回完整正文：

```json
{
  "data": [
    {
      "slug": "nuxt-ssr-data",
      "title": "Nuxt SSR 数据请求的边界",
      "description": "区分服务端数据、客户端登录态和浏览器逻辑。",
      "category": {
        "slug": "engineering",
        "name": "工程实践"
      },
      "read_time_minutes": 9,
      "published_at": "2026-07-12T08:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "page_size": 12,
    "total": 12
  }
}
```

### 7.2 技术雷达接口

```http
GET /api/v1/radar
GET /api/v1/radar/{slug}
```

支持参数：

```text
ring=adopt
area=framework
tag=vue
page=1
page_size=20
```

示例响应：

```json
{
  "slug": "vue-3-5",
  "title": "Vue 3.5 的组合式体验补强",
  "summary": "大型组件和 SSR 页面更容易维护。",
  "ring": "adopt",
  "ring_label": "Adopt",
  "area": "framework",
  "tags": ["Vue 3.5", "DX", "SSR"],
  "source": {
    "name": "Vue Blog",
    "url": "https://blog.vuejs.org/posts/vue-3-5"
  },
  "published_at": "2026-07-12T08:00:00Z"
}
```

### 7.3 工具箱接口

```http
GET /api/v1/tools
GET /api/v1/tool-categories
```

支持参数：

```text
category=network-check
tag=https
featured=true
q=JSON
```

当前工具箱没有独立详情页面，首期不需要提供工具详情接口。

### 7.4 首页聚合接口

```http
GET /api/v1/home
```

该接口可以一次返回：

- 首页文章列表。
- 文章分类。
- 推荐技术雷达条目。
- 推荐工具。
- 栏目统计。

首页聚合接口只提供固定数量的数据，不能替代各栏目的完整列表 API。

### 7.5 Sitemap

推荐由 Go 后端直接提供：

```http
GET /sitemap.xml
```

只包含满足以下条件的内容：

- `status = 'published'`。
- `published_at <= UTC_TIMESTAMP(3)`。
- 内容未归档。

文章发布后无需重新构建前端即可进入 Sitemap。

## 8. 管理 API

统一前缀：

```text
/admin/api/v1
```

主要接口：

```http
POST   /auth/login
POST   /auth/logout
GET    /auth/session

GET    /articles
POST   /articles
GET    /articles/{id}
PUT    /articles/{id}
POST   /articles/{id}/publish
POST   /articles/{id}/unpublish
DELETE /articles/{id}

GET    /radar-items
POST   /radar-items
PUT    /radar-items/{id}
POST   /radar-items/{id}/publish
POST   /radar-items/{id}/unpublish
DELETE /radar-items/{id}

GET    /tools
POST   /tools
PUT    /tools/{id}
POST   /tools/{id}/publish
POST   /tools/{id}/unpublish
DELETE /tools/{id}

GET    /categories
POST   /categories
PUT    /categories/{id}

GET    /tags
POST   /tags
```

内容状态流：

```text
draft → published → archived
  ▲          │
  └──────────┘
     下线修改
```

发布前必须校验：

- slug 唯一。
- 标题和摘要完整。
- 文章至少包含一个正文内容块。
- 分类处于启用状态。
- 外部链接使用合法的 HTTP 或 HTTPS 协议。
- 技术雷达包含可信来源名称和地址。
- 发布时间存在，或由发布操作自动生成。

## 9. 安全要求

1. 管理 API 使用服务端 Session，不将管理员凭证保存在 localStorage。
2. Cookie 设置 `HttpOnly`、`Secure` 和 `SameSite=Lax`。
3. 登录接口增加 IP 和账号维度限流。
4. 密码使用 Argon2id，不保存明文或可逆密文。
5. 管理写接口检查 CSRF Token。
6. 外部链接只允许 `http` 和 `https`。
7. 文章使用受控内容块输出，禁止直接保存未经清洗的任意 HTML。
8. 数据库账号只授予业务库所需权限。
9. 日志不得记录密码、Session ID 和完整 Cookie。
10. 每个请求生成 `request_id`，方便排查 Nuxt SSR 与 Go API 的调用链。

## 10. 索引、分页与缓存

### 10.1 核心索引

```sql
CREATE UNIQUE INDEX uk_articles_slug
  ON articles (slug);

CREATE INDEX idx_articles_publish
  ON articles (status, published_at DESC);

CREATE INDEX idx_articles_category_publish
  ON articles (category_id, status, published_at DESC);

CREATE INDEX idx_articles_cursor
  ON articles (status, published_at DESC, id DESC);

CREATE UNIQUE INDEX uk_radar_items_slug
  ON radar_items (slug);

CREATE INDEX idx_radar_status_ring_sort
  ON radar_items (status, ring, sort_order);

CREATE UNIQUE INDEX uk_tools_slug
  ON tools (slug);

CREATE INDEX idx_tools_category_sort
  ON tools (status, category_id, sort_order);

CREATE UNIQUE INDEX uk_tags_slug
  ON tags (slug);
```

### 10.2 分页

内容量较小时使用：

```sql
LIMIT ? OFFSET ?
```

内容量增加后改为游标分页：

```sql
SELECT *
FROM articles
WHERE status = 'published'
  AND (
    published_at < ?
    OR (published_at = ? AND id < ?)
  )
ORDER BY published_at DESC, id DESC
LIMIT ?;
```

### 10.3 HTTP 缓存

首期不需要 Redis。公开接口建议返回：

```http
Cache-Control: public, max-age=60, stale-while-revalidate=300
ETag: "内容版本"
```

文章详情可以缓存 5 至 10 分钟。编辑、发布或下线后通过 `updated_at` 改变 ETag，使旧缓存失效。

## 11. 与当前 Nuxt 项目的衔接

后续前端接入时需要：

1. 首页文章列表在 SSR 阶段请求 `/api/v1/articles`。
2. `/posts/{slug}` 请求文章详情，保持现有路由不变。
3. 技术雷达从 i18n 静态数组切换到 `/api/v1/radar`。
4. 工具箱从页面常量切换到 `/api/v1/tools`。
5. i18n 继续保存栏目标题、按钮等界面文案，不再保存业务内容。
6. 当前根据 slug 推导文章分类的逻辑改为使用后端分类字段。
7. 当前首页配置了预渲染；如需发布后立即生效，首页应使用 SSR 或短周期页面缓存。
8. 当前 Sitemap 直接导入静态文章，动态化后改由 Go 后端生成。

公开 API 字段需要保持稳定。新增字段应尽量向后兼容，删除或重命名字段时发布新版本 API。

## 12. 数据迁移方案

首次上线执行一次性数据导入：

1. 将 `data/portfolio-content.ts` 中的现有文章导入 `articles`。
2. 将当前 slug 分类集合转换为显式文章分类。
3. 将 guide、problem solution、sections 和 code 转换为内容块 JSON。
4. 将 i18n 中现有技术雷达记录导入 `radar_items`。
5. 将 `pages/tools.vue` 中的现有工具导入工具箱。
6. 校验所有现有 `/posts/{slug}` URL 保持不变。
7. 对比迁移前后的文章、雷达和工具数量。
8. 后端正式启用后，前端静态数据保留至回滚窗口结束。

## 13. 推荐实施顺序

### 第一阶段：动态只读内容

- 建立 MySQL 表结构和迁移脚本。
- 实现三块公开只读 API。
- 导入当前静态内容。
- 实现 Sitemap。
- 加入健康检查、结构化日志和部署配置。

### 第二阶段：内容管理

- 管理员登录和 Session。
- 文章、雷达、工具的增删改和发布。
- 分类、标签和排序管理。
- 草稿预览。

### 第三阶段：维护能力

- 外部工具链接人工检查提醒。
- 技术雷达复核日期提醒。
- 内容修订历史。
- 搜索或轻量访问统计。

## 14. 最终结论

推荐采用以下组合：

```text
Go 1.24+
chi
database/sql
go-sql-driver/mysql
sqlc
golang-migrate
MySQL 8.4 LTS
```

整体架构采用“Go 模块化单体 + MySQL + 同域 `/api`”。该方案能够让“前端实践与技术判断”“技术雷达”“工具箱”真正动态化，同时保留当前 Nuxt SSR、公开路由和 SEO 结构，并避免为个人博客引入不必要的分布式复杂度。
