# Python 项目模板

[中文](README.zh.md) | [English](README.md)

一个现代化的 Python 项目模板，集成了最佳实践和完整的开发工具链。

**交互式导览：** <https://songshgeo.github.io/Python-Project-Template/?lang=zh>
用一张地铁线路图展示模板的每个部分，中英双语。

## 快速开始

### 1. 安装 uv

```bash
# 安装 uv（快速、现代）
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 2. 创建新项目

```bash
# 克隆此模板
git clone https://github.com/SongshGeo/Python-Project-Template.git my-project
cd my-project

# 初始化项目（配置项目名称和描述）
make setup

# 手动配置项目（可选，如果 make setup 没有运行）
make configure-project

# 或直接运行（uv 会自动安装 dev 依赖组）
uv run python scripts/configure_project.py --name my-project --description "..."
```

**配置脚本功能：**
- 更新 `pyproject.toml` 中 `[project]` 的名称和描述
- 将包目录 `src/songshgeo/` 重命名为 `src/<导入名>/`（`my-project` → `my_project`）
- 将版本重置为 `0.1.0`（`pyproject.toml` 与 `.release-please-manifest.json`）
- 更新 `zensical.toml` 中的文档站点名称
- 用你的标题和描述替换 `README.md` 与 `README.zh.md`
- 清空 `CHANGELOG.md`
- 删除仅属于模板的文件：导览网站（`template-site/`）、它的 workflow 和
  `.github/FUNDING.yml`；之后请核对 `LICENSE` 中的版权所有者

**脚本会提示您输入：**
- **项目名称**：将在包名和配置中使用
- **项目描述**：项目的简要描述

### 手动安装依赖（可选）

如果只想安装依赖而不配置项目：

```bash
uv sync               # 运行时依赖 + dev 依赖组
uv sync --all-groups  # 同时安装 docs 依赖组
```

### 3. 开发

```bash
# 运行测试
make test

# 查看测试报告
make report

# 运行 pre-commit 检查
uv run pre-commit run --all-files
```

## 配合 Claude Code 使用

本模板内置 Claude Code 协作工作流，让你通过 **skill** 完成配置与开发，而不必记命令。

1. 套用/克隆模板后，用 Claude Code 打开该目录。
2. 运行 **`setup-project`** skill —— 它会收集项目名称/描述、`uv sync` 安装依赖、
   配置 pre-commit、执行 `npx skills@latest add SongshGeo/skills` 安装推荐外部
   skill、并初始化共享的 memory bank。
3. 对于用旧版模板创建的**存量项目**，改用 **`upgrade-project`** skill（幂等迁移）。

编码规范统一写在 [`AGENTS.md`](AGENTS.md)，Claude Code（经由
[`CLAUDE.md`](CLAUDE.md) 引入，skill 索引也在其中）、Cursor 及其他 agent 共用这一份；
plan → architect → progress 的持久上下文位于 [`memory-bank/`](memory-bank/)；外部
skill 清单见 [`.claude/recommended-skills.md`](.claude/recommended-skills.md)。

## 项目结构

```shell
.
├── src/
│   └── songshgeo/          # 包目录（初始化时重命名为项目导入名）
│       ├── api/            # API 相关
│       ├── core/           # 核心功能
│       └── __init__.py
├── tests/                  # 测试目录
│   ├── conftest.py        # pytest 配置
│   └── helper.py          # 测试辅助函数
├── config/                 # 配置文件目录
│   └── config.yaml        # 主配置文件
├── docs/                   # 你项目自己的文档（骨架，Zensical）
├── scripts/                # 工具脚本
│   └── configure_project.py
├── pyproject.toml          # 项目配置（uv、PEP 621/735、ruff）
├── uv.lock                 # 锁定的依赖版本（纳入版本控制）
├── tox.ini                 # 多版本 Python 测试配置（tox-uv）
├── zensical.toml           # 文档站点配置
├── AGENTS.md               # AI agent 规范（CLAUDE.md 引入它）
├── template-site/          # 交互式导览（仅模板，初始化时删除）
├── makefile                # Make 命令快捷方式
└── README.md               # 本文件
```

## 特性

1. 使用 `Makefile` 进行批量操作
2. 使用 `Hydra` 管理模型参数与配置
3. 使用 `pytest` 进行单元测试
4. 使用 `allure` 生成测试报告
5. 使用 `nbstripout` 管理 Jupyter Notebook 输出（保留 notebook 输出）
6. 使用 `pre-commit` 进行代码检查
7. 使用 Zensical 生成文档（Material for MkDocs 的继任者）
8. 使用 `uv` 进行包管理
9. 使用 `interrogate` 检查文档覆盖率
10. 使用 `jupyter` 进行数据分析
11. 使用 `snakeviz` 进行性能分析
12. 使用 `ruff` 进行代码检查、import 排序与格式化
13. 使用 `mypy` 进行类型检查
14. 使用 `tox`（tox-uv）进行多 Python 版本（3.11-3.14）兼容性测试
15. 使用 GitHub Actions CI：pre-commit 检查 + 3.11-3.14 测试
16. 使用 `release-please` 进行版本管理（PyPI 发布需显式开启）
17. 附带中英双语的交互式模板导览（不会被你的项目继承）

## 常见命令

### 开发工作流

```bash
# 安装所有依赖
make setup

# 运行测试
make test

# 运行多版本测试（Python 3.11-3.14）
make tox

# 生成测试报告
make report

# 配置项目（修改项目名称、描述等）
make configure-project

# 查看文档
make docs
```

**注意：** Makefile 使用 uv。如果未安装 uv，会提示错误并告知安装方法。

### 使用 uv（推荐）

```bash
# 安装依赖（运行时 + dev 依赖组；加 --all-groups 安装 docs 组）
uv sync

# 运行测试
uv run pytest

# 运行任意 Python 命令
uv run python your_script.py

# 添加新依赖
uv add package-name

# 添加开发依赖（PEP 735 依赖组）
uv add --dev package-name
```

### 代码质量

```bash
# 安装 pre-commit hooks
uv run pre-commit install

# 手动运行所有检查
uv run pre-commit run --all-files

# 运行特定检查
uv run ruff check --fix .                      # 代码检查（含 import 排序）
uv run ruff format .                           # 格式化
uv run pre-commit run interrogate --all-files  # 检查文档覆盖率
```

### 多 Python 版本测试

```bash
# 测试所有 Python 版本（使用 Makefile）
make tox

# 测试特定版本
make tox-e pyversion=py311

# 查看可用环境
make tox-list

# 直接使用 tox 命令
uv run tox           # 测试所有版本
uv run tox -e py311  # 测试 Python 3.11
uv run tox list      # 查看环境列表
uv run tox -p        # 并行运行
```

## 文档

这里有两类文档，只有一类会跟着你走：

- **模板导览**：<https://songshgeo.github.io/Python-Project-Template/?lang=zh>，
  源码在 `template-site/`（纯 HTML/CSS/JS，无需构建），只由本仓库的
  `template-site.yml` 发布。初始化时两者都会被删除。
- **你项目的文档**：`docs/` 加 `zensical.toml`，一份用
  [Zensical](https://zensical.org) 构建的简短骨架。

### 本地预览你的文档

```bash
make docs         # 热重载预览，地址 http://localhost:8000
make docs-build   # 严格模式构建到 site/
```

### 发布到 GitHub Pages

`docs.yml` 会在 `main`/`master` 上的文档变动时构建并部署 `docs/`。
只需在 **Settings → Pages → Source** 中选择 **GitHub Actions** 一次。

### 版本发布

release-please 根据 `master` 上的 Conventional Commits 自动开发版 PR，合并后打 tag。
如需同时发布到 PyPI，请设置仓库变量 `PUBLISH_TO_PYPI=true` 和密钥 `PYPI_TOKEN`。

## 常见问题

### Q: 如何开始一个新项目？

**A:** 运行 `make setup` 即可完成配置和依赖安装。

### Q: 如何添加新依赖？

**A:**
```bash
uv add package-name          # 运行时依赖
uv add --dev package-name    # 开发依赖
```

### Q: 如何运行测试？

**A:**
```bash
make test        # 使用 Make
uv run pytest    # 直接运行
```

## 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'feat: Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

请确保：
- 代码通过所有 linter 检查
- 添加适当的测试
- 更新相关文档
- 遵循代码规范

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 作者

- **SongshGeo** - [GitHub](https://github.com/SongshGeo) - [Website](https://cv.songshgeo.com/)
