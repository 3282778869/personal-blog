<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

type TechItem = {
  name: string
  summary: string
  detail: string
  accent: string
}

type PostItem = {
  title: string
  description: string
  category: string
  date: string
  readTime: string
}

type TimelineItem = {
  year: string
  title: string
  text: string
}

const pageRef = ref<HTMLElement | null>(null)

const technologies: TechItem[] = [
  {
    name: 'Nuxt 3',
    summary: 'SSR / Nitro / Route Rules',
    detail: '用服务端渲染承接首屏内容，结合预渲染、资源压缩和元信息优化，让博客打开更快。',
    accent: 'teal'
  },
  {
    name: 'Vue 3',
    summary: 'Composition API / SFC',
    detail: '组件结构保持轻量，页面数据可直接参与 SSR，交互逻辑在客户端按需激活。',
    accent: 'coral'
  },
  {
    name: 'TypeScript',
    summary: 'Typed Content Model',
    detail: '文章、技术栈、时间线都保留类型约束，后续接内容系统时更容易扩展。',
    accent: 'amber'
  },
  {
    name: 'GSAP',
    summary: 'ScrollTrigger / Motion',
    detail: '首屏入场、滚动显现、卡片错层和点击粒子都由 GSAP 驱动，并尊重系统减弱动画设置。',
    accent: 'violet'
  },
  {
    name: 'Vite',
    summary: 'Fast Dev / Optimized Bundles',
    detail: 'Nuxt 默认开发体验很快，适合个人博客持续迭代视觉实验和交互细节。',
    accent: 'lime'
  },
  {
    name: 'Web Performance',
    summary: 'SEO / A11y / Responsive',
    detail: '首屏图预加载、语义化结构、移动端布局和 content-visibility 共同减少无效渲染成本。',
    accent: 'blue'
  }
]

const posts: PostItem[] = [
  {
    title: 'Nuxt 3 SSR 首屏优化笔记',
    description: '从页面数据、Head 元信息、静态资源预加载和 Nitro 规则入手，整理个人博客的首屏体验。',
    category: 'SSR',
    date: '2026.06.11',
    readTime: '8 min'
  },
  {
    title: '用 GSAP 做有节奏的滚动叙事',
    description: 'ScrollTrigger 不只是淡入淡出，关键是让内容密度、动效速度和阅读节奏互相配合。',
    category: 'Motion',
    date: '2026.05.29',
    readTime: '6 min'
  },
  {
    title: '移动端博客界面的触感设计',
    description: '导航、按钮、高亮、卡片和点击反馈都应该照顾拇指操作，而不是只缩小桌面布局。',
    category: 'Mobile',
    date: '2026.05.04',
    readTime: '5 min'
  }
]

const timeline: TimelineItem[] = [
  {
    year: '2024',
    title: '从业务页面走向工程化',
    text: '开始把组件拆分、状态管理、构建速度和团队协作视为同一件事。'
  },
  {
    year: '2025',
    title: '专注性能和动效表达',
    text: '持续研究 SSR、首屏指标、动画编排，以及如何让视觉服务于内容。'
  },
  {
    year: '2026',
    title: '把博客变成前端实验室',
    text: '用 Nuxt 3 记录技术判断，也把每次交互实验沉淀成可复用的页面经验。'
  }
]

useServerSeoMeta({
  title: '首页',
  description: '肥猫的个人前端博客，记录 Nuxt 3 SSR、Vue、TypeScript、GSAP 动效和前端性能实践。',
  ogTitle: '肥猫的前端札记',
  ogDescription: '一个使用 Nuxt 3 SSR 和 GSAP 打造的花哨个人博客首页。',
  ogImage: '/images/hero-tech-blog.png',
  twitterCard: 'summary_large_image'
})

useHead({
  bodyAttrs: {
    class: 'blog-home'
  }
})

let removeClickListener: (() => void) | undefined
let cleanupMotion: (() => void) | undefined

onMounted(async () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const pointerHandler = (event: PointerEvent) => createClickBurst(event, reduceMotion ? undefined : window.__blogGsap)

  document.addEventListener('pointerdown', pointerHandler, { passive: true })
  removeClickListener = () => document.removeEventListener('pointerdown', pointerHandler)

  if (reduceMotion) {
    return
  }

  const gsapModule = await import('gsap')
  const scrollTriggerModule = await import('gsap/ScrollTrigger')
  const gsap = gsapModule.gsap
  const ScrollTrigger = scrollTriggerModule.ScrollTrigger

  window.__blogGsap = gsap
  gsap.registerPlugin(ScrollTrigger)

  const context = gsap.context(() => {
    gsap.set('[data-hero-in]', { y: 36, opacity: 0 })
    gsap.set('.signal-panel', { y: 30, opacity: 0, rotateX: 8 })

    gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .to('[data-hero-in]', { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 })
      .to('.signal-panel', { y: 0, opacity: 1, rotateX: 0, duration: 0.75 }, '-=0.45')

    gsap.to('.hero__image img', {
      yPercent: 10,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    })

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
      gsap.from(element, {
        y: 58,
        opacity: 0,
        rotateX: 6,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 92%',
          toggleActions: 'play none none reverse'
        }
      })
    })

    gsap.utils.toArray<HTMLElement>('.tech-card').forEach((card, index) => {
      gsap.from(card, {
        y: 44,
        opacity: 0,
        rotate: index % 2 === 0 ? -1.5 : 1.5,
        duration: 0.75,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: card,
          start: 'top 92%',
          toggleActions: 'play none none reverse'
        }
      })
    })

    gsap.utils.toArray<HTMLElement>('.post-card').forEach((card, index) => {
      gsap.from(card, {
        xPercent: index % 2 === 0 ? -7 : 7,
        y: 38,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 92%',
          toggleActions: 'play none none reverse'
        }
      })
    })

    gsap.from('.profile-band__meter span', {
      scaleX: 0,
      duration: 1.2,
      ease: 'power3.out',
      transformOrigin: 'left center',
      scrollTrigger: {
        trigger: '.profile-band',
        start: 'top 72%',
        toggleActions: 'play none none reverse'
      }
    })

    gsap.to('.timeline__progress', {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 72%',
        end: 'bottom 46%',
        scrub: true
      }
    })

    gsap.to('.top-nav', {
      backgroundColor: 'rgba(13, 14, 18, 0.82)',
      borderColor: 'rgba(255, 255, 255, 0.16)',
      boxShadow: '0 18px 60px rgba(0, 0, 0, 0.26)',
      scrollTrigger: {
        trigger: '.hero',
        start: '20% top',
        end: 'bottom top',
        scrub: true
      }
    })
  }, pageRef.value ?? undefined)

  cleanupMotion = () => {
    context.revert()
    window.__blogGsap = undefined
  }
})

onBeforeUnmount(() => {
  removeClickListener?.()
  cleanupMotion?.()
})

function createClickBurst(event: PointerEvent, gsap?: BlogGsap) {
  const target = event.target as HTMLElement | null

  if (target?.closest('input, textarea, select')) {
    return
  }

  const burst = document.createElement('span')
  const ring = document.createElement('span')
  const particles = Array.from({ length: 10 }, () => document.createElement('span'))

  burst.className = 'click-burst'
  ring.className = 'click-burst__ring'
  burst.style.left = `${event.clientX}px`
  burst.style.top = `${event.clientY}px`
  burst.appendChild(ring)

  particles.forEach((particle, index) => {
    particle.className = 'click-burst__dot'
    particle.style.setProperty('--angle', `${index * 36}deg`)
    burst.appendChild(particle)
  })

  document.body.appendChild(burst)

  if (!gsap) {
    window.setTimeout(() => burst.remove(), 520)
    return
  }

  const dots = burst.querySelectorAll('.click-burst__dot')

  gsap
    .timeline({
      onComplete: () => burst.remove()
    })
    .fromTo(ring, { scale: 0.25, opacity: 0.9 }, { scale: 1.8, opacity: 0, duration: 0.55, ease: 'power2.out' }, 0)
    .fromTo(
      dots,
      { x: 0, y: 0, opacity: 1, scale: 0.85 },
      {
        x: (_index: number, element: Element) => Math.cos(getParticleAngle(element)) * 38,
        y: (_index: number, element: Element) => Math.sin(getParticleAngle(element)) * 38,
        opacity: 0,
        scale: 0.2,
        stagger: 0.01,
        duration: 0.55,
        ease: 'power3.out'
      },
      0.02
    )
}

function getParticleAngle(element: Element) {
  const value = getComputedStyle(element).getPropertyValue('--angle').trim()
  const degrees = Number.parseFloat(value)

  return Number.isFinite(degrees) ? (degrees * Math.PI) / 180 : 0
}
</script>

<script lang="ts">
type BlogGsap = typeof import('gsap').gsap

declare global {
  interface Window {
    __blogGsap?: BlogGsap
  }
}
</script>

<template>
  <main ref="pageRef" class="site-shell">
    <nav class="top-nav" aria-label="主导航">
      <a class="brand" href="#top" aria-label="返回首页">
        <span class="brand__mark">肥</span>
        <span class="brand__text">肥猫</span>
      </a>
      <div class="nav-links">
        <a href="#tech">技术栈</a>
        <a href="#posts">文章</a>
        <a href="#about">关于</a>
      </div>
      <a class="nav-action" href="mailto:hello@feimao.dev">联系</a>
    </nav>

    <section id="top" class="hero" aria-labelledby="hero-title">
      <div class="hero__image" aria-hidden="true">
        <img
          src="/images/hero-tech-blog.png"
          width="1536"
          height="1024"
          alt=""
          fetchpriority="high"
          decoding="async"
        >
      </div>
      <div class="hero__veil" aria-hidden="true" />

      <div class="hero__inner">
        <div class="hero__copy">
          <p class="eyebrow" data-hero-in>个人博客 / 前端实验室</p>
          <h1 id="hero-title" data-hero-in>肥猫的前端札记</h1>
          <p class="hero__lead" data-hero-in>
            我写 Nuxt、Vue、动效、性能和工程化，也把每一次页面实验变成可以复盘的技术笔记。
          </p>
          <div class="hero__actions" data-hero-in>
            <a class="button button--primary" href="#posts">阅读文章</a>
            <a class="button button--ghost" href="#tech">查看技术</a>
          </div>
          <dl class="hero__stats" data-hero-in>
            <div>
              <dt>Core</dt>
              <dd>Nuxt 3 SSR</dd>
            </div>
            <div>
              <dt>Motion</dt>
              <dd>GSAP</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Frontend</dd>
            </div>
          </dl>
        </div>

        <aside class="signal-panel" aria-label="作者状态">
          <div class="signal-panel__top">
            <span>Now</span>
            <strong>Building</strong>
          </div>
          <p>用 SSR 保住首屏，用动效放大表达，用细节照顾移动端体验。</p>
          <div class="signal-panel__chips" aria-label="当前关注方向">
            <span>SEO</span>
            <span>Motion</span>
            <span>DX</span>
            <span>A11y</span>
          </div>
        </aside>
      </div>

      <a class="scroll-cue" href="#tech" aria-label="前往技术栈">
        <span />
      </a>
    </section>

    <section id="tech" class="section tech-section" aria-labelledby="tech-title">
      <div class="section__heading" data-reveal>
        <p class="eyebrow">Frontend Stack</p>
        <h2 id="tech-title">前端需要的技术，我都放在这里</h2>
        <p>
          这个博客本身使用 Nuxt 3 SSR、Vue 3、TypeScript 和 GSAP 搭建，后续也适合继续接入内容管理、搜索和评论。
        </p>
      </div>

      <div class="tech-grid" aria-label="技术栈列表">
        <article
          v-for="tech in technologies"
          :key="tech.name"
          class="tech-card"
          :data-accent="tech.accent"
        >
          <div class="tech-card__header">
            <h3>{{ tech.name }}</h3>
            <span>{{ tech.summary }}</span>
          </div>
          <p>{{ tech.detail }}</p>
        </article>
      </div>
    </section>

    <section id="posts" class="section posts-section" aria-labelledby="posts-title">
      <div class="section__heading" data-reveal>
        <p class="eyebrow">Selected Notes</p>
        <h2 id="posts-title">最近写下的前端观察</h2>
      </div>

      <div class="post-grid">
        <article v-for="post in posts" :key="post.title" class="post-card">
          <div class="post-card__meta">
            <span>{{ post.category }}</span>
            <time>{{ post.date }}</time>
          </div>
          <h3>{{ post.title }}</h3>
          <p>{{ post.description }}</p>
          <div class="post-card__footer">
            <span>{{ post.readTime }}</span>
            <a href="#about" aria-label="查看作者介绍">Read</a>
          </div>
        </article>
      </div>
    </section>

    <section id="about" class="profile-band" aria-labelledby="about-title" data-reveal>
      <div>
        <p class="eyebrow">About</p>
        <h2 id="about-title">肥猫 / Fei Mao</h2>
        <p>
          前端开发者，偏爱有质感的界面、稳定的工程结构和真实可感的交互反馈。这个博客会持续记录我对
          Nuxt、Vue、动画、性能和产品体验的实践。
        </p>
      </div>
      <div class="profile-band__panel">
        <span>SSR Readiness</span>
        <div class="profile-band__meter" aria-hidden="true">
          <span />
        </div>
        <strong>96%</strong>
      </div>
    </section>

    <section class="section timeline-section" aria-labelledby="timeline-title">
      <div class="section__heading" data-reveal>
        <p class="eyebrow">Roadmap</p>
        <h2 id="timeline-title">技术路径</h2>
      </div>

      <div class="timeline">
        <span class="timeline__progress" aria-hidden="true" />
        <article v-for="item in timeline" :key="item.year" class="timeline__item" data-reveal>
          <span>{{ item.year }}</span>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="subscribe-section" aria-labelledby="subscribe-title" data-reveal>
      <div>
        <p class="eyebrow">Newsletter</p>
        <h2 id="subscribe-title">把复杂问题写清楚</h2>
      </div>
      <form class="subscribe-form">
        <label class="sr-only" for="email">邮箱</label>
        <input id="email" type="email" placeholder="you@example.com" autocomplete="email">
        <button type="submit">订阅</button>
      </form>
    </section>
  </main>
</template>
