<script setup lang="ts">
// 应用壳：导航 + 路由出口；不承载业务。
</script>

<template>
  <nav>
    <RouterLink to="/">问候</RouterLink>
    <RouterLink to="/about">关于</RouterLink>
  </nav>
  <RouterView />
</template>
