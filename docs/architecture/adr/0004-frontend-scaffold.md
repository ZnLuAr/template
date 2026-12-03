# ADR-0004：前端脚手架——框架双变体与强规范

> status: accepted · date: 2026-12-03 · owner: ZnLuAr

## 背景

用户的前端项目长期没有干净起点：`既有业务 monorepo` 名为模板、实为 既有 业务 monorepo（七个业务子系统 + turbo/Jenkins/k8s/Sentry），从它起新项目要手工剥离业务。两个事实塑造了本决策：

1. **用户是后端程序员，碰前端多为顶岗**——没有人能做时硬着头皮上，因此每次接手的技术栈不可预测（Vue、React 都可能）；
2. **正因为不熟，前端模板的核心价值是「强规范」**——用文本规范 + 机器门禁把人和 AI 都约束在不跑偏的轨道上，而不是依赖前端经验。

后端四语言的 `cls / hex` 分层变体（ADR-0002）对前端无自然形态：hex 的端口/适配器在前端是过度设计；cls 可勉强映射（页面≈handler、composable≈logic、类型≈model、api≈repo），但价值不如直接采用前端社区惯用分层。

## 决策

### 1. 前端作为第五种语言槽位进入本仓库

`--lang frontend`，脚手架落 `scaffold/frontend/`；`既有业务 monorepo` 保持 既有 工作栈身份，双方文档互引、不合并。

### 2. 变体维度 = 框架（`vue` / `react`），不设分层变体

`scaffold/frontend/variants/{vue,react}/`。理由：变体维度应该切分「实例化时真正要选、且不可事后轻改」的东西——前端就是框架；分层对前端没有两个都成立的形态。两变体**目录结构逐字对齐**（`src/app`、`src/features/<名>/`、`src/shared/api`，框架无关文件 `greeting.ts` / `greeter.ts` / `clock.ts` 逐字相同），「学一套结构、用两个栈」。默认 `vue`（用户实际项目栈）。

分层沿用 既有 Vue 项目 已验证词汇，与后端 cls 的粗映射写进 `docs/standards/frontend.md`：

| 前端 | 语义 | ≈ 后端 cls |
|---|---|---|
| `src/app/`（main、路由表、页面） | 组装层：构造实现并注入 | handler |
| `src/features/<名>/`（组件、composable、纯逻辑） | 功能聚拢 | logic + model |
| `src/shared/api/`（传输客户端、平台能力） | 唯一 IO 触点 | repo |

### 3. 基线 = Vite + 路由库的多页面应用

「不仅仅是 SPA」的最小忠实解读：有路由、多页面、与后端 API 协作（`shared/api/httpClient` 作为传输层占位）。SSR（Nuxt / Next）不预支——需求出现时作为新变体加入，「栈多不压身」渐进扩展。

### 4. 依赖哲学破例：最小依赖集 + 版本精确钉死 + 锁文件入库

后端四语言「零第三方运行时依赖」在前端不成立（框架本身就是运行时依赖）。替代约束：依赖集最小（Greeter 示例不引 axios，用原生 fetch）、版本全精确（无 `^`）、`pnpm-lock.yaml` 进模板、CI `--frozen-lockfile`——依赖层面不漂移。

### 5. 强规范 = 文本与检查一一映射

`docs/standards/frontend.md` 面向「后端程序员 + AI」编写：术语对照表 + 每条铁律标注机器门禁（eslint / biome 的 restricted-imports、no-restricted-globals、tsc strict、vitest、build）；绑定不了机器检查的显式标注「靠人」，不假装有兜底。

## 备选方案

- **Vue 单变体**：砍掉 React 降低维护面，被否——顶岗场景栈不可预测，砍栈把风险转嫁给实例化时的手工转换，违背选装式初衷；
- **收敛 `既有业务 monorepo` 为模板**：剥离 既有 业务工作量大，且其 monorepo/Jenkins/k8s 形态是工作栈属性，与个人项目模板不同向，被否；
- **init 时机械改写（一套源生成两框架）**：与 ADR-0002 否决的是同一种「隐藏代码生成器」模式，被否。

## 后果

**正面**

- 选装哲学从「分层维度」延伸到「框架维度」，前端项目获得与后端同构的生成器、docs、CI 体系；
- 结构零翻译：两个框架变体只在框架语法上不同，学一个即可导航另一个；
- 强规范让不熟前端的维护者（用户本人与 AI）有可执行的轨道。

**负面与代价**

- 维护面扩大：前端依赖升级频率显著高于后端四语言（锁文件入库后每次升级是一次显式模板维护动作）；
- React 侧用户难以逐行 review，由「同构性 + 门禁」兜底；
- vue（eslint+prettier）与 react（biome）工具链不同，配置全部下沉变体目录，语言根仅共享 CI 骨架与 .gitignore——共享收益低于后端语言。
