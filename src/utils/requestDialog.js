import { createApp } from 'vue'
import freezeDialog from '@/components/Dialog/freezeDialog.vue'
import router from '@/router'

export function showCustomDialog(msg, redirectUrl) {
  // 创建一个 Vue 应用实例
  const app = createApp(freezeDialog, {
    message: msg,
    redirectUrl: redirectUrl
  })

  const container = document.createElement('div')
  document.body.appendChild(container)

  // 挂载 Vue 应用实例
  app.use(router)
  app.mount(container)
}
