<template>
  <StudioPage label="项目案例 / 网站" title="肥猫开发指南" intro="从阅读开发流程，到带着自己的项目一步步上线。">
    <article class="fm-panel story">
      <h2>把一篇指南变成一次行动</h2>
      <p>原来的首页按七个阶段展示团队如何开发软件。但如果你已经在本地跑通了代码，下一步可能只是把应用放到服务器。于是我们保留原来的流程图，另外拆出十项个人任务，允许从「本地验收」直接开始。</p>
      <NuxtLink class="fm-link" to="/build/create?from=test">试试从本地验收开始 →</NuxtLink>
      <h2>公开页面与个人记录分开</h2>
      <p>Nuxt 3 和 Vue 3 负责页面。文章、任务和工具目录随代码构建，公开页面可预渲染。页面加载后才读取浏览器记录，项目名称和备注不会写入公开的 HTML。代价是换浏览器或切换 www 和裸域名时，项目不会自动出现。</p>
      <p>可以用一个小实验确认边界。在「我的项目」写下备注，导出 JSON，再到另一个浏览器导入，核对已完成任务和清单。再次导入会增加一份副本。</p>
      <h2>用 Go 提供页面与查询服务</h2>
      <p>构建时，Nuxt 把公开页面、文章摘要、工具和任务导出到同一份产物中。Go 启动时检查索引和对应页面，负责知识库搜索和建站路线推荐。服务器只需运行 Go 程序和配套的 public 目录。</p>
      <p>例如，选择「工具网站」并从「部署项目」出发，会得到四步路线。接口只需要类型和起点，项目名称与备注仍保留在设备上。</p>
      <pre>npm ci
npm run typecheck
npm run build:go
cd artifacts/go/linux-amd64
./feimao -addr 127.0.0.1:3000</pre>
      <h2>技术支持与站点运营</h2>
      <p>独立 Vue 3 后台通过 Vue Router 管理工单、统计和服务配置。Go 使用 SQLite 保存工单和按天汇总的浏览量，工单正文加密保存。公开页面不含管理员数据。</p>
      <NuxtLink class="fm-link" to="/learning-guide/go">学习 Go 后端开发 →</NuxtLink>
      <h2>成本与发布验收</h2>
      <p>沿用已有的 2 核 2 GB 服务器和域名，文档生成不调用在线模型。首版没有新增付费服务。服务器续费、带宽和维护时间仍要计入长期成本。</p>
      <p>发布前先在独立目录启动新版本，检查首页、文章深链、工具下载和旧项目恢复。保留上个版本的完整产物，若验收失败，切回旧目录后重新检查这四项。</p>
      <NuxtLink class="fm-link" to="/tools/checklist">打开发布检查清单 →</NuxtLink>
    </article>
  </StudioPage>
</template>
