// SystemClock：Clock 接口的浏览器实现。shared/api 是平台能力与后端客户端的落点（≈ 后端模板的 repo）；
// 依赖方向与后端一致——实现依赖业务侧接口（repo → model），而非反过来。
import type { Clock } from "../../features/greeting/clock";

export class SystemClock implements Clock {
  currentHour(): number {
    return new Date().getHours();
  }
}
