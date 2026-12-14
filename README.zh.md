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

在 GitHub 上点击 **Use this template** 创建自己的仓库，然后克隆它；也可以使用以下 GitHub CLI 命令：

```bash
gh repo create my-project --template SongshGeo/Python-Project-Template --private --clone
cd my-project
make setup
```

**配置脚本功能：**
- 更新 `pyproject.toml` 中 `[project]` 的名称和描述
- 将包目录 `src/songshgeo/` 重命名为 `src/<导入名>/`（`my-project` → `my_project`）
- 将版本重置为 `0.1.0`（`pyproject.toml` 与 `.release-please-manifest.json`）
- 更新 `zensical.toml` 中的文档站点名称
- 用你的标题和描述替换 `README.md` 与 `README.zh.md`
- 清空 `CHANGELOG.md`
- 删除仅属于模板的文件：导览网站（`template-site/`）、它的 workflow 和
  `.github/FUNDING.yml`
- 在 `pyproject.toml` 和 `LICENSE` 中写入作者（取自 `git config`，或用
  `--author`/`--email` 指定）

**脚本会提示您输入：**
- **项目名称**：将在包名和配置中使用
- **项目描述**：项目的简要描述

### 3. 开发

```bash
make test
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
│   ├── ds/                 # 各平台配置
│   └── config.yaml        # 主配置文件
├── docs/                   # 你项目自己的文档（骨架，Zensical）
├── scripts/                # 工具脚本
│   └── configure_project.py
├── memory-bank/
├── .claude/
├── .github/
├── CLAUDE.md
├── playground.ipynb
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
6. 使用 `pre-commit` hooks 自动运行检查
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
