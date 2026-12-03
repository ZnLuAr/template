# __project_name__

> TODO: 一句话描述 __project_name__（实例化时替换）。

React 19 + Vite 多页面应用（`frontend` 语言 · `react` 变体）。

## 布局

- `src/app/` — 装配层：`main.tsx` 入口、`router.tsx` 路由表、`pages/` 页面。组装只发生在这里。
- `src/features/<名>/` — 功能聚拢：组件、hook、纯逻辑。
- `src/shared/api/` — 唯一 IO 触点：`httpClient.ts` 后端传输、`systemClock.ts` 平台能力。
- `tests/unit/` 纯逻辑与 hook；`tests/component/` 组件渲染。

铁律与机器门禁的映射见 `docs/standards/frontend.md`。

## 快速开始

```bash
pnpm install
pnpm dev
```
