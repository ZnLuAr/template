import { useState } from "react";
import { GreetingMessage } from "../../features/greeting/GreetingMessage";
import { useGreeting } from "../../features/greeting/useGreeting";
import { SystemClock } from "../../shared/api/systemClock";

// 页面 = 入口层（≈ 后端模板的 handler）：构造实现、注入功能、渲染组件。
export function GreetingPage() {
  const [clock] = useState(() => new SystemClock()); // 组装只发生在 app：repo 注入 logic
  const { name, setName, message } = useGreeting(clock);
  return (
    <main>
      <h1>__project_name__</h1>
      <nav>
        <a href="/about">关于</a>
      </nav>
      <label>
        名字
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <GreetingMessage message={message} />
    </main>
  );
}
