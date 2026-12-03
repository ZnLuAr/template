/**
 * Greeter 业务逻辑：编排规则与外部能力，不关心具体实现（≈ 后端模板的 logic，框架无关）。
 */

import type { Clock } from "./clock";
import { greetingFor } from "./greeting";

export class Greeter {
  constructor(private readonly clock: Clock) {}

  greet(name: string): string {
    return greetingFor(this.clock.currentHour(), name);
  }
}
