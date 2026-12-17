import { createRouter, createWebHistory } from 'vue-router'
import Tickets from './views/Tickets.vue'
import Ticket from './views/Ticket.vue'
import Traffic from './views/traffic.vue'
import Settings from './views/settings.vue'
import Logs from './views/logs.vue'

export const links = [
  { name: '工单', path: '/console/tickets', component: Tickets },
  { name: '访问统计', path: '/console/traffic', component: Traffic },
  { name: '服务设置', path: '/console/settings', component: Settings },
  { name: '操作记录', path: '/console/logs', component: Logs }
]
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...links,
    { name: '工单详情', path: links[0].path + '/:id', component: Ticket },
    { path: '/:pathMatch(.*)*', redirect: {name:'工单'} }
  ],
  scrollBehavior: (_to, _from, saved) => saved || { top: 0 }
})
