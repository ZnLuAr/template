import { type Dispatch, type SetStateAction, useMemo, useState } from 'react';
import type { Clock } from './clock';
import { Greeter } from './greeter';

/** hook 对外暴露的状态形状（name 可变，message 随之重算）。 */
export interface GreetingApi {
  name: string;
  setName: Dispatch<SetStateAction<string>>;
  message: string;
}

/**
 * hook = logic 层的响应式外壳：持有 Greeter、暴露状态；不关心 Clock 的实现来源。
 */
export function useGreeting(clock: Clock): GreetingApi {
  const [name, setName] = useState('world');
  const greeter = useMemo(() => new Greeter(clock), [clock]);
  const message = useMemo(() => greeter.greet(name), [greeter, name]);
  return { name, setName, message };
}
