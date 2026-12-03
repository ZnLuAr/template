import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App";

// 入口：构造应用并装配路由（组装只发生在 app 层）。
createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
