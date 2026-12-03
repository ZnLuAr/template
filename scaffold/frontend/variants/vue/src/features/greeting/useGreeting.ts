/**
 * composable = logic 层的响应式外壳：持有 Greeter、暴露状态；不关心 Clock 的实现来源。
 */

import { computed, ref } from 'vue';
import type { Clock } from './clock';
import { Greeter } from './greeter';

/** 用给定时钟构造问候功能；name 可变，message 随之重算。 */
export function useGreeting(clock: Clock) {
  const greeter = new Greeter(clock);
  const name = ref('world');
  const message = computed(() => greeter.greet(name.value));
  return { name, message };
}
