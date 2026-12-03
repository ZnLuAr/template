import { RouterProvider } from "react-router";
import { router } from "./router";

// 应用壳：路由出口；不承载业务（导航在各页面内，或按需加全局布局）。
export default function App() {
  return <RouterProvider router={router} />;
}
