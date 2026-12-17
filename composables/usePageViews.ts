// Only the last counted Beijing date stays on this device. Send no cookies or referrer.
export function usePageViews() {
  const route = useRoute()
  const enabled = useRuntimeConfig().public.goBackend
  let pending = false
  let queue = Promise.resolve()
  const key = 'fm:views:day'
  async function report(path: string) {
    let LastDay = 'disabled'
    try { LastDay = localStorage.getItem(key) || '' } catch {}
    const res = await fetch('/api/v1/support/visit', {
      method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
      headers: { 'X-Feimao': 'studio', 'Content-Type': 'application/json' },
      body: JSON.stringify({ Path: path, LastDay }),
      signal: AbortSignal.timeout(8000)
    })
    if (res.status === 200) {
      const data = await res.json()
      if (/^\d{4}-\d\d-\d\d$/.test(data.day)) localStorage.setItem(key, data.day)
    }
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
