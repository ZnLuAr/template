import { createRouter, createWebHistory } from 'vue-router';
import AboutPage from './pages/AboutPage.vue';
import GreetingPage from './pages/GreetingPage.vue';

// 路由表：页面（app/pages）是唯一与路由耦合的层；新增页面 = 加一行。
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: GreetingPage },
    { path: '/about', component: AboutPage },
  ],
});
