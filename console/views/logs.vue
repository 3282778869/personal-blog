<script setup lang="ts">
import {when} from '~/utils/support'
import {useDesk} from '~/console/desk'
const {board}=useDesk()
const actions:Record<string,string>={view:'查看工单',create:'提交工单',settings:'更新服务设置'}
</script>
<template>
<section class="desk-queue">
  <h2>最近 100 条操作</h2>
  <div class="desk-log" v-for="(l,i) in board.Logs" :key="i">
    <time>{{ when(l.At) }}</time><strong>{{ l.Actor==='admin'?'站长':l.Actor==='system'?'系统':'客户' }}</strong>
    <span>{{ actions[l.Action]||l.Action }}</span><span>{{ l.ID }}</span>
  </div>
</section>
</template>
