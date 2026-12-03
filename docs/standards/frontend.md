# 规范：前端（TypeScript / Vite）

> status: stable · owner: ZnLuAr · updated: 2026-12-03

面向浏览器应用；变体是**框架**（ADR-0004：分层语义对前端无自然形态）——`--variant vue`（默认）或 `react`，两变体目录结构逐字对齐，只有框架语法不同。设计前提：维护者可能是后端程序员，规范与门禁负责兜底。

## 术语对照（给后端程序员的导航）

| 前端词 | ≈ 后端 | 说明 |
|---|---|---|
| 组件（`.vue` / 函数组件） | 纯函数 + 模板 | props 进（≈ 参数）、事件出（≈ 返回/回调），可复用、可组合 |
| props | 函数参数 | 组件的唯一输入通道，父传子单向 |
| composable / hook（`useXxx`） | logic 层 | 持有状态与业务编排的响应式外壳 |
| 响应式状态（`ref` / `useState`） | 带订阅的变量 | 赋值后自动触发依赖它的视图重算 |
| 页面（`app/pages/`） | handler | 路由终点、组装点：构造 IO 实现并注入功能 |
| `shared/api/` | repo | 平台能力（时钟）与后端客户端的唯一落点 |

## 布局（两变体相同）

- `src/app/` — 装配层：`main` 入口、`router` 路由表、`pages/` 页面。**组装只发生在这里**；
- `src/features/<名>/` — 功能聚拢：组件 + composable/hook + 纯逻辑（`greeting.ts` 一类框架无关文件两变体逐字相同）；
- `src/shared/api/` — 唯一 IO 触点：`httpClient.ts` 后端传输、平台能力实现；
- `tests/unit/` 纯逻辑与 composable；`tests/component/` 组件渲染（≈ 后端的 integration）。

依赖方向：`app → features → （接口定义在 features 侧）← shared/api`——实现依赖业务侧接口，与后端 repo → model 同构。

## 工具链（pnpm；版本全部精确钉死，无 `^`）

| 动作 | 命令（两变体同名） | vue | react |
|---|---|---|---|
| 测试 | `pnpm test`（vitest run） | @vue/test-utils | @testing-library/react |
| lint | `pnpm lint` | eslint（flat config） | biome check |
| 格式检查 | `pnpm fmt:check` | prettier --check | biome format |
| 格式化 | `pnpm fmt` | prettier --write + eslint --fix | biome check --write |
| 类型检查 | `pnpm typecheck` | vue-tsc --noEmit | tsc --noEmit |
| 构建 | `pnpm build` | 类型检查 + vite build → dist/ | 同左 |
| 开发 | `pnpm dev`（127.0.0.1） | 同左 | 同左 |
| 一键聚合 | `just check`（装了 just 时） | fmt:check + typecheck + lint + test | 同左 |

依赖升级 = 修改 package.json + 重新生成 `pnpm-lock.yaml`（入库）的一次显式维护，禁止 `^` 范围漂移；CI 装 `--frozen-lockfile`。

## 铁律与机器门禁映射

| 铁律 | 机器门禁 | 说明 |
|---|---|---|
| IO 实现不进 features（组装只在 app） | eslint / biome：`noRestrictedImports`（features 禁 import `shared/api`，目录与文件形态均拦） | 两变体均强制，探针验证过 |
| IO 只在 shared/api（fetch 全局唯一触点） | vue：eslint `no-restricted-globals`（app + features 域）；react：biome `noRestrictedGlobals` | 两变体均强制，探针验证过 |
| 组件纯展示（props 进、事件出） | 部分：lint 查违规 import；结构纪律靠 review | 无完整静态检查，改动时对照本条自查 |
| 公开函数显式返回类型 | `pnpm typecheck`（strict） | |
| 新功能与 bug 修复必须带测试 | `pnpm test`（vitest；CI 门禁） | 测试缺失不被机器发现，交付自查兜底 |

## 代码

- `strict: true` + `noUncheckedIndexedAccess`；ESM，Node ≥ 20；
- 接口在 features 侧定义、`shared/api` 实现（≈ 后端 model 定义、repo 实现）；要替身测试或换实现时才抽接口（渐进条款同 layout.md）；
- 组件文件名 PascalCase 多词（Vue 官方要求，避免与 HTML 元素冲突）；composable / hook 一律 `use` 前缀；
- 模板内组件引用 PascalCase（vue 变体 eslint 强制）。

## 禁忌

- 组件不 import `shared/api`、不直接 `fetch`、不构造 IO 实例（由 app 注入）；
- 请求不走 `shared/api/httpClient` 而散落各处；
- 不用 `any`；边界确需时 `unknown` + 收窄并注明原因；
- 依赖不钉精确版本、锁文件不入库；
- 不在 `shared/api` 之外新增平台触点（localStorage / WebSocket 等同样只进该目录，规则按需扩展）。
