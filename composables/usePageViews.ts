export function usePageViews() {
  const route = useRoute()
  const enabled = useRuntimeConfig().public.goBackend
  let pending = false
  let queue = Promise.resolve()
  async function report(path: string) {
    await fetch('/api/v1/support/visit', {
      method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
      headers: { 'X-Feimao': 'studio', 'Content-Type': 'application/json' },
      body: JSON.stringify({ Path: path }),
      signal: AbortSignal.timeout(8000)
    })
  }
  function visible() {
    if (!pending || document.hidden) return
    pending = false
    const path = route.path.replace(/\/+$/, '') || '/'
    if (path.startsWith('/support/tickets') || path === '/console' || path.startsWith('/console/') || location.hostname === 'console.feimao2005.com') return
    queue = queue.then(() => report(path)).catch(() => {})
  }
  let stop: (() => void) | undefined
  onMounted(() => {
    if (!enabled || navigator.doNotTrack === '1') return
    stop = watch(() => route.path, () => { pending = true; visible() }, { immediate: true })
    document.addEventListener('visibilitychange', visible)
  })
  onBeforeUnmount(() => {
    stop?.()
    document.removeEventListener('visibilitychange', visible)
  })
}

export function trackUsage(action:string){
 if(!import.meta.client||navigator.doNotTrack==='1'||!useRuntimeConfig().public.goBackend)return
 fetch('/api/v1/support/usage',{
  method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,
  headers:{'X-Feimao':'studio','Content-Type':'application/json'},
  body:JSON.stringify({Action:action})
 }).catch(()=>{})
}
