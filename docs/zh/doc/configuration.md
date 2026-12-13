# 配置说明

[中文](configuration.md) | [English](https://songshgeo.github.io/Python-Project-Template/doc/configuration/)

本模板包含多种配置文件，用于管理项目的各个方面。本章节详细说明各个配置文件的作用和配置方法。

## 主要配置文件

### pyproject.toml

**作用：** Python 项目的核心配置文件，定义项目元数据、依赖、工具配置等。

**主要配置段：**

#### [project]（uv 使用）

```toml
[project]
name = "project-name"
version = "1.0.0"
description = "Project description"
requires-python = ">=3.10,<3.14"
dependencies = []  # 运行时依赖（模板默认为空）

# 开发工具依赖（PEP 735），不会作为 extras 发布
[dependency-groups]
dev = [
    "pytest>=7.2.1",
    "ruff>=0.17.7",
    "pre-commit>=4.6.2",
    # ...
]
docs = [
    "mkdocs>=1.4.2",
    "mkdocs-material>=9.1.6",
    # ...
]
```

本模板仅使用 uv。运行时依赖定义在 `[project.dependencies]` 中，开发和文档工具定义在
PEP 735 的 `[dependency-groups]`（`dev`、`docs`）中，分别使用 `uv add`、`uv add --dev`、
`uv add --group docs` 进行管理。`uv sync` 安装运行时依赖和 `dev` 组，`uv sync --all-groups`
还会安装 `docs` 组。`uv.lock` 已提交到仓库，CI 中使用 `uv sync --locked` 安装。

包代码位于 `src/<导入名>/`（模板中为 `src/songshgeo/`，配置脚本会将其重命名），
Hatchling 会自动发现该目录，无需显式列出 packages。

#### 工具配置

```toml
# Ruff 配置（检查 + 格式化，取代 Black、isort、Flake8）
[tool.ruff]
line-length = 88
target-version = "py310"

[tool.ruff.lint]
# E/W pycodestyle, F pyflakes, I isort, B bugbear, UP pyupgrade,
# C4 comprehensions, SIM simplify, C90 mccabe complexity.
select = ["E", "W", "F", "I", "B", "UP", "C4", "SIM", "C90"]
ignore = ["E501"]  # 行长交给 formatter 处理

[tool.ruff.lint.mccabe]
max-complexity = 18

# Interrogate 配置
[tool.interrogate]
fail-under = 80
ignore-init-module = true
```

MyPy 没有单独的配置段，通过 pre-commit hook 以 `--ignore-missing-imports` 参数运行。

### tox.ini

**作用：** 配置多版本 Python 测试环境。

**配置示例：**

```ini
[tox]
# 指定要测试的 Python 版本
envlist = py310, py311, py312, py313
# 使用 tox-uv 通过 uv 创建环境
requires = tox-uv>=1.29

[testenv]
# 用 uv.lock 中锁定的版本安装项目和 dev 依赖组（uv sync --locked）
runner = uv-venv-lock-runner
dependency_groups = dev

# 运行测试
commands = pytest {posargs}
```

运行方式：`make tox`、`uv run tox` 或 `uv run tox -e py311`。

### .pre-commit-config.yaml

**作用：** 配置 Git pre-commit hooks，在提交前自动运行代码检查。

**主要 hooks：**

```yaml
repos:
  # Ruff - 代码检查、import 排序和格式化（Python 文件和 notebook）
  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.17.7
    hooks:
      - id: ruff-check
        args: [--fix]
      - id: ruff-format

  # nbstripout - Notebook 管理
  - repo: https://github.com/kynan/nbstripout
    rev: 0.9.2
    hooks:
      - id: nbstripout
        args: ["--keep-output"]  # 保留输出

  # 通用文件检查
  - repo: https://github.com/pre-commit/pre-commit-hooks
    rev: v6.0.0
    hooks:
      - id: check-ast
      - id: check-toml
      - id: check-yaml
        args: [--unsafe]  # mkdocs 配置使用 !!python/name 标签
      - id: end-of-file-fixer
      - id: trailing-whitespace

  # Interrogate - 文档覆盖率
  - repo: https://github.com/econchick/interrogate
    rev: 1.7.0
    hooks:
      - id: interrogate
        args: [--verbose, --fail-under=80]

  # MyPy - 类型检查
  - repo: https://github.com/pre-commit/mirrors-mypy
    rev: v2.4.1
    hooks:
      - id: mypy
        args: [--ignore-missing-imports]
```

`pre-commit` 位于 dev 依赖组中，使用 `uv run pre-commit install` 安装 hooks。

### makefile

**作用：** 定义常用命令的快捷方式。

**当前命令（简化版）：**

```makefile
# 安装依赖（运行时 + dev 组；DOCS=1 时加上 --group docs）并初始化
setup:
    @uv sync --no-install-project
    @make configure-project

# 运行测试
test:
    uv run pytest

# 生成测试报告
report:
    uv run allure serve tmp/allure_results

# 配置项目
configure-project:
    @uv run python scripts/configure_project.py

# 文档：本地预览 / 构建英文 + 中文
docs:
    @uv run --group docs mkdocs serve
docs-build:
    @uv run --group docs mkdocs build -f mkdocs.en.yml
    @uv run --group docs mkdocs build -f mkdocs.zh.yml

# 多版本测试
tox:
    @uv run tox
```

**添加自定义命令：**

```makefile
# 格式化代码
format:
	@uv run ruff check --fix .
	@uv run ruff format .

# 类型检查
typecheck:
	@uv run pre-commit run mypy --all-files

# 清理临时文件
clean:
	@rm -rf build/ dist/ *.egg-info
	@find . -type d -name __pycache__ -exec rm -rf {} +
	@find . -type f -name "*.pyc" -delete

```

### .github/workflows/

**作用：** GitHub Actions 工作流配置。

所有工作流都通过 `astral-sh/setup-uv@v10.4.2` 安装 uv，并使用 `uv sync --locked` 安装依赖。

#### ci.yml

**作用：** 在推送到 main/master/dev 分支和 Pull Request 时运行 pre-commit 检查，
并在 Python 3.10–3.13 上运行 pytest。

#### docs.yml

**作用：** 推送到 master/main 且修改了文档相关文件时，构建 MkDocs 文档（英文位于站点根目录，
中文位于 `/zh/`）并部署到 GitHub Pages。

#### release-please.yml

**作用：** 使用 `googleapis/release-please-action@v5` 自动化版本发布流程，配置读取自
`release-please-config.json` 和 `.release-please-manifest.json`。

主要步骤：
1. 创建 release PR
2. 合并后创建 GitHub release 和 tag
3. 发布到 PyPI（可选）

**启用 PyPI 发布（可选）：**

1. 创建 PyPI API token，添加到 GitHub Secrets：`PYPI_TOKEN`
2. 在 Settings → Secrets and variables → Actions → Variables 中添加仓库变量
   `PUBLISH_TO_PYPI`，值为 `true`
3. 工作流会通过 `UV_PUBLISH_TOKEN` 环境变量使用该 token 执行 `uv build` 和 `uv publish`

## 项目特定配置

### config/config.yaml

**作用：** Hydra 主配置文件。这是一个很小的入口文件（约 6 行），通过名为 `ds` 的
config group 组合各平台的数据源配置：

```yaml
defaults:
  - ds: mac
  - _self_
```

`defaults` 指定要加载哪个 `ds` 配置（默认 `mac`），`_self_` 允许本文件覆盖组合后的值。
将 `ds: mac` 改为 `ds: linux` 或 `ds: win` 即可加载不同平台的数据源配置。

### config/ds/

`ds` config group 存放各平台的数据源配置：

- `linux.yaml`
- `mac.yaml`
- `win.yaml`

默认情况下，这些文件都是仅包含说明注释的占位文件。请把你的平台特定数据路径、
连接字符串或数据集位置写入相应文件。

## 环境变量

**推荐使用：** `.env` 文件（不要提交到版本控制）

```bash
# .env
DATABASE_URL=postgresql://user:pass@localhost/db
API_KEY=your-api-key
DEBUG=True
```

**加载环境变量：**

```python
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
```

## IDE 配置

### VS Code

**.vscode/settings.json（可选创建）：**

```json
{
  "python.defaultInterpreterPath": "${workspaceFolder}/.venv/bin/python",
  "python.testing.pytestEnabled": true,
  "[python]": {
    "editor.defaultFormatter": "charliermarsh.ruff",
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
      "source.fixAll": "explicit",
      "source.organizeImports": "explicit"
    }
  }
}
```

需要安装 Ruff 扩展（`charliermarsh.ruff`），它会读取 `pyproject.toml` 中的 `[tool.ruff]` 配置。

### PyCharm

1. 设置 Python 解释器为虚拟环境
2. 安装 Ruff 插件并启用 Ruff 格式化与检查
3. 配置 pytest 为测试框架
4. 启用 mypy 检查

## 配置优先级

1. 命令行参数
2. 环境变量
3. `.env` 文件
4. 配置文件（如 `config.yaml`）
5. 默认值

## 自定义配置

### 修改代码风格

编辑 `pyproject.toml`：

```toml
[tool.ruff]
line-length = 100  # 更改行长度（同时作用于 ruff check 和 ruff format）
```

### 修改 Python 版本

编辑 `pyproject.toml`：

```toml
[project]
requires-python = ">=3.11,<3.14"  # 更新版本要求
```

### 修改测试覆盖率要求

编辑 `pyproject.toml`：

```toml
[tool.interrogate]
fail-under = 90  # 提高到 90%
```

### 添加新工具配置

在 `pyproject.toml` 中添加新配置段：

```toml
[tool.your-tool]
setting1 = "value1"
setting2 = "value2"
```

## 配置管理最佳实践

1. **版本控制：** 提交所有配置文件到版本控制
2. **敏感信息：** 使用环境变量或 secrets
3. **文档化：** 更新本文档以反映配置更改
4. **一致性：** 保持团队配置统一
5. **验证：** 使用 lint 工具验证配置

## 常见配置问题

### Q: 如何修改依赖版本？

A: 编辑 `pyproject.toml`，然后运行（并提交更新后的 `uv.lock`）：

```bash
uv lock
```

### Q: 如何忽略某些文件/目录？

A: 在各工具的配置段添加 exclude 选项：

```toml
[tool.ruff]
extend-exclude = ["build", "dist"]  # .git、.venv 等已默认排除
```

### Q: 如何使用不同的 Python 版本？

A: 使用 `pyenv` 或其他 Python 版本管理工具：

```bash
pyenv install 3.12.0
pyenv local 3.12.0
```

## 下一步

- 查看 [快速开始指南](quick-start.md)
- 阅读 [工具链说明](tools.md)
- 学习 [开发规范](development.md)
