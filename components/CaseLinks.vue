<template>
  <div class="fm-grid cases">
    <NuxtLink to="/cases/timememo" class="fm-card case"><img src="/images/timememo.png" alt="拾光岁笺的首页、日历和个人中心" loading="lazy"><small>微信小程序 · TypeScript + Go</small><h3>拾光岁笺 ↗</h3><p>用日历串起日记、收支与体重，看看补录、统计和多设备编辑如何配合。</p></NuxtLink>
    <NuxtLink to="/cases/feimao" class="fm-card case"><img src="/images/launch.svg" alt="" loading="lazy"><small>网站开发 · Nuxt 3</small><h3>肥猫开发指南 ↗</h3><p>从本地项目备份到上线后的工单回复，拆解 Nuxt、Vue 和 Go 的分工。</p></NuxtLink>
    <NuxtLink to="/cases/painting" class="fm-card case"><img src="/images/painting.png" alt="画里寻物游戏分享封面" loading="lazy"><small>微信小游戏 · 触控交互</small><h3>画里寻物 ↗</h3><p>十幅画藏着 141 件物品。双指缩放时，怎样让纸鹤留在指尖，又避免误触？</p></NuxtLink>
  </div>
</template>
<style scoped>
@media(min-width:901px){.fm .fm-grid.cases{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:900px){.fm .fm-grid.cases{grid-template-columns:minmax(0,1fr)}}
</style>
