import type { App } from 'vue'

// import { setupDirective } from '@/directive'  // 自定义指令
import { setupRouter } from '@/router'
import { setupStore } from '@/store'
import { setupElIcons } from './icons'
import { setupPermission } from './permission'
// import webSocketManager from '@/utils/websocket'
// import { InstallCodeMirror } from 'codemirror-editor-vue3'

export default {
  install(app: App<Element>) {
    // 自定义指令(directive)
    // setupDirective(app)
    // 路由(router)
    setupRouter(app)
    // 状态管理(store)
    setupStore(app)
    // Element-plus图标
    setupElIcons(app)
    // 路由守卫
    setupPermission()
    // 初始化 WebSocket
    // webSocketManager.setupWebSocket()
    // 注册 CodeMirror
    // app.use(InstallCodeMirror)
  },
}
