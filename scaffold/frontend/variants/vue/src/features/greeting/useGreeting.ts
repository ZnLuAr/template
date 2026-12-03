import { computed, ref, type ComputedRef, type Ref } from 'vue';
import type { Clock } from './clock';
import { Greeter } from './greeter';

/** composable 对外暴露的状态形状（name 可变，message 随之重算）。 */
export interface GreetingApi {
  name: Ref<string>;
  message: ComputedRef<string>;
}

/**
 * composable = logic 层的响应式外壳：持有 Greeter、暴露状态；不关心 Clock 的实现来源。
 */
export function useGreeting(clock: Clock): GreetingApi {
  const greeter = new Greeter(clock);
  const name = ref('world');
  const message = computed(() => greeter.greet(name.value));
  return { name, message };
}
