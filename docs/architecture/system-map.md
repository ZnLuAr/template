# 系统地图：项目模板

> status: stable · 范围：模板仓库自身的组件与数据流 · 最近核实：2026-12-03 · 入口：`scripts/init.py`、`scripts/check_docs.py`、`scripts/check_scaffold.py`

## 当前流程

实例化数据流（模板 → 新项目）：

```mermaid
flowchart LR
    A["scripts/init.py\n--name --lang"] --> B["复制语言无关资产\nCLAUDE/AGENTS/.claude/docs 子集/check_docs"]
    A --> C["复制 scaffold/&lt;lang&gt;\n工具链 + variants/&lt;variant&gt;"]
    B --> D["替换占位符\n__project_name__ / __pkg_name__ / __module_path__"]
    C --> D
    D --> E["生成项目侧文件\nindex / contract / system-map / CHANGELOG"]
    D --> F["生成 CLAUDE.md\n内嵌项目骨架 + 追加语言规则段"]
    E --> G["新项目（独立仓库）"]
    F --> G
```

组件职责：

- `scripts/init.py` — 生成器：复制、替换、裁剪、组装（唯一写新项目的地方；scaffold 与根资产同名目录合并、同名文件拒绝覆盖）
- `scripts/check_docs.py` — 文档健康：索引登记、死链、ADR 编号、头部标记
- `scripts/check_scaffold.py` — 实编验收：实例化各变体并用真实工具链跑格式 / lint / 测试 / 构建-CLI（模板 CI `scaffolds` job 的本机同款）
- `scaffold/<lang>/` — 语言种子：工具链配置（语言根，含项目侧 `.github/workflows/ci.yml`）+ 变体骨架（后端 `variants/{cls,hex}/` 分层；frontend `variants/{vue,react}/` 框架，ADR-0004）+ 示例 + 语言 CLAUDE.md 段（实例化按 `--variant` 选其一）
- `scaffold/_shared/` — 语言无关的项目侧初始文件（CHANGELOG）
- `docs/` — 单一事实源（见 ADR-0003）
- `.claude/skills/` — 可复用任务流程

## 关键配置与外部依赖

- 占位符三枚：`__project_name__`（显示名）、`__pkg_name__`（包/构件名）、`__module_path__`（Go module 路径）
- frontend 脚手架例外（ADR-0004）：依赖精确钉死 + `pnpm-lock.yaml` 入库 + `pnpm-workspace.yaml` 的 `allowBuilds`（pnpm 12 起 package.json 的 pnpm 字段不再被读取）；工具链配置全部下沉变体目录（vue = eslint+prettier，react = biome），语言根只共享 .gitignore 与项目侧 ci.yml（调统一 script 名，两变体命令无分叉）；两变体格式化参数对齐（单引号 / 80 列），框架无关文件逐字相同可 diff 校验；lint / fmt 作用域均为全仓
- 项目版 CLAUDE.md 骨架内嵌于 `scripts/init.py` 的 `PROJECT_CLAUDE_TEMPLATE`（行为声明见 `docs/reference/init.md`）
- 运行生成器需要 Python 3.11+（stdlib only）；frontend 验收额外需要 pnpm（版本取变体 package.json 的 `packageManager` 字段）

## 失败与维护入口

| 现象 | 应查位置 |
|---|---|
| 实例化产物有 `__...__` 残留 | `scripts/tests/test_init.py` 冒烟（应已拦截）；检查 init.py 替换表 |
| 项目 docs 校验失败 | `python scripts/check_docs.py`（项目内同名脚本） |
| 项目 CLAUDE.md 内容不对（模板专属内容混入或缺语言段） | `scripts/init.py` 的 `PROJECT_CLAUDE_TEMPLATE` 与 `build_claude_md` |
| 新语言脚手架不被冒烟覆盖 | `scripts/tests/test_init.py` 加用例 + `docs/guides/add-language.md` 清单 |

## 已确认 / 推断 / 未知

- 已确认：目录结构与脚本行为以当前代码为准；`check_scaffold.py` 五语言各变体（4×cls/hex + frontend×vue/react = 10 实例化）本机全过（2026-12-03）；frontend 门禁探针复验通过（目录形态 import 与 app 层 fetch 均被拦截，2026-12-03）。
- 待验证：GitHub runner 上 `scaffolds` job 的 frontend 腿首跑（pnpm/action-setup 已显式 version，setup-node 缓存为 runner 侧新路径）。
- 推断：无。

## 可选改进

- rust-cache（后端四语言仍零依赖，仅 frontend 已有 pnpm 缓存——模板 CI 已配）
- SSR 变体（Nuxt / Next）：SSR 需求出现时作为 frontend 新变体加入（ADR-0004 预留）
- service / lib 变体入口；单项目多语言组件化
