import { createBrowserRouter } from "react-router";
import { AboutPage } from "./pages/AboutPage";
import { GreetingPage } from "./pages/GreetingPage";

// 路由表：页面（app/pages）是唯一与路由耦合的层；新增页面 = 加一行。
export const router = createBrowserRouter([
  { path: "/", element: <GreetingPage /> },
  { path: "/about", element: <AboutPage /> },
]);
