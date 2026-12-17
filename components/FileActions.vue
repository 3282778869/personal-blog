<script setup lang="ts">
const props = defineProps<{ content: string; file: string; downloadOnly?: boolean }>()
const { record } = useStudioStats()
const status = ref('')
watch(() => props.content, () => { status.value = '' })
async function copy() {
  try { await navigator.clipboard.writeText(props.content); status.value = '已复制' }
  catch { status.value = '无法自动复制，请选中内容复制或下载。' }
}
function download() {
  const url = URL.createObjectURL(new Blob([props.content], { type: 'text/plain;charset=utf-8' }))
  const el = document.createElement('a')
  el.href = url
  el.download = props.file
  el.click()
  if (!props.downloadOnly) record('file')
  setTimeout(() => URL.revokeObjectURL(url), 3000)
}
</script>
<template>
  <div class="fm-row">
    <button v-if="!downloadOnly" class="fm-btn" type="button" @click="copy">复制内容</button>
    <button class="fm-btn alt" type="button" @click="download">{{ downloadOnly ? '导出项目' : '下载 ' + file }}</button>
    <span role="status">{{ status }}</span>
  </div>
</template>
