# React 脚手架 · react 变体（实例化时合并进项目根 CLAUDE.md 的「语言规则」段）

- 布局：`src/app`（装配：main、路由表、pages）、`src/features/<名>`（组件 + hook + 纯逻辑）、`src/shared/api`（唯一 IO 触点）；`tests/unit` 纯逻辑与 hook、`tests/component` 组件渲染。React 19 函数组件 + hooks、Node ≥ 20、pnpm。
- 铁律：组装只在 `app`（构造 `shared/api` 实现并注入 features）；组件纯展示（props 进、事件出，零 IO）；fetch 全局只允许出现在 `shared/api`（biome 强制：noRestrictedImports 禁 features 引 IO 实现、noRestrictedGlobals 禁 fetch）。惯例：接口在 features 侧定义、`shared/api` 实现（依赖指向抽象，≈ 后端 repo → model）。
- 规范本体：`docs/standards/frontend.md`（术语对照、命令、禁忌、机器门禁映射表）。
- 常用命令：测试 `pnpm test`；lint `pnpm lint`；类型检查 `pnpm typecheck`；构建 `pnpm build`；开发 `pnpm dev`。
- 依赖版本一律精确钉死（无 `^`），升级 = 修改 package.json + 重新生成 pnpm-lock.yaml 的一次显式维护。
- 公开函数显式返回类型；新功能与 bug 修复必须带测试。

