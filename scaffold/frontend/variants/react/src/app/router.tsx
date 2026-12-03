import type { ReactNode } from 'react';
import { createBrowserRouter, Link, Outlet } from 'react-router';
import { AboutPage } from './pages/AboutPage';
import { GreetingPage } from './pages/GreetingPage';

// 布局壳：全局导航 + 路由出口（对齐 vue 变体的 App.vue）。
function Shell(): ReactNode {
  return (
    <>
      <nav>
        <Link to='/'>问候</Link>
        <Link to='/about'>关于</Link>
      </nav>
      <Outlet />
    </>
  );
}

// 路由表：页面（app/pages）是唯一与路由耦合的层；新增页面 = 加一行。
export const router = createBrowserRouter([
  {
    element: <Shell />,
    children: [
      { path: '/', element: <GreetingPage /> },
      { path: '/about', element: <AboutPage /> },
    ],
  },
]);
