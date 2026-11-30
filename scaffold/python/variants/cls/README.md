# __project_name__

> TODO: 一句话描述 __project_name__。

由项目模板实例化（classic 分层：handler / logic / model / repo）。分层约定见 `docs/reference/layout.md`，AI 入口见 `CLAUDE.md`。

## 快速开始

```bash
pip install -e . --group dev   # 包 + 开发依赖（pytest/ruff）；uv 用 uv sync
python -m pytest               # 测试
python -m ruff check src tests

__project_name__ world    # 运行 CLI（安装后）
```

## 布局

```
src/__pkg_name__/
├── handler/   # 入口与 adapter（CLI）
├── logic/     # 业务逻辑与编排
├── model/     # 数据 + 纯规则 + 按需接口（零 IO）
└── repo/      # 外部系统实现（时钟、存储、外部 API）
tests/
├── unit/          # model、logic（fake 替身）
└── integration/   # handler、repo
```
