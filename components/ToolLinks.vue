<script setup lang="ts">
import { tools } from '~/data/studio'
</script>
<template>
  <div class="fm-grid four">
    <NuxtLink class="fm-card" v-for="item in tools" :key="item.id" :to="'/tools/'+item.id">
      <small>{{ item.file }} ↗</small><h3>{{ item.name }}</h3><p>{{ item.text }}</p>
    </NuxtLink>
  </div>
</template>
