<script setup lang="ts">
import {footers} from '~/data/navigation'
</script>
<template>
 <footer class="v-footer">
  <nav aria-label="页尾导航">
   <div v-for="group in footers" :key="group.title">
    <strong>{{ group.title }}</strong>
    <NuxtLink v-for="d in group.items" :key="d.path" :to="d.path">{{ d.title }}</NuxtLink>
    <a v-if="group.title==='关于网站'" href="mailto:pini001206@163.com">联系肥猫</a>
   </div>
  </nav>
  <div>© {{ new Date().getFullYear() }} 肥猫开发指南</div>
 </footer>
</template>
