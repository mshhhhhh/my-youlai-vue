import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setupPermission } from './permission'; // 假设 permission 放在 src/utils 目录下

import App from './App.vue'
import router from './router'
// src/main.ts
import 'virtual:svg-icons-register';

const app = createApp(App)
// 设置权限
setupPermission();
app.use(createPinia())
app.use(router)

app.mount('#app')

