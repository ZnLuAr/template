import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router';

// 入口：构造应用并装配路由（组装只发生在 app 层）。
createApp(App).use(router).mount('#app');
