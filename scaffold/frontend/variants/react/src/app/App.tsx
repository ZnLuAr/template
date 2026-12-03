import type { ReactNode } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './router';

// 应用壳：路由出口（导航在路由表的布局层）；不承载业务。
export function App(): ReactNode {
  return <RouterProvider router={router} />;
}
