# Changelog

本文件格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本语义遵循 SemVer。

## [Unreleased]

### 新增

- 前端脚手架 `--lang frontend`（ADR-0004）：变体维度 = 框架——`vue`（默认）/ `react`，目录结构两变体逐字对齐（`app / features / shared/api`，前端社区惯用词汇），基线 Vite + 路由库多页面应用；依赖精确钉死 + `pnpm-lock.yaml` 入库 + CI `--frozen-lockfile`；铁律机器化（eslint `no-restricted-imports` / `no-restricted-globals` 与 biome 对应规则，探针验证）；规范 `docs/standards/frontend.md` 面向后端程序员（术语对照 + 门禁映射表）
- `--arch` 更名 `--variant`（旧名保留为隐藏别名）：变体维度既有分层（cls / hex）也有框架（vue / react），参数名对齐语义
- 采用 MIT License（见 `LICENSE`）
- CI 脚手架实编 matrix（五语言各变体，真实工具链格式 / lint / 测试 / 构建-CLI 冒烟，`scripts/check_scaffold.py` 本机同款入口）；实例化项目自带与语言规范命令对齐的 `.github/workflows/ci.yml`（check_docs + 格式检查 + lint + 测试）
- hex 示例升级：双类型端口（Clock 查询 / GreetingLog 命令）与状态、greet / recent 两个 use case，演示完整依赖倒置；ADR-0002 同构条款改为「刻意不对称」

### 修复

- 前端脚手架补审修复（5 组深读审计）：import 门禁补目录形态（`**/shared/api` 本身可绕过文件级 glob）；入口 `main` 移入 `src/app/` 落进 fetch 禁令作用域；biome 格式参数对齐 prettier（单引号 / 80 列，框架无关文件两变体 diff 归零）；vue 侧 CI 补格式检查（`fmt:check`，react 同名 script），react lint/fmt 作用域扩全仓；frontend justfile 补 `check` / `default`（兑现 init 输出的 `just check` 承诺）；react 导航上收 App 壳布局层（裸 `<a>` 整页刷新 → `Link`）、named export、组件与 hook 补显式返回类型；`.gitignore` 补通用尾段
- 模板 CI 的 frontend 腿在 pnpm/action-setup 处必失败（action 只读仓库根 package.json 的 packageManager，模板根无该文件）——显式 `version` 钉死
- `test_rust_layer_reexports` 方法头被误删（用例体并入前一测试仍全绿）恢复；`--variant ""` 不再静默落默认变体（`or` 空串 falsy 行为回退）；`docs/standards/general.md` 语言清单补第五篇等文档同步
- rust 两变体缺层模块 `pub use` 再导出导致 main / tests 短路径解析失败的存量编译断裂（初始提交即存在，结构性门禁不编译代码故未暴露）；约定写入 rust.md，冒烟测试钉住
- init.py 实例化语义：scaffold 与根资产同名目录合并（`.github/`），同名文件报错拒绝静默覆盖

### 变更

- 新增 ADR-0005（模板架构独立与公开措辞中性）：不以任何仓库为架构归因——非 ADR 文档不提使用者的其它项目，ADR 至多存在性指称，决策以通用理由成立；规则写入 CLAUDE.md 硬边界、`docs/standards/general.md` 行文约定与 review 自查清单
- 文档中性化清扫：公开仓库措辞不再引用维护者的私人全局配置与其它项目——其它项目至多在 ADR 背景中以「使用者的其它项目」指称，架构决策以通用理由成立，全局层只以「使用者自己的全局配置」指称
- 移除会话恢复点机制（`docs/context/`、`docs/templates/context.md`、`restore-context` skill）：跨会话恢复属于使用者的 L0 全局工作方式，项目模板只提供 L1 仓库层与 L2 语言层（边界见 ADR-0003）
- cls 分层目录名改为 `handler / logic / model / repo`（原 `entry / logic / model / infra`），对齐传统三层命名习惯（ADR-0002 2026-11-30 修订）；直接切换、不留旧目录别名，引用分层路径的配置（pyproject 入口点、justfile run）下沉到各变体目录

## [0.1.0] - 2026-11-09

### 新增

- 选装式模板结构：`scaffold/` 菜单（python / go / node / rust）+ `scripts/init.py` 实例化生成器
- 跨语言代码分层双变体可选（ADR-0002）：`--arch cls` 三层式 entry/logic/model/infra（默认）或 `--arch hex` 四层 entry/service/domain/infra；全称 classic / hexagonal 兼容
- 文档机制：`docs/` 分区、总索引强制登记、ADR、同步契约表、`scripts/check_docs.py` 健康检查
- AI 上下文体系：CLAUDE.md / AGENTS.md 薄入口、分语言子树规则合并、`.claude/skills`（new-project / docs-sync / restore-context，三决策前置 + Done when 验收结构）
- 项目版 CLAUDE.md 项目原则：一命令验收（测试 + lint + check_docs，`just check` 聚合）、0.x 早期不兼容自由
- CI：文档检查 + 生成器冒烟测试（实例化各语言并校验占位符与文档链接）
