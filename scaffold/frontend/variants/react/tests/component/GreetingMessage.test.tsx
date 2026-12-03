import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GreetingMessage } from "../../src/features/greeting/GreetingMessage";

// 组件测试：渲染即集成（≈ 后端模板的 integration）——传入 props、断言输出。
describe("GreetingMessage", () => {
  it("渲染传入的问候消息", () => {
    render(<GreetingMessage message="Good night, Ada." />);
    expect(screen.getByText("Good night, Ada.")).toBeTruthy();
  });
});
