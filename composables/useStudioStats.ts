// Keep personal activity counts on this device. No identifiers or form content.
export function useStudioStats() {
  const stats = useState('studio-stats', () => ({ lastDay: '', days: 0, files: 0 }))
  function record(action: 'visit' | 'file') {
    try {
      const key = 'fm:stats:v1'
      const today = new Date().toLocaleDateString('sv-SE')
      const saved = JSON.parse(localStorage.getItem(key) ?? '{}')
      stats.value = {
        lastDay: today,
        days: (Number.isSafeInteger(saved.days) ? saved.days : 0) + Number(saved.lastDay !== today),
        files: (Number.isSafeInteger(saved.files) ? saved.files : 0) + Number(action === 'file')
      }
      localStorage.setItem(key, JSON.stringify(stats.value))
    } catch {
      // Private browsing or unavailable storage must not block project work.
    }
  }
  return { stats, record }
}
