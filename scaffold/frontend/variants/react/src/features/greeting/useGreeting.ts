/**
 * hook = logic 层的响应式外壳：持有 Greeter、暴露状态；不关心 Clock 的实现来源。
 */

import { useMemo, useState } from "react";
import type { Clock } from "./clock";
import { Greeter } from "./greeter";

/** 用给定时钟构造问候功能；name 可变，message 随之重算。 */
export function useGreeting(clock: Clock) {
  const [name, setName] = useState("world");
  const greeter = useMemo(() => new Greeter(clock), [clock]);
  const message = useMemo(() => greeter.greet(name), [greeter, name]);
  return { name, setName, message };
}
