<script setup lang="ts">
// 页面 = 入口层（≈ 后端模板的 handler）：构造实现、注入功能、渲染组件。
import GreetingMessage from '../../features/greeting/GreetingMessage.vue';
import { useGreeting } from '../../features/greeting/useGreeting';
import { SystemClock } from '../../shared/api/systemClock';

const { name, message } = useGreeting(new SystemClock()); // 组装只发生在 app：repo 注入 logic
</script>

<template>
  <main>
    <h1>__project_name__</h1>
    <label>
      名字
      <input v-model="name" />
    </label>
    <GreetingMessage :message="message" />
  </main>
</template>
