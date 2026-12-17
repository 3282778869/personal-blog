import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import '~/assets/css/studio.scss'
import '~/assets/css/support.scss'
import '~/assets/css/console.scss'

const app = createApp(App)
app.use(router)
router.isReady().then(() => app.mount('#app'))
