<script setup lang="ts">
// 组件 = 纯展示：props 进、事件出；零 IO、零组装（铁律见 CLAUDE.md 与 docs/standards/frontend.md）。
defineProps<{ message: string }>();
</script>

<template>
  <p class="greeting">{{ message }}</p>
</template>
