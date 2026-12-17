export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      seo: {
        title: '从编程语言到网站上线的完整开发指南',
        siteName: '肥猫开发指南',
        description: '跟着十步建站路线，借助 AI 整理需求、完成开发并验证上线结果。',
        ogDescription: '面向学习者与开发者的软件开发知识站，讲清一个网站从想法到上线运营的完整过程。'
      },
      nav: {
        aria: '主导航',
        home: '返回首页',
        brand: '肥猫',
        mark: '肥',
        tech: '首页',
        process: '开发全流程',
        lab: '项目实践',
        radar: '技术雷达',
        playbook: '实用工具',
        ai: 'AI 模型',
        learning: '学习指南',
        posts: '文章',
        about: '关于',
        contact: '联系',
        language: '语言',
        theme: '主题'
      },
      themes: {
        aurora: '极光',
        paper: '纸页',
        midnight: '午夜'
      },
      hero: {
        eyebrow: '前端工程师，也在意字距、留白和手感',
        title: '拆开前端问题，讲清原理，给出解法',
        lead: '从真实开发问题出发，分析 JavaScript、Vue 3、TypeScript 与 Nuxt 3 的运行原理和工程取舍。不堆术语，只讲问题为什么发生、如何定位，以及怎样稳定解决。',
        primary: '阅读技术分析',
        secondary: '浏览技术专题',
        stats: {
          core: '分析范围',
          coreValue: 'JS · Vue · Nuxt',
          motion: '分析路径',
          motionValue: '现象 → 原理 → 解法',
          focus: '内容标准',
          focusValue: '可理解 · 可复现'
        },
        signalAria: '作者状态',
        signalLabel: '当前关注',
        signalValue: '前端工程实践',
        signalText: '持续整理常见前端问题，从基础原理、工程实现到性能与体验，给出可以直接参考的解决思路。',
        chipsAria: '当前关注方向',
        scroll: '前往拿手活'
      },
      heroHighlights: [
        {
          value: '3',
          label: '内容分类',
          text: '内容统一整合为基础原理、工程实践和体验优化三个方向。'
        },
        {
          value: '12',
          label: '问题专题',
          text: '每个专题都包含问题、原因、解决方案、小白解释和相关示例。'
        },
        {
          value: '8',
          label: '实用工具',
          text: '集中提供网络、域名、调试、兼容性和安全检测等常用入口。'
        }
      ],
      tech: {
        eyebrow: '核心能力',
        title: '肥猫的拿手活，不止会写代码',
        description: '肥猫更在意技术背后的判断：哪里该克制，哪里该加戏，哪里必须稳，哪里值得慢慢磨。',
        listAria: '肥猫能力列表'
      },
      lab: {
        eyebrow: '工程方法',
        title: '把项目做成可持续迭代的前端系统',
        description: '这里不是单纯摆技术名词，而是把内容、动效、质量和技术判断组织成一个可以继续迭代的前端工作台。',
        items: [
          {
            label: '需求拆解',
            title: '会拆问题',
            text: '先把混乱需求拆成信息、状态、交互和边界，再决定怎么写代码。',
            accent: 'teal'
          },
          {
            label: '交互表达',
            title: '懂得克制',
            text: '该动的地方给节奏，不该抢的地方安静下来，让内容自己站住。',
            accent: 'coral'
          },
          {
            label: '交付质量',
            title: '交付靠谱',
            text: '不是只把页面做漂亮，还会把能不能跑、好不好维护、有没有暗坑一起看完。',
            accent: 'amber'
          }
        ]
      },
      postsSection: {
        eyebrow: '内容方向',
        title: '前端实践与技术判断',
        description: '从首屏性能、交互动效和移动体验，到组件边界、鉴权流程与 Nuxt SSR，记录真实项目里值得反复推敲的工程问题。',
        all: '全部',
        filters: '文章分类筛选',
        read: '查看方向',
        readAria: '查看作者介绍'
      },
      about: {
        eyebrow: '个人简介',
        title: '肥猫 / Fei Mao',
        text: '这里会持续沉淀前端技术判断：哪些值得试，哪些适合等等，哪些能真正改善用户看到的那一屏。',
        readiness: '肥猫标签',
        badge: '稳准细'
      },
      timelineSection: {
        eyebrow: '技术路径',
        title: '技术路径'
      },
      subscribe: {
        eyebrow: '内容订阅',
        title: '把复杂问题写清楚',
        email: '邮箱',
        placeholder: "you{'@'}example.com",
        button: '订阅'
      },
      technologies: [
        {
          name: '首屏判断',
          summary: '快、稳、先给重点',
          detail: '知道第一屏应该先让用户看到什么，也知道哪些装饰应该让路。',
          accent: 'teal'
        },
        {
          name: '组件拆解',
          summary: '结构清楚，边界干净',
          detail: '喜欢把复杂界面拆成可维护的小块，让后续改动不牵一发动全身。',
          accent: 'coral'
        },
        {
          name: '类型意识',
          summary: '少靠猜，多靠约束',
          detail: '把数据形状和页面状态讲清楚，让错误尽量在开发时暴露。',
          accent: 'amber'
        },
        {
          name: '动效编排',
          summary: '有节奏，不喧宾夺主',
          detail: '动效不是为了炫，重点是帮用户理解层级、方向和反馈。',
          accent: 'violet'
        },
        {
          name: '工程手感',
          summary: '改得快，也守得住',
          detail: '重视开发反馈、构建稳定性和目录组织，让项目越改越清楚。',
          accent: 'lime'
        },
        {
          name: '体验收口',
          summary: 'SEO / A11y / Responsive',
          detail: '会把移动端、可访问性、语义结构和细节反馈放到最后一起收紧。',
          accent: 'blue'
        }
      ],
      posts: [
        {
          title: '首屏为什么要先讲重点',
          description: '肥猫想整理一套判断方法：什么内容先进场，什么视觉应该延后，什么资源不该拖慢用户。',
          category: 'Performance',
          date: '待整理',
          readTime: '提纲'
        },
        {
          title: '滚动叙事怎样才不油腻',
          description: '动效不是越多越好，肥猫更关心内容密度、速度和阅读节奏怎么互相配合。',
          category: 'Motion',
          date: '待整理',
          readTime: '提纲'
        },
        {
          title: '移动端界面要照顾拇指',
          description: '导航、按钮、高亮、卡片和点击反馈都应该照顾真实手势，而不是只缩小桌面布局。',
          category: 'Mobile',
          date: '待整理',
          readTime: '提纲'
        }
      ],
      timeline: [
        {
          year: '2024',
          title: '先把审美立住',
          text: '肥猫先定下页面气质：克制、有层次、能扫描，也能留下记忆点。'
        },
        {
          year: '2025',
          title: '再把细节磨顺',
          text: '让语言、主题、按钮、卡片和反馈都服务于阅读，而不是打断阅读。'
        },
        {
          year: '2026',
          title: '最后沉淀判断',
          text: '把近期前端变化整理成雷达和路线，不追热闹，只看能不能落地。'
        }
      ],
      techRadar: {
        seoTitle: '前端技术雷达',
        eyebrow: 'Frontend Radar',
        title: '最近值得关注的前端技术',
        description: '基于官方发布和 Web 平台资料整理，把近期前端变化拆成可评估、可试点、可落地的技术卡片。',
        panelLabel: '更新方式',
        panelValue: '官方来源优先',
        panelText: '框架、构建工具、语言和 Web 平台能力分开判断，避免只追热点。',
        items: [
          {
            title: 'Vite 7 与更明确的现代浏览器基线',
            status: 'Adopt',
            text: 'Vite 7 继续推进现代构建体验，并把默认目标切向 Baseline Widely Available，更适合用清晰浏览器基线管理产物。',
            tags: ['Vite', 'Build', 'Baseline'],
            source: 'vite.dev',
            href: 'https://vite.dev/blog/announcing-vite7'
          },
          {
            title: 'Vue 3.5 的组合式体验补强',
            status: 'Adopt',
            text: '响应式 props 解构、useTemplateRef、useId、延迟 Teleport 等能力让大型组件和 SSR 页面更容易维护。',
            tags: ['Vue 3.5', 'DX', 'SSR'],
            source: 'Vue Blog',
            href: 'https://blog.vuejs.org/posts/vue-3-5'
          },
          {
            title: 'React 19 的 Actions 与表单模型',
            status: 'Evaluate',
            text: 'React 19 将异步 mutation、表单提交、乐观更新和 Server Components 相关工作流推到更统一的模型里，适合复杂产品试点。',
            tags: ['React 19', 'Actions', 'Forms'],
            source: 'react.dev',
            href: 'https://react.dev/blog/2024/12/05/react-19'
          },
          {
            title: 'TypeScript 5.9 的语言与工具链迭代',
            status: 'Track',
            text: 'TypeScript 仍在围绕模块加载、编辑器体验和类型检查性能迭代，适合在框架升级时同步评估。',
            tags: ['TypeScript', 'Tooling', 'Types'],
            source: 'TypeScript Blog',
            href: 'https://devblogs.microsoft.com/typescript/'
          },
          {
            title: 'Baseline 成为 Web 能力沟通语言',
            status: 'Adopt',
            text: '用 Baseline 判断浏览器支持，比单独查兼容表更适合团队讨论 CSS、HTML 和 Web API 的可用边界。',
            tags: ['Web Platform', 'MDN', 'Compatibility'],
            source: 'MDN',
            href: 'https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility'
          },
          {
            title: 'Nuxt 的全栈边界继续前移',
            status: 'Adopt',
            text: 'Nuxt 继续围绕数据获取、预渲染、Nitro 和路由规则构建 SSR 应用能力，适合内容站和产品官网长期演进。',
            tags: ['Nuxt', 'Nitro', 'SSR'],
            source: 'nuxt.com',
            href: 'https://nuxt.com/blog'
          }
        ]
      },
      playbook: {
        seoTitle: '前端落地路线',
        eyebrow: 'Adoption Playbook',
        title: '把新技术变成可落地的前端路线',
        description: '不把“最近”理解成马上重写项目，而是拆成基线、试点、验证和迁移节奏。',
        cta: '查看技术雷达',
        steps: [
          {
            title: '先确定浏览器与运行时基线',
            text: '明确 Node、浏览器、SSR 目标和降级策略，再决定是否启用新的构建目标或 Web API。',
            metric: 'Baseline'
          },
          {
            title: '用小范围页面试点框架能力',
            text: '选择一条内容页或设置页验证新特性，关注首屏、交互、可维护性和开发反馈速度。',
            metric: 'Pilot'
          },
          {
            title: '把性能和可访问性纳入验收',
            text: '除了能跑通，还要看 LCP、CLS、键盘操作、语义结构和移动端布局是否达标。',
            metric: 'Quality'
          },
          {
            title: '沉淀为项目规范',
            text: '把试点结果写成组件约定、数据约定和构建约定，避免新技术只停留在单次实验。',
            metric: 'Standard'
          }
        ]
      }
    },
    'zh-TW': {
      seo: {
        title: '首頁',
        siteName: '肥貓 · 前端工程師',
        description: '肥貓的前端工程與產品實踐，聚焦介面實現、互動細節、工程取捨和技術落地。',
        ogDescription: '前端工程與產品實踐首頁，展示真實專案經驗、技術能力和交付方法。'
      },
      nav: {
        aria: '主導覽',
        home: '返回首頁',
        brand: '肥貓',
        mark: '肥',
        tech: '首頁',
        lab: '專案實踐',
        radar: '技術雷達',
        playbook: '實用工具',
        ai: 'AI 模型',
        learning: '學習指南',
        posts: '文章',
        about: '關於',
        contact: '聯絡',
        language: '語言',
        theme: '主題'
      },
      themes: {
        aurora: '極光',
        paper: '紙頁',
        midnight: '午夜'
      },
      hero: {
        eyebrow: 'WEB 前端工程師 / 產品實踐',
        title: '前端工程與產品實踐',
        lead: '肥貓擅長把複雜前端問題拆到剛剛好：介面要有質感，互動要有節奏，工程要能長期維護。',
        primary: '閱讀文章',
        secondary: '查看技術',
        stats: {
          core: 'Taste',
          coreValue: '介面有分寸',
          motion: 'Rhythm',
          motionValue: '動效不搶戲',
          focus: 'Delivery',
          focusValue: '落地不含糊'
        },
        signalAria: '作者狀態',
        signalLabel: 'Now',
        signalValue: 'Iterating',
        signalText: '肥貓會把炫技收進細節裡，讓頁面看起來輕，摸起來順，用起來不累。',
        chipsAria: '目前關注方向',
        scroll: '前往拿手活'
      },
      heroHighlights: [
        {
          value: '3',
          label: '閱讀氛圍',
          text: '極光、紙頁、午夜三種狀態，切換的是同一篇內容的氣質。'
        },
        {
          value: '3',
          label: '語言語境',
          text: '同一套內容，換一種語言，也換一種閱讀節奏。'
        },
        {
          value: '2',
          label: '技術線索',
          text: '一條看近期趨勢，一條看如何把新技術真正落到專案裡。'
        }
      ],
      tech: {
        eyebrow: 'What Fei Mao Is Good At',
        title: '肥貓的拿手活，不止會寫程式',
        description: '肥貓更在意技術背後的判斷：哪裡該克制，哪裡該加戲，哪裡必須穩，哪裡值得慢慢磨。',
        listAria: '肥貓能力列表'
      },
      lab: {
        eyebrow: 'Interface Lab',
        title: '把專案做成可持續迭代的前端系統',
        description: '這裡不是單純擺技術名詞，而是把內容、動效、品質和技術判斷組織成一個可以繼續迭代的前端工作台。',
        items: [
          {
            label: 'Content',
            title: '會拆問題',
            text: '先把混亂需求拆成資訊、狀態、互動和邊界，再決定怎麼寫程式。',
            accent: 'teal'
          },
          {
            label: 'Motion',
            title: '懂得克制',
            text: '該動的地方給節奏，不該搶的地方安靜下來，讓內容自己站住。',
            accent: 'coral'
          },
          {
            label: 'Quality',
            title: '交付可靠',
            text: '不是只把頁面做漂亮，還會把能不能跑、好不好維護、有没有暗坑一起看完。',
            accent: 'amber'
          }
        ]
      },
      postsSection: {
        eyebrow: 'Selected Notes',
        title: '計劃整理的前端筆記',
        all: '全部',
        filters: '文章分類篩選',
        read: '查看方向',
        readAria: '查看作者介紹'
      },
      about: {
        eyebrow: 'About',
        title: '肥貓 / Fei Mao',
        text: '這裡會持續沉澱肥貓的前端判斷：哪些值得試，哪些適合等等，哪些能真正改善使用者看到的那一屏。',
        readiness: '肥貓標籤',
        badge: '穩準細'
      },
      timelineSection: {
        eyebrow: 'Roadmap',
        title: '技術路徑'
      },
      subscribe: {
        eyebrow: 'Newsletter',
        title: '把複雜問題寫清楚',
        email: '信箱',
        placeholder: "you{'@'}example.com",
        button: '訂閱'
      },
      technologies: [
        {
          name: '首屏判斷',
          summary: '快、穩、先給重點',
          detail: '知道第一屏應該先讓使用者看到什麼，也知道哪些裝飾應該讓路。',
          accent: 'teal'
        },
        {
          name: '元件拆解',
          summary: '結構清楚，邊界乾淨',
          detail: '喜歡把複雜介面拆成可維護的小塊，讓後續改動不牽一髮動全身。',
          accent: 'coral'
        },
        {
          name: '型別意識',
          summary: '少靠猜，多靠約束',
          detail: '把資料形狀和頁面狀態講清楚，讓錯誤盡量在開發時暴露。',
          accent: 'amber'
        },
        {
          name: '動效編排',
          summary: '有節奏，不喧賓奪主',
          detail: '動效不是為了炫，重點是幫使用者理解層級、方向和回饋。',
          accent: 'violet'
        },
        {
          name: '工程手感',
          summary: '改得快，也守得住',
          detail: '重視開發回饋、建置穩定性和目錄組織，讓專案越改越清楚。',
          accent: 'lime'
        },
        {
          name: '體驗收口',
          summary: 'SEO / A11y / Responsive',
          detail: '會把行動端、可訪問性、語義結構和細節回饋放到最後一起收緊。',
          accent: 'blue'
        }
      ],
      posts: [
        {
          title: '首屏為什麼要先講重點',
          description: '肥貓想整理一套判斷方法：什麼內容先進場，什麼視覺應該延後，什麼資源不該拖慢使用者。',
          category: 'Performance',
          date: '待整理',
          readTime: '提綱'
        },
        {
          title: '滾動敘事怎樣才不油膩',
          description: '動效不是越多越好，肥貓更關心內容密度、速度和閱讀節奏怎麼互相配合。',
          category: 'Motion',
          date: '待整理',
          readTime: '提綱'
        },
        {
          title: '行動端介面要照顧拇指',
          description: '導覽、按鈕、高亮、卡片和點擊回饋都應該照顧真實手勢，而不是只縮小桌面版面。',
          category: 'Mobile',
          date: '待整理',
          readTime: '提綱'
        }
      ],
      timeline: [
        {
          year: '2024',
          title: '先把審美立住',
          text: '肥貓先定下頁面氣質：克制、有層次、能掃描，也能留下記憶點。'
        },
        {
          year: '2025',
          title: '再把細節磨順',
          text: '讓語言、主題、按鈕、卡片和回饋都服務於閱讀，而不是打斷閱讀。'
        },
        {
          year: '2026',
          title: '最後沉澱判斷',
          text: '把近期前端變化整理成雷達和路線，不追熱鬧，只看能不能落地。'
        }
      ],
      techRadar: {
        seoTitle: '前端技術雷達',
        eyebrow: 'Frontend Radar',
        title: '最近值得關注的前端技術',
        description: '基於官方發布和 Web 平台資料整理，把近期前端變化拆成可評估、可試點、可落地的技術卡片。',
        panelLabel: '更新方式',
        panelValue: '官方來源優先',
        panelText: '框架、建置工具、語言和 Web 平台能力分開判斷，避免只追熱點。',
        items: [
          {
            title: 'Vite 7 與更明確的現代瀏覽器基線',
            status: 'Adopt',
            text: 'Vite 7 繼續推進現代建置體驗，並把預設目標切向 Baseline Widely Available，更適合用清晰瀏覽器基線管理產物。',
            tags: ['Vite', 'Build', 'Baseline'],
            source: 'vite.dev',
            href: 'https://vite.dev/blog/announcing-vite7'
          },
          {
            title: 'Vue 3.5 的組合式體驗補強',
            status: 'Adopt',
            text: '響應式 props 解構、useTemplateRef、useId、延遲 Teleport 等能力讓大型元件和 SSR 頁面更容易維護。',
            tags: ['Vue 3.5', 'DX', 'SSR'],
            source: 'Vue Blog',
            href: 'https://blog.vuejs.org/posts/vue-3-5'
          },
          {
            title: 'React 19 的 Actions 與表單模型',
            status: 'Evaluate',
            text: 'React 19 將非同步 mutation、表單提交、樂觀更新和 Server Components 相關工作流推到更統一的模型裡，適合複雜產品試點。',
            tags: ['React 19', 'Actions', 'Forms'],
            source: 'react.dev',
            href: 'https://react.dev/blog/2024/12/05/react-19'
          },
          {
            title: 'TypeScript 5.9 的語言與工具鏈迭代',
            status: 'Track',
            text: 'TypeScript 仍在圍繞模組載入、編輯器體驗和型別檢查效能迭代，適合在框架升級時同步評估。',
            tags: ['TypeScript', 'Tooling', 'Types'],
            source: 'TypeScript Blog',
            href: 'https://devblogs.microsoft.com/typescript/'
          },
          {
            title: 'Baseline 成為 Web 能力溝通語言',
            status: 'Adopt',
            text: '用 Baseline 判斷瀏覽器支援，比單獨查相容表更適合團隊討論 CSS、HTML 和 Web API 的可用邊界。',
            tags: ['Web Platform', 'MDN', 'Compatibility'],
            source: 'MDN',
            href: 'https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility'
          },
          {
            title: 'Nuxt 的全棧邊界繼續前移',
            status: 'Adopt',
            text: 'Nuxt 繼續圍繞資料獲取、預渲染、Nitro 和路由規則建構 SSR 應用能力，適合內容站和產品官網長期演進。',
            tags: ['Nuxt', 'Nitro', 'SSR'],
            source: 'nuxt.com',
            href: 'https://nuxt.com/blog'
          }
        ]
      },
      playbook: {
        seoTitle: '前端落地路線',
        eyebrow: 'Adoption Playbook',
        title: '把新技術變成可落地的前端路線',
        description: '不把「最近」理解成馬上重寫專案，而是拆成基線、試點、驗證和遷移節奏。',
        cta: '查看技術雷達',
        steps: [
          {
            title: '先確定瀏覽器與執行時基線',
            text: '明確 Node、瀏覽器、SSR 目標和降級策略，再決定是否啟用新的建置目標或 Web API。',
            metric: 'Baseline'
          },
          {
            title: '用小範圍頁面試點框架能力',
            text: '選擇一條內容頁或設定頁驗證新特性，關注首屏、互動、可維護性和開發回饋速度。',
            metric: 'Pilot'
          },
          {
            title: '把效能和可訪問性納入驗收',
            text: '除了能跑通，還要看 LCP、CLS、鍵盤操作、語義結構和行動端版面是否達標。',
            metric: 'Quality'
          },
          {
            title: '沉澱為專案規範',
            text: '把試點結果寫成元件約定、資料約定和建置約定，避免新技術只停留在單次實驗。',
            metric: 'Standard'
          }
        ]
      }
    },
    en: {
      seo: {
        title: 'Home',
        siteName: 'Fei Mao · Frontend Engineer',
        description: 'Frontend engineering and product work by Fei Mao, focused on interface delivery, interaction details and maintainable systems.',
        ogDescription: 'Frontend engineering and product work backed by real project experience, technical capability and delivery methods.'
      },
      nav: {
        aria: 'Primary navigation',
        home: 'Back to home',
        brand: 'Fei Mao',
        mark: 'FM',
        tech: 'Home',
        lab: 'Project Work',
        radar: 'Radar',
        playbook: 'Tools',
        ai: 'AI Models',
        learning: 'Learn',
        posts: 'Posts',
        about: 'About',
        contact: 'Contact',
        language: 'Language',
        theme: 'Theme'
      },
      themes: {
        aurora: 'Aurora',
        paper: 'Paper',
        midnight: 'Midnight'
      },
      hero: {
        eyebrow: 'WEB Frontend Engineer / Product Work',
        title: 'Frontend Engineering & Product Work',
        lead: 'Fei Mao is good at cutting frontend complexity down to size: tactile interfaces, rhythmic interaction, and engineering that can keep evolving.',
        primary: 'Read posts',
        secondary: 'View stack',
        stats: {
          core: 'Taste',
          coreValue: 'Measured UI',
          motion: 'Rhythm',
          motionValue: 'Motion with restraint',
          focus: 'Delivery',
          focusValue: 'No loose ends'
        },
        signalAria: 'Author status',
        signalLabel: 'Now',
        signalValue: 'Iterating',
        signalText: 'Fei Mao hides the showmanship inside the details, so pages feel light, smooth, and easy to stay with.',
        chipsAria: 'Current focus areas',
        scroll: 'Go to stack'
      },
      heroHighlights: [
        {
          value: '3',
          label: 'Reading moods',
          text: 'Aurora, Paper, and Midnight shift the feeling of the same content.'
        },
        {
          value: '3',
          label: 'Language contexts',
          text: 'The same structure reads differently when the language and rhythm change.'
        },
        {
          value: '2',
          label: 'Tech trails',
          text: 'One trail tracks recent signals; the other asks how a technology actually lands.'
        }
      ],
      tech: {
        eyebrow: 'What Fei Mao Is Good At',
        title: 'Fei Mao’s craft is more than writing code',
        description: 'The real work is judgment: where to stay quiet, where to add drama, where to be strict, and where to keep polishing.',
        listAria: 'Fei Mao capability list'
      },
      lab: {
        eyebrow: 'Interface Lab',
        title: 'Products shaped as maintainable frontend systems',
        description: 'This is more than a list of tools. It organizes content, motion, quality checks, and technical judgment into a frontend workbench.',
        items: [
          {
            label: 'Content',
            title: 'Problem framing',
            text: 'Messy requirements get separated into information, state, interaction, and boundaries before code starts.',
            accent: 'teal'
          },
          {
            label: 'Motion',
            title: 'Useful restraint',
            text: 'Motion gets rhythm where it helps, and steps back where content needs room to stand.',
            accent: 'coral'
          },
          {
            label: 'Quality',
            title: 'Reliable delivery',
            text: 'A polished page still has to run, hold together, and stay maintainable after the first pass.',
            accent: 'amber'
          }
        ]
      },
      postsSection: {
        eyebrow: 'Selected Notes',
        title: 'Planned frontend topics',
        all: 'All',
        filters: 'Post category filters',
        read: 'View direction',
        readAria: 'View author profile'
      },
      about: {
        eyebrow: 'About',
        title: 'Fei Mao',
        text: 'This space keeps Fei Mao’s frontend judgment close to the interface: what is worth trying, what should wait, and what actually improves the first screen users see.',
        readiness: 'Fei Mao tags',
        badge: 'Steady / Sharp'
      },
      timelineSection: {
        eyebrow: 'Roadmap',
        title: 'Technical path'
      },
      subscribe: {
        eyebrow: 'Newsletter',
        title: 'Writing complex problems clearly',
        email: 'Email',
        placeholder: "you{'@'}example.com",
        button: 'Subscribe'
      },
      technologies: [
        {
          name: 'First-screen judgment',
          summary: 'Fast, stable, focused',
          detail: 'Knows what the first screen should say first, and which decoration should wait.',
          accent: 'teal'
        },
        {
          name: 'Component shaping',
          summary: 'Clear structure, clean edges',
          detail: 'Breaks complex interfaces into maintainable pieces so later changes do not shake the whole page.',
          accent: 'coral'
        },
        {
          name: 'Type awareness',
          summary: 'Less guessing, more contracts',
          detail: 'Makes data shape and UI state explicit so mistakes surface earlier.',
          accent: 'amber'
        },
        {
          name: 'Motion sequencing',
          summary: 'Rhythmic, not loud',
          detail: 'Animation is used to clarify hierarchy, direction, and feedback instead of showing off.',
          accent: 'violet'
        },
        {
          name: 'Engineering feel',
          summary: 'Fast to change, hard to break',
          detail: 'Values feedback speed, build stability, and clear project shape.',
          accent: 'lime'
        },
        {
          name: 'Experience polish',
          summary: 'SEO / A11y / Responsive',
          detail: 'Keeps mobile layout, accessibility, semantics, and small feedback details in the final pass.',
          accent: 'blue'
        }
      ],
      posts: [
        {
          title: 'Why the first screen should lead with the point',
          description: 'Fei Mao is shaping a way to decide what appears first, what should wait, and what should never slow the user down.',
          category: 'Performance',
          date: 'Planned',
          readTime: 'Outline'
        },
        {
          title: 'How scroll storytelling avoids feeling greasy',
          description: 'More motion is not better. Fei Mao cares about how density, speed, and reading rhythm work together.',
          category: 'Motion',
          date: 'Planned',
          readTime: 'Outline'
        },
        {
          title: 'Mobile interfaces should respect the thumb',
          description: 'Navigation, buttons, highlights, cards, and feedback should serve real gestures instead of shrinking desktop layouts.',
          category: 'Mobile',
          date: 'Planned',
          readTime: 'Outline'
        }
      ],
      timeline: [
        {
          year: '2024',
          title: 'Start with taste',
          text: 'Fei Mao sets the page tone first: restrained, layered, scannable, and still memorable.'
        },
        {
          year: '2025',
          title: 'Then polish the details',
          text: 'Language, themes, buttons, cards, and feedback should support reading instead of interrupting it.'
        },
        {
          year: '2026',
          title: 'Finally, keep judgment close',
          text: 'Recent frontend changes are shaped into a radar and a playbook: less hype, more landing path.'
        }
      ],
      techRadar: {
        seoTitle: 'Frontend Tech Radar',
        eyebrow: 'Frontend Radar',
        title: 'Recent frontend technology worth watching',
        description: 'A practical radar based on official framework, tooling, language, and web platform sources, organized for evaluation and adoption.',
        panelLabel: 'Update rule',
        panelValue: 'Official sources first',
        panelText: 'Frameworks, build tools, language changes, and platform capabilities are evaluated separately instead of chasing one trend.',
        items: [
          {
            title: 'Vite 7 and a clearer modern browser baseline',
            status: 'Adopt',
            text: 'Vite 7 keeps pushing modern build workflows and shifts defaults toward Baseline Widely Available, making browser targets easier to discuss.',
            tags: ['Vite', 'Build', 'Baseline'],
            source: 'vite.dev',
            href: 'https://vite.dev/blog/announcing-vite7'
          },
          {
            title: 'Vue 3.5 improves Composition API ergonomics',
            status: 'Adopt',
            text: 'Reactive props destructure, useTemplateRef, useId, and deferred Teleport make larger components and SSR pages easier to maintain.',
            tags: ['Vue 3.5', 'DX', 'SSR'],
            source: 'Vue Blog',
            href: 'https://blog.vuejs.org/posts/vue-3-5'
          },
          {
            title: 'React 19 reshapes Actions and form flows',
            status: 'Evaluate',
            text: 'React 19 brings async mutations, form submissions, optimistic updates, and Server Components workflows into a more unified model.',
            tags: ['React 19', 'Actions', 'Forms'],
            source: 'react.dev',
            href: 'https://react.dev/blog/2024/12/05/react-19'
          },
          {
            title: 'TypeScript 5.9 continues toolchain iteration',
            status: 'Track',
            text: 'TypeScript keeps evolving around module loading, editor experience, and type-checking performance, making it worth reviewing during framework upgrades.',
            tags: ['TypeScript', 'Tooling', 'Types'],
            source: 'TypeScript Blog',
            href: 'https://devblogs.microsoft.com/typescript/'
          },
          {
            title: 'Baseline becomes shared language for web capability',
            status: 'Adopt',
            text: 'Baseline is becoming a better team-level way to discuss when CSS, HTML, and Web API features are ready to use.',
            tags: ['Web Platform', 'MDN', 'Compatibility'],
            source: 'MDN',
            href: 'https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility'
          },
          {
            title: 'Nuxt keeps moving the full-stack boundary forward',
            status: 'Adopt',
            text: 'Nuxt continues to evolve around data fetching, prerendering, Nitro, and route rules for content sites and product surfaces.',
            tags: ['Nuxt', 'Nitro', 'SSR'],
            source: 'nuxt.com',
            href: 'https://nuxt.com/blog'
          }
        ]
      },
      playbook: {
        seoTitle: 'Frontend Adoption Playbook',
        eyebrow: 'Adoption Playbook',
        title: 'Turning new technology into an adoption path',
        description: 'Recent does not mean rewriting immediately. Treat it as baseline selection, pilots, validation, and migration rhythm.',
        cta: 'View tech radar',
        steps: [
          {
            title: 'Set browser and runtime baselines first',
            text: 'Clarify Node, browser, SSR, and fallback targets before enabling a new build target or web platform API.',
            metric: 'Baseline'
          },
          {
            title: 'Pilot framework capabilities on a small surface',
            text: 'Use one content page or settings flow to validate first paint, interaction, maintainability, and development feedback speed.',
            metric: 'Pilot'
          },
          {
            title: 'Make performance and accessibility part of acceptance',
            text: 'Passing functionality is not enough. Review LCP, CLS, keyboard flow, semantic structure, and mobile layout.',
            metric: 'Quality'
          },
          {
            title: 'Turn pilot results into project standards',
            text: 'Document component, data, and build conventions so the technology becomes practice instead of a one-off experiment.',
            metric: 'Standard'
          }
        ]
      }
    }
  }
}))
