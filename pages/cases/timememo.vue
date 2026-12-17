<script setup lang="ts">
const screens = [
  { name: '首页', text: '早上称体重，中午记午餐，傍晚写日记。三条记录按时间倒序排列，今天花了多少钱也能在页首看到。' },
  { name: '日历', text: '点选 12 月 17 日，就能把散步日记和午餐支出放回同一天。想补记昨天的车费，先点昨天，再点「添加记录」。' },
  { name: '我的', text: '近两周一共记录了 7 天。点进回顾，挑一天回到日历。想单独看支出或体重变化，就打开「数据统计」。' }
]
const current = ref(0)
</script>
<template>
  <StudioPage label="项目案例 / 微信小程序" title="拾光岁笺" intro="把日记、收支、体重和重要日期放进同一本日历。只记得那天去湖边散了步，也能顺着日记找到午餐花了多少钱。">
    <article class="fm-panel story">
      <section class="preview">
        <img src="/images/timememo.png" :style="{objectPosition: ['0%', '50%', '100%'][current]}" :alt="'拾光岁笺'+screens[current].name+'界面示例'">
        <div>
          <small>界面预览 · 示例数据</small>
          <h2>12 月 17 日的一天</h2>
          <div class="fm-row" role="group" aria-label="切换界面预览">
            <button v-for="(screen,i) in screens" :key="screen.name" type="button" class="fm-btn" :class="{alt:i!==current}" :aria-pressed="i===current" @click="current=i">{{ screen.name }}</button>
          </div>
          <p aria-live="polite">{{ screens[current].text }}</p>
        </div>
      </section>
      <h2>为什么只留三个底部入口</h2>
      <p>记一笔钱时，最重要的是快。回想上周末做了什么时，最有用的线索往往是日期。于是首页提供写日记、记一笔、记体重和重要日期等快捷入口，日历负责按天查找，「我的」收纳回顾、统计和偏好设置。</p>
      <p>不同的人需要的入口也不同。例如经期记录默认关闭，需要时可以从「我的」进入「首页管理」开启。之后关掉这个入口，已经记下的内容仍会保留。</p>
      <h2>一笔午餐，三个地方要对得上</h2>
      <p>示例里的午餐花了 32.50 元。微信原生小程序把金额转换为 3250 分交给 Go 服务，后端使用 MySQL 存储。用整数分计算合计，可以避开小数累加的误差。</p>
      <p>验收时，把这笔午餐改成 30 元。回到日历核对明细，再看首页和月度统计。若这笔消费发生在今天，今日支出和本月支出都应减少 2.50 元。再把它移到上个月，检查两个月的合计是否一起变化。</p>
      <h2>同一天称了两次，折线画哪个点</h2>
      <p>早上 52.6 千克，晚上 53 千克，两次称重都有意义。日历保留两条记录，趋势图按天取最后一次，显示 53 千克。第二天没有称重，折线就在那里断开，避免让人误以为当天也测过。</p>
      <h2>旧页面能覆盖刚改好的日记吗</h2>
      <p>假设两台设备打开了同一篇日记。第一台已经保存了新段落，第二台还停在旧版本。修改和删除请求会通过 <code>If-Match</code> 带上读取时的版本号。版本过期时，服务返回 409，编辑页提示重新加载会放弃本次编辑，由用户决定是否继续。</p>
      <h2>提醒能送到哪里</h2>
      <p>首页能看到近期事项，例如距离妈妈的生日还有 9 天。目前提醒只在小程序内展示，尚未接入微信订阅消息或公众号推送。</p>
      <div class="fm-row">
        <NuxtLink class="fm-link" to="/learning-guide/go">学习 Go 后端开发 →</NuxtLink>
        <NuxtLink class="fm-link" to="/cases">返回项目案例 →</NuxtLink>
      </div>
    </article>
  </StudioPage>
</template>
<style scoped>
.preview {display:grid;grid-template-columns: minmax(0, 42%) 1fr;gap:28px;align-items:center}
.story .preview img {display:block;max-height:none;width:min(100%,240px);aspect-ratio:406/866;object-fit:cover}
.preview h2,.preview .fm-row {margin:16px 0}
.preview .fm-btn {padding:0 14px;min-height:42px}
@media(max-width:680px){
  .preview {display:flex;flex-direction:column-reverse;gap:16px}
}
</style>
