export type SkillDetail = {
  slug: string; name: string; summary: string; detail: string; accent?: string
  intro: string; principles: Array<{ title: string; text: string }>; checklist: string[]
}

export type PostDetail = {
  slug: string; title: string; description: string; category: string; date: string; readTime: string
  lead: string; sections: Array<{ title: string; paragraphs: string[]; points?: string[] }>
}

export const skills: SkillDetail[] = [
  { slug: 'first-screen', name: '首屏判断', summary: '快、稳、先给重点', detail: '先确定用户第一眼必须理解的内容，再安排资源、布局与视觉节奏。', intro: '首屏不是把所有卖点塞进一个视口，而是在有限时间里建立清晰预期。我会同时判断内容优先级、加载成本、视觉焦点和下一步操作，让用户在页面尚未完全加载时也能理解产品价值。', principles: [{ title: '内容先于装饰', text: '先确认标题、说明、主操作和可信信息，再决定背景图、动画与辅助数据是否应该进入首屏。' }, { title: '性能进入设计阶段', text: '图片尺寸、字体加载、服务端输出和交互脚本不是开发末期的优化项，而是首屏方案的一部分。' }, { title: '移动端重新排序', text: '移动端不是缩小桌面稿，需要重新判断信息顺序、触控距离与首屏高度。' }], checklist: ['主标题是否能独立说明页面价值', '关键操作是否在无需滚动的位置出现', '首屏图片是否声明尺寸并控制加载优先级', '弱网或脚本未加载时核心内容是否仍然可读'] },
  { slug: 'component-design', name: '组件拆解', summary: '结构清楚，边界干净', detail: '把复杂界面拆成可维护模块，让业务变化不牵一发动全身。', intro: '组件化不是追求文件数量，而是建立稳定边界。我会从业务状态、复用范围和变化频率出发，决定哪些逻辑留在页面、哪些沉淀为组件、哪些抽成组合式函数或数据模型。', principles: [{ title: '按变化原因拆分', text: '经常一起变化的内容放在一起，变化原因不同的逻辑保持隔离，避免为了复用制造耦合。' }, { title: '接口小而明确', text: '组件输入、事件和插槽保持可预测，避免把整个业务对象无约束传入。' }, { title: '状态归属清晰', text: '临时交互状态留在组件，跨页面业务状态进入 Store，服务端数据遵循请求生命周期。' }], checklist: ['组件名称是否表达业务含义', 'Props 是否有清晰类型和默认行为', '加载、空、错误和禁用状态是否完整', '复用是否真正降低维护成本'] },
  { slug: 'type-safety', name: '类型意识', summary: '少靠猜，多靠约束', detail: '用 TypeScript 和数据约定让错误尽量在开发阶段暴露。', intro: '类型的价值不是让代码看起来更严谨，而是把接口数据、页面状态和业务分支变成团队可以共同理解的约定。我会重点约束边界数据，而不是为每个局部变量增加没有收益的复杂类型。', principles: [{ title: '先约束外部数据', text: '接口响应、路由参数、表单输入和本地缓存最容易失真，应优先建立类型与校验。' }, { title: '用联合类型表达状态', text: '加载、成功、空数据和失败使用明确状态模型，减少多个布尔值组合出的非法状态。' }, { title: '避免逃逸', text: '谨慎使用 any、非空断言和强制转换，无法确认的数据先收窄再使用。' }], checklist: ['接口数据是否有稳定模型', '异步状态是否可能出现非法组合', '公共组件泛型是否真的提升复用', '类型错误是否能给出可行动的提示'] },
  { slug: 'motion-design', name: '动效编排', summary: '有节奏，不喧宾夺主', detail: '用动效解释层级、方向和反馈，而不是单纯制造热闹。', intro: '好的动效应该让用户更容易理解页面发生了什么。我会把动画分为入场、状态变化、操作反馈和叙事推进四类，并控制位移、时长、缓动和并发数量。', principles: [{ title: '先确定动效目的', text: '每个动画必须回答它在解释什么：层级、方向、状态还是操作结果。' }, { title: '短反馈，慢叙事', text: '按钮和控件反馈保持迅速，内容叙事可以稍慢，但不能阻塞阅读。' }, { title: '尊重减少动态', text: '系统开启减少动态后，页面仍需保持完整信息结构和明确操作反馈。' }], checklist: ['动画结束后内容是否稳定', '滚动动画是否正确清理', '移动端是否避免大幅视差', '减少动态模式是否仍可使用'] },
  { slug: 'engineering', name: '工程手感', summary: '改得快，也守得住', detail: '兼顾开发反馈、构建稳定、目录组织和长期迭代成本。', intro: '工程体验直接决定产品能否持续变化。我关注的不只是构建工具，而是从本地开发、代码检查、环境配置、发布流程到线上回滚的一整条反馈链。', principles: [{ title: '缩短反馈回路', text: '让类型检查、热更新、单元验证和构建错误尽快反馈到开发者。' }, { title: '配置有明确归属', text: '环境变量、构建配置和部署脚本保持可追踪，避免隐藏在个人机器状态中。' }, { title: '升级分阶段进行', text: '依赖升级先评估基线，再小范围验证，最后沉淀迁移说明。' }], checklist: ['新成员能否快速启动项目', '生产配置是否有明确示例', '构建失败是否容易定位', '部署与回滚步骤是否可重复'] },
  { slug: 'experience-quality', name: '体验收口', summary: 'SEO / A11y / Responsive', detail: '把移动端、语义结构、搜索呈现与细节反馈一起收紧。', intro: '功能完成不等于体验完成。交付前我会从搜索引擎、键盘用户、移动设备、弱网环境和异常数据等角度重新走查页面，把容易被忽略的边界收紧。', principles: [{ title: '语义与可访问性', text: '标题层级、Landmark、表单名称和焦点状态应当在视觉之外同样成立。' }, { title: '响应式不是两个断点', text: '通过弹性布局、内容约束和真实设备检查覆盖中间宽度。' }, { title: 'SEO 与分享完整', text: '页面标题、描述、结构化内容和分享图片需要与真实页面内容一致。' }], checklist: ['键盘能否完成所有核心操作', '320px 宽度是否无横向溢出', '页面是否只有一个 H1', '错误反馈是否同时包含文字说明'] }
]

export const posts: PostDetail[] = [
  {
    slug: 'go-publication-visibility', title: '上午十点发布的文章，九点五十九分该返回什么？',
    description: '沿着博客的 Go 后端规划，把发布时间落实到列表、详情和站点地图的同一组验收用例。',
    category: '内容 API', date: '2026-12-12', readTime: '3 分钟',
    lead: '假设编辑提前一天填好文章，把发布时间设在北京时间上午十点。九点五十九分，有人从聊天记录里点开了它的永久链接。这个请求比首页上的发布按钮更能检验后端设计。',
    sections: [
      { title: '把十点写成一个可以比较的值', paragraphs: ['按设计稿，公开内容要同时满足已发布、未归档和已到发布时间。编辑输入的北京时间 10:00 对应同一天的 02:00 UTC。写入前先确定时区，数据库按 UTC 保存，查询用 published_at <= UTC_TIMESTAMP(3) 判断。等号决定了整点这一毫秒的结果。'] },
      { title: '拿同一篇文章走三个入口', paragraphs: ['给文章一个固定 slug，分别请求列表、详情和 sitemap.xml。详情要按相同的公开条件查 slug，否则访客可能提前读到一篇列表里还找不到的文章。'], points: ['01:59:59.999 UTC：列表无此项，公开详情返回 404，站点地图无此 URL。', '02:00:00.000 UTC：列表含此项，详情返回正文，站点地图出现原来的永久链接。', '归档后再次请求三个入口，结果应回到第一组。'] },
      { title: '提前访问留下的 404 也要算进去', paragraphs: ['先绕过缓存验证上述用例，再经过实际的 Nuxt 渲染和缓存路径重跑。若源站整点开始返回 200，而普通访客仍看到 404，检查发布前的响应是否被共享缓存保存。首期可以让这类 404 使用 Cache-Control: no-store；列表和站点地图则要约定可接受的延迟，并按这个期限验收。'] }
    ]
  },
  {
    slug: 'go-synctest-deadline', title: '用 Go 的虚拟时钟测一次内容查询超时',
    description: '把慢查询换成可控的假仓库，用 testing/synctest 检查截止前后两个瞬间。',
    category: 'Go 测试', date: '2026-12-12', readTime: '3 分钟',
    lead: '给内容查询留 200 毫秒预算。测试里真睡 201 毫秒，看似留了余量，到了繁忙的 CI 上依然可能先读到旧状态。Go 1.25 转为正式提供的 testing/synctest，可以把这项检查放进拥有独立时钟的测试环境。',
    sections: [
      { title: '让假仓库只等待一件事', paragraphs: ['在 synctest.Test 的回调里，用 context.WithTimeout 创建 200 毫秒的查询上下文，把它交给模拟仓库。仓库只等待 ctx.Done()，随后将 ctx.Err() 写到容量为一的结果通道。这样一次测试就能观察调用方有没有把截止时间传下去。'] },
      { title: '在第 199 和第 200 毫秒各看一次', paragraphs: ['先用 time.Sleep 推进 199 毫秒，再调用 synctest.Wait，让测试环境内其他协程运行到退出或稳定阻塞。此时用带 default 的 select 检查结果通道，应当还没有返回值。再推进一毫秒并再次 Wait，结果通道应当已经收到 context.DeadlineExceeded。第二次也用非阻塞读取，缺少结果时直接报告断言失败。'] },
      { title: '给数据库单独留一项验收', paragraphs: ['虚拟时钟只覆盖测试环境内的 Go 代码。MySQL 的 UTC_TIMESTAMP(3) 仍读取数据库自己的时间。检验实际驱动能否取消查询，需要另外启动测试数据库，经过真正的 database/sql 调用并观察返回错误。把这两项分开，失败时就能区分截止时间传递错误和数据库集成问题。'] }
    ]
  },
  { slug: 'first-screen-priority', title: '首屏为什么要先讲重点', description: '从内容顺序、关键资源和用户决策三个角度，建立首屏判断方法。', category: '性能体验', date: '2026-07-12', readTime: '8 分钟', lead: '首屏优化不是单纯追求一个性能分数，而是让最重要的信息更早、更加稳定地到达用户。', sections: [{ title: '先确定首屏任务', paragraphs: ['不同页面的首屏任务并不相同：产品官网需要说明价值，工具页需要尽快提供输入，管理系统需要呈现状态和待办。先明确任务，才能决定哪些内容值得占据最昂贵的首屏空间。'], points: ['一句话说明页面价值', '一个明确的主要操作', '必要的可信信息或状态'] }, { title: '资源优先级必须服务内容', paragraphs: ['图片、字体和脚本的优先级应该与内容重要性一致。首屏装饰图不能阻塞标题，非关键动画不应该抢占主线程，服务端输出应尽可能包含完整的核心语义。'] }, { title: '用稳定性建立信任', paragraphs: ['布局跳动、按钮延迟出现和字体闪烁都会削弱信任。通过图片尺寸、骨架边界和渐进增强，可以让页面在加载过程中保持稳定。'] }] },
  { slug: 'scroll-storytelling', title: '滚动叙事怎样才不油腻', description: '控制动画目的、节奏和触发方式，让滚动动效真正帮助阅读。', category: '交互动效', date: '2026-07-12', readTime: '9 分钟', lead: '滚动动画最容易从“帮助理解”滑向“展示技巧”，判断标准应该始终是内容是否更容易被读懂。', sections: [{ title: '每段动画只承担一个任务', paragraphs: ['入场负责建立顺序，进度负责表达位置，视差负责区分层级。一个元素同时旋转、缩放、模糊和横移，通常意味着动效缺少明确目的。'] }, { title: '触发位置要符合阅读速度', paragraphs: ['内容进入视口后应尽快可读，不让用户等待动画结束。移动端滚动速度更快，触发距离和位移幅度应该进一步收紧。'], points: ['控件反馈约 150–220ms', '普通内容入场约 500–800ms', '避免大段正文逐字出现'] }, { title: '静态模式必须完整', paragraphs: ['减少动态模式、脚本失败或页面打印时，内容仍应保持正确顺序。这也是检验动效是否只是增强层的最好方式。'] }] },
  { slug: 'mobile-thumb-design', title: '移动端界面要照顾拇指', description: '从触控目标、导航结构和信息密度出发，重新设计移动端体验。', category: '移动端', date: '2026-07-12', readTime: '7 分钟', lead: '移动端适配不是把桌面页面缩小，而是面对更窄视口、更近距离和单手操作重新安排界面。', sections: [{ title: '操作目标需要真正可触达', paragraphs: ['按钮的视觉尺寸、实际点击区域和相邻控件距离需要一起考虑。高频操作应放在容易触达的位置，危险操作要避免和普通入口紧邻。'] }, { title: '导航容量要有上限', paragraphs: ['当栏目增加时，持续压缩字号并不能解决问题。折叠菜单需要明确当前页、关闭方式和键盘焦点顺序。'] }, { title: '内容密度随场景变化', paragraphs: ['移动端可以减少次要指标和装饰，但不能隐藏完成任务所需的信息。表格和长代码应提供横向容器或更适合小屏的结构。'] }] },
  { slug: 'component-boundaries', title: '复杂业务组件应该怎样拆', description: '从状态归属、变化频率和复用成本判断组件边界。', category: '工程实践', date: '2026-07-12', readTime: '10 分钟', lead: '组件拆得太大难以维护，拆得太碎又会让数据流和调试成本失控。真正稳定的边界来自变化原因。', sections: [{ title: '先画出状态和事件', paragraphs: ['在拆文件前先列出页面有哪些状态、谁修改它们、哪些事件会跨区域传播。这一步能快速识别业务容器和纯展示组件。'] }, { title: '复用不是唯一目标', paragraphs: ['一个只使用一次但边界清晰的组件仍然有价值；一个被复用很多次却需要大量条件分支的组件可能已经失去内聚性。'] }, { title: '公共能力需要稳定契约', paragraphs: ['表单、弹窗、分页和上传等公共组件，需要明确受控方式、错误状态、插槽边界和可访问性要求。'], points: ['避免传入整个页面 Store', '事件名称表达业务结果', '为异步状态提供统一结构'] }] },
  { slug: 'token-refresh-queue', title: 'Token 刷新与请求队列怎么处理', description: '梳理登录失效、并发刷新、请求挂起和重试的完整流程。', category: '接口与鉴权', date: '2026-07-12', readTime: '12 分钟', lead: 'Token 刷新真正困难的地方不是发送刷新请求，而是多个请求同时失效时如何保持状态一致。', sections: [{ title: '刷新动作必须单例化', paragraphs: ['第一个 401 请求启动刷新流程，后续失败请求进入等待队列，避免并发发送多个刷新请求导致凭据相互覆盖。'] }, { title: '队列需要明确成功与失败出口', paragraphs: ['刷新成功后使用新 Token 重放请求；刷新失败则统一清理身份状态、拒绝队列并引导重新登录，不能让 Promise 永久悬挂。'] }, { title: '重试必须避免循环', paragraphs: ['刷新接口自身、已经重试过的请求和明确无权限的响应都不应再次进入刷新流程。'], points: ['给重试请求增加内部标记', '刷新接口使用独立请求实例', '退出登录时主动取消等待队列'] }] },
  { slug: 'nuxt-ssr-data', title: 'Nuxt SSR 数据请求的边界', description: '区分服务端数据、客户端登录态和只在浏览器运行的交互逻辑。', category: 'Nuxt SSR', date: '2026-07-12', readTime: '', lead: 'SSR 页面最常见的问题不是“能不能请求到数据”，而是同一段逻辑在服务端和浏览器中拥有不同上下文。', sections: [{ title: '公开内容优先服务端获取', paragraphs: ['产品信息、文章内容和公开列表适合在服务端输出，提升首屏完整度和搜索可见性，同时避免客户端重复请求。'] }, { title: '用户态数据需要隔离', paragraphs: ['Cookie、请求头和缓存不能跨用户复用。服务端请求必须从当前事件上下文读取身份信息，并谨慎设置共享缓存。'] }, { title: '浏览器能力延后执行', paragraphs: ['localStorage、窗口尺寸和第三方交互库只能在客户端生命周期中使用。通过组件边界或延迟导入，可以避免水合不一致。'], points: ['服务端与客户端使用一致初始结构', '避免在模板渲染阶段读取窗口对象', '对客户端专属模块使用动态导入'] }] },
  { slug: 'javascript-event-loop', title: 'JavaScript 事件循环到底怎么运行', description: '用任务队列解释同步代码、Promise 和定时器的执行顺序。', category: 'JavaScript', date: '2026-07-12', readTime: '', lead: '理解事件循环，可以解释为什么代码书写顺序和实际输出顺序有时并不一致。', sections: [{ title: '先执行同步任务', paragraphs: ['JavaScript 会先完成当前调用栈中的同步代码，只有调用栈清空后，才会处理等待队列中的任务。'] }, { title: '微任务通常更早执行', paragraphs: ['Promise 回调属于微任务，当前同步代码结束后会优先清空微任务，再进入 setTimeout 等宏任务。'], points: ['同步代码', 'Promise 微任务', '定时器宏任务'] }, { title: '不要长时间占用主线程', paragraphs: ['大量计算会阻塞渲染与点击响应，可拆分任务、使用 Web Worker 或交给服务端处理。'] }] },
  { slug: 'vue-reactivity', title: 'Vue 3 响应式为什么能自动更新页面', description: '从 ref、reactive、依赖收集和更新触发理解 Vue 响应式。', category: 'Vue 3', date: '2026-07-12', readTime: '', lead: 'Vue 的响应式本质是记录“谁使用了数据”，在数据变化后只通知相关部分更新。', sections: [{ title: '数据读取时记录依赖', paragraphs: ['组件渲染或 computed 读取响应式数据时，Vue 会记录当前逻辑依赖了哪些值。'] }, { title: '数据修改时触发更新', paragraphs: ['ref 通过 value 访问，reactive 使用代理对象；修改后 Vue 会通知相关副作用重新执行。'] }, { title: '避免破坏响应式连接', paragraphs: ['直接解构 reactive 对象可能失去响应式联系，可以使用 toRefs 或保持对象访问。'], points: ['ref 适合单值', 'reactive 适合对象', 'computed 适合派生数据'] }] },
  { slug: 'flex-grid-layout', title: 'Flex 和 Grid 应该怎么选', description: '通过一维与二维布局场景，理解常见页面布局方案。', category: '页面布局', date: '2026-07-12', readTime: '', lead: 'Flex 和 Grid 并不是互相替代：Flex 擅长一条轴线，Grid 擅长同时控制行和列。', sections: [{ title: '线性排列优先 Flex', paragraphs: ['导航、按钮组、工具栏和单行卡片适合 Flex，可以方便处理对齐、间距和剩余空间。'] }, { title: '规则网格优先 Grid', paragraphs: ['卡片列表、仪表盘和明确行列关系的页面适合 Grid，布局规则更直观。'] }, { title: '允许组合使用', paragraphs: ['外层使用 Grid 定义页面区域，卡片内部使用 Flex 排列内容，是非常常见的组合方式。'], points: ['先判断是一维还是二维', '避免依赖固定宽度', '测试内容变长后的表现'] }] },
  { slug: 'http-cache', title: '浏览器缓存为什么有时不更新', description: '理解强缓存、协商缓存和资源指纹，避免上线后仍看到旧文件。', category: 'HTTP', date: '2026-07-12', readTime: '', lead: '缓存能提升速度，但配置不当会让用户继续使用旧资源。关键是区分 HTML 和带哈希静态文件的策略。', sections: [{ title: '强缓存直接使用本地文件', paragraphs: ['Cache-Control 可以让浏览器在有效期内不请求服务器，适合文件名带内容哈希的 JS、样式和图片。'] }, { title: '协商缓存会询问服务器', paragraphs: ['ETag 和 Last-Modified 让浏览器确认文件是否变化，未变化时返回 304。'] }, { title: 'HTML 不应长期锁死', paragraphs: ['HTML 通常需要较短缓存或协商缓存，因为它负责引用最新的带哈希资源。'], points: ['静态资源长期缓存', '文件名随内容变化', 'HTML 保持可更新'] }] },
  { slug: 'web-performance-basics', title: '前端性能优化应该先看什么', description: '从网络、渲染、图片和 JavaScript 四个方向建立排查顺序。', category: '性能优化', date: '2026-07-12', readTime: '', lead: '性能优化不能凭感觉。先找到真正耗时的阶段，再选择对应方案，往往比堆叠技巧更有效。', sections: [{ title: '先测量再修改', paragraphs: ['使用 Lighthouse、Performance 和 Network 面板确认问题发生在下载、执行还是渲染阶段。'] }, { title: '优先处理大资源', paragraphs: ['压缩图片、按需加载代码和减少第三方脚本，通常能带来最直接的改善。'] }, { title: '关注真实用户体验', paragraphs: ['实验室分数只是参考，还要观察真实设备、弱网和低性能手机上的加载与交互。'], points: ['减少首屏资源', '避免主线程长任务', '控制布局跳动'] }] },
  { slug: 'git-team-workflow', title: 'Git 团队协作的基本流程', description: '从分支、提交、合并和冲突处理建立可追踪的协作习惯。', category: '工程协作', date: '2026-07-12', readTime: '', lead: 'Git 不只是保存代码，它还记录每次修改的原因，帮助团队安全地并行开发。', sections: [{ title: '一个任务对应一个分支', paragraphs: ['从稳定分支创建功能分支，避免不同需求的修改混在一起。'] }, { title: '提交信息说明为什么改', paragraphs: ['小而完整的提交更容易评审和回退，提交信息应表达修改目的。'] }, { title: '合并前先同步并验证', paragraphs: ['更新目标分支、解决冲突并运行检查，再提交合并请求。'], points: ['不提交密钥和本地配置', '冲突解决后重新测试', '避免一次提交大量无关修改'] }] }
]

export const getSkill = (slug: string) => skills.find(item => item.slug === slug)
export const getPost = (slug: string) => posts.find(item => item.slug === slug)

const foundationPosts = new Set(['javascript-event-loop', 'vue-reactivity', 'flex-grid-layout', 'http-cache'])
const engineeringPosts = new Set(['go-publication-visibility', 'go-synctest-deadline', 'component-boundaries', 'token-refresh-queue', 'nuxt-ssr-data', 'git-team-workflow'])

export function getPostCategory(slug: string) {
  if (foundationPosts.has(slug)) return '基础原理'
  if (engineeringPosts.has(slug)) return '工程实践'
  return '体验优化'
}
