<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { getPostCategory, posts as postSource, skills } from '~/data/portfolio-content'

type HighlightItem = {
  value: string
  label: string
  text: string
}

type TimelineItem = {
  year: string
  title: string
  text: string
}

const pageRef = ref<HTMLElement | null>(null)
const activeCategory = ref('all')
const email = ref('')
const subscribeState = ref<'idle' | 'success' | 'error'>('idle')
const { locale, t, tm } = useI18n()

const heroHighlights = computed(() => tm('heroHighlights') as unknown as HighlightItem[])
const timeline = computed(() => tm('timeline') as unknown as TimelineItem[])
const technologies = skills
const skillAccents = ['teal', 'coral', 'amber', 'violet', 'lime', 'blue']
const posts = postSource.map(post => ({ ...post, category: getPostCategory(post.slug) }))
const postCategories = computed(() => ['all', ...new Set(posts.map((post) => post.category))])
const filteredPosts = computed(() =>
  activeCategory.value === 'all' ? posts : posts.filter((post) => post.category === activeCategory.value)
)

watch(locale, () => {
  activeCategory.value = 'all'
})

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.siteName'),
  ogDescription: () => t('seo.ogDescription'),
  ogImage: '/images/hero-bright-engineering.svg',
  twitterCard: 'summary_large_image'
})

useHead({
  titleTemplate: () => `%s · ${t('seo.siteName')}`
})

let removeClickListener: (() => void) | undefined
let cleanupMotion: (() => void) | undefined

onMounted(async () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const pointerHandler = (event: PointerEvent) => createClickBurst(event, reduceMotion ? undefined : window.__portfolioGsap)

  document.addEventListener('pointerdown', pointerHandler, { passive: true })
  removeClickListener = () => document.removeEventListener('pointerdown', pointerHandler)

  if (reduceMotion) {
    return
  }

  const gsapModule = await import('gsap')
  const scrollTriggerModule = await import('gsap/ScrollTrigger')
  const gsap = gsapModule.gsap
  const ScrollTrigger = scrollTriggerModule.ScrollTrigger

  window.__portfolioGsap = gsap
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

    gsap.utils.toArray<HTMLElement>('.highlight-card, .lab-card').forEach((card, index) => {
      gsap.from(card, {
        y: 34,
        opacity: 0,
        duration: 0.72,
        delay: index * 0.03,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 94%',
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
    window.__portfolioGsap = undefined
  }
})

onBeforeUnmount(() => {
  removeClickListener?.()
  cleanupMotion?.()
})

function createClickBurst(event: PointerEvent, gsap?: PortfolioGsap) {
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

function getCategoryLabel(category: string) {
  return category === 'all' ? t('postsSection.all') : category
}

function handleSubscribe() {
  subscribeState.value = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? 'success' : 'error'
}
</script>

<script lang="ts">
type PortfolioGsap = typeof import('gsap').gsap

declare global {
  interface Window {
    __portfolioGsap?: PortfolioGsap
  }
}
</script>

<template>
  <main id="main-content" ref="pageRef" class="site-shell" tabindex="-1">
    <SiteNav />

    <section id="top" class="hero" aria-labelledby="hero-title">
      <div class="hero__image" aria-hidden="true">
        <img
          src="/images/hero-bright-engineering.svg"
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
          <p class="eyebrow" data-hero-in>{{ t('hero.eyebrow') }}</p>
          <h1 id="hero-title" data-hero-in>{{ t('hero.title') }}</h1>
          <p class="hero__lead" data-hero-in>
            {{ t('hero.lead') }}
          </p>
          <div class="hero__actions" data-hero-in>
            <a class="button button--primary" href="#posts">{{ t('hero.primary') }}</a>
            <a class="button button--ghost" href="#tech">{{ t('hero.secondary') }}</a>
          </div>
          <dl class="hero__stats" data-hero-in>
            <div>
              <dt>{{ t('hero.stats.core') }}</dt>
              <dd>{{ t('hero.stats.coreValue') }}</dd>
            </div>
            <div>
              <dt>{{ t('hero.stats.motion') }}</dt>
              <dd>{{ t('hero.stats.motionValue') }}</dd>
            </div>
            <div>
              <dt>{{ t('hero.stats.focus') }}</dt>
              <dd>{{ t('hero.stats.focusValue') }}</dd>
            </div>
          </dl>
          <div class="hero-highlights" data-hero-in>
            <article v-for="item in heroHighlights" :key="item.label" class="highlight-card">
              <strong>{{ item.value }}</strong>
              <span>{{ item.label }}</span>
              <p>{{ item.text }}</p>
            </article>
          </div>
        </div>

        <aside class="signal-panel" :aria-label="t('hero.signalAria')">
          <div class="signal-panel__top">
            <span>{{ t('hero.signalLabel') }}</span>
            <strong>{{ t('hero.signalValue') }}</strong>
          </div>
          <p>{{ t('hero.signalText') }}</p>
          <div class="signal-panel__chips" :aria-label="t('hero.chipsAria')">
            <span>Vue 3</span>
            <span>TypeScript</span>
            <span>Nuxt 3</span>
            <span>Electron</span>
          </div>
        </aside>
      </div>

      <a class="scroll-cue" href="#tech" :aria-label="t('hero.scroll')">
        <span />
      </a>
    </section>

    <section id="tech" class="section tech-section" aria-labelledby="tech-title">
      <div class="section__heading" data-reveal>
        <p class="eyebrow">{{ t('tech.eyebrow') }}</p>
        <h2 id="tech-title">{{ t('tech.title') }}</h2>
        <p>
          {{ t('tech.description') }}
        </p>
      </div>

      <div class="tech-grid" :aria-label="t('tech.listAria')">
        <article
          v-for="(tech, index) in technologies"
          :key="tech.name"
          class="tech-card"
          :data-accent="skillAccents[index]"
        >
          <div class="tech-card__header">
            <h3>{{ tech.name }}</h3>
            <span>{{ tech.summary }}</span>
          </div>
          <p>{{ tech.detail }}</p>
          <NuxtLink class="tech-card__link" :to="`/skills/${tech.slug}`">查看能力详情 →</NuxtLink>
        </article>
      </div>
    </section>

    <section id="posts" class="section posts-section" aria-labelledby="posts-title">
      <div class="section__heading" data-reveal>
        <p class="eyebrow">{{ t('postsSection.eyebrow') }}</p>
        <h2 id="posts-title">{{ t('postsSection.title') }}</h2>
        <p>{{ t('postsSection.description') }}</p>
      </div>

      <div class="post-filters" :aria-label="t('postsSection.filters')">
        <button
          v-for="category in postCategories"
          :key="category"
          type="button"
          :class="{ 'is-active': activeCategory === category }"
          :aria-pressed="activeCategory === category"
          @click="activeCategory = category"
        >
          {{ getCategoryLabel(category) }}
        </button>
      </div>

      <div class="post-grid">
        <article v-for="post in filteredPosts" :key="post.title" class="post-card">
          <div class="post-card__meta">
            <span>{{ post.category }}</span>
            <time>{{ post.date }}</time>
          </div>
          <h3>{{ post.title }}</h3>
          <p>{{ post.description }}</p>
          <div class="post-card__footer">
            <NuxtLink :to="`/posts/${post.slug}`" :aria-label="`阅读：${post.title}`">阅读全文</NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <section id="about" class="profile-band" aria-labelledby="about-title" data-reveal>
      <div>
        <p class="eyebrow">{{ t('about.eyebrow') }}</p>
        <h2 id="about-title">{{ t('about.title') }}</h2>
        <p>
          {{ t('about.text') }}
        </p>
      </div>
      <div class="profile-band__panel">
        <span>{{ t('about.readiness') }}</span>
        <div class="profile-band__meter" aria-hidden="true">
          <span />
        </div>
        <strong>{{ t('about.badge') }}</strong>
      </div>
    </section>

    <section class="section timeline-section" aria-labelledby="timeline-title">
      <div class="section__heading" data-reveal>
        <p class="eyebrow">{{ t('timelineSection.eyebrow') }}</p>
        <h2 id="timeline-title">{{ t('timelineSection.title') }}</h2>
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
        <p class="eyebrow">{{ t('subscribe.eyebrow') }}</p>
        <h2 id="subscribe-title">{{ t('subscribe.title') }}</h2>
      </div>
      <form class="subscribe-form" novalidate @submit.prevent="handleSubscribe">
        <label class="sr-only" for="email">{{ t('subscribe.email') }}</label>
        <input id="email" v-model="email" type="email" :placeholder="t('subscribe.placeholder')" autocomplete="email" :aria-invalid="subscribeState === 'error'" aria-describedby="subscribe-status">
        <button type="submit">{{ t('subscribe.button') }}</button>
        <p id="subscribe-status" class="subscribe-form__status" :class="`is-${subscribeState}`" aria-live="polite">
          <template v-if="subscribeState === 'success'">谢谢，订阅投递功能正在准备中。</template>
          <template v-else-if="subscribeState === 'error'">请输入有效的邮箱地址。</template>
        </p>
      </form>
    </section>
    <SiteFooter />
  </main>
</template>
