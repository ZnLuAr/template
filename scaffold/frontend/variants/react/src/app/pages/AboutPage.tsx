import type { ReactNode } from 'react';

// 第二条路由的占位页：演示多页面路由形态（删掉本页时同步删 router.tsx 的路由项）。
export function AboutPage(): ReactNode {
  return (
    <main>
      <h1>关于</h1>
      <p>__project_name__ 的前端骨架（react 变体）。</p>
    </main>
  );
}
