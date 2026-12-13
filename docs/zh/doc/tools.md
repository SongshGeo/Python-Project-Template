# 工具链说明

[中文](tools.md) | [English](https://songshgeo.github.io/Python-Project-Template/doc/tools/)

本模板集成了众多优秀的开发工具，以提高代码质量、开发效率和项目管理。本章节详细说明各个工具的作用和使用方法。

## 包管理

### uv

本模板仅使用 uv 进行包管理。

**为什么选择 uv？**
- 极快的安装速度（比 pip 快 10-100 倍）
- 统一的工具（管理虚拟环境、依赖和包）
- 由 astral-sh 开发，Rust 编写
- 兼容 pip 和 PyPI

**常用命令：**

```bash
# 安装依赖（运行时依赖 + dev 依赖组）
uv sync

# 同时安装 docs 依赖组
uv sync --all-groups

# 添加依赖
uv add package-name               # 运行时依赖 → [project.dependencies]
uv add --dev package-name         # 开发依赖 → [dependency-groups] dev
uv add --group docs package-name  # 文档依赖 → [dependency-groups] docs

# 移除依赖
uv remove package-name

# 运行命令
uv run python script.py
uv run pytest

# 查看依赖树
uv tree

# 导出 requirements.txt
uv pip compile pyproject.toml
```

## 代码质量

### Ruff（代码检查 + 格式化）

**作用：** 极快的 Python linter 和 formatter（Rust 编写）。本模板只使用 Ruff，
它取代了 Black、isort 和 Flake8。

**优势：**
- 速度极快（比 flake8 快 100 倍）
- 集成多个规则集（pycodestyle、pyflakes、isort、pyupgrade、bugbear 等）
- 内置代码格式化功能（`ruff format`，兼容 Black 风格）

**使用：**

```bash
# 检查代码（含 import 排序）
uv run ruff check .

# 自动修复
uv run ruff check --fix .

# 格式化代码
uv run ruff format .

# 通过 pre-commit 检查所有文件
uv run pre-commit run ruff-check --all-files
uv run pre-commit run ruff-format --all-files
```

**配置选项：** `pyproject.toml` 中的 `[tool.ruff]` 段（`line-length = 88`，`target-version = "py310"`）

### MyPy（类型检查）

**作用：** 静态类型检查，提高代码质量和可维护性。

**使用：**

MyPy 通过 pre-commit hook 运行（参数 `--ignore-missing-imports`，忽略第三方库缺失的类型信息）：

```bash
# 类型检查
uv run pre-commit run mypy --all-files
```

**添加类型注解示例：**

```python
def greet(name: str) -> str:
    """Greet someone by name."""
    return f"Hello, {name}!"
```

### Interrogate（文档覆盖率）

**作用：** 检查代码的文档覆盖率。

**配置位置：** `pyproject.toml` 中的 `[tool.interrogate]` 段

**使用：**

```bash
# 检查文档覆盖率
uv run interrogate src/

# 指定最低覆盖率
uv run interrogate --fail-under=80 src/

# 查看详细报告
uv run interrogate --verbose src/
```

**提高文档覆盖率：**

```python
class Example:
    """Example class for demonstration."""

    def __init__(self, value: int) -> None:
        """
        Initialize the example.

        Args:
            value: Initial value
        """
        self.value = value

    def get_value(self) -> int:
        """Get the current value."""
        return self.value
```

## 测试

### Pytest

**作用：** Python 测试框架。

**配置文件：** `tests/conftest.py`

**使用：**

```bash
# 运行所有测试
pytest

# 运行特定文件
pytest tests/test_core.py

# 运行特定测试
pytest tests/test_core.py::test_example

# 详细输出
pytest -v

# 显示覆盖率（需先 uv add --dev pytest-cov；my_project 为包的导入名）
pytest --cov=my_project --cov-report=html

# 运行失败的测试
pytest --lf

# 并行运行（需先 uv add --dev pytest-xdist）
pytest -n auto
```

**编写测试示例：**

```python
import pytest
from my_project.core.example import Example


def test_example():
    """Test example functionality."""
    example = Example(42)
    assert example.get_value() == 42
```

### Tox（多版本测试）

**作用：** 测试多个 Python 版本的兼容性。

**配置文件：** `tox.ini`（使用 tox-uv：`requires = tox-uv>=1.29`，
`runner = uv-venv-lock-runner`，按 `uv.lock` 安装 `dev` 依赖组后执行 `pytest {posargs}`，
环境为 py310–py313）

**使用：**

```bash
# 运行所有环境
make tox
# 或
uv run tox

# 测试特定版本
uv run tox -e py311

# 并行运行
uv run tox -p

# 查看可用环境
uv run tox list
```

### Allure（测试报告）

**作用：** 生成美观的测试报告。

**使用：**

```bash
# 运行测试并生成报告
pytest --alluredir=tmp/allure_results

# 查看报告
make report
# 或
allure serve tmp/allure_results
```

## 文档

### MkDocs

**作用：** 生成项目文档网站。

**配置文件：** `mkdocs.en.yml`（英文）、`mkdocs.zh.yml`（中文）；`mkdocs.yml` 仅包含
`INHERIT: mkdocs.en.yml`

**使用：**

```bash
# 启动开发服务器
make docs

# 构建静态网站（英文 + 中文）
make docs-build
```

推送到 master/main 且修改了文档时，`.github/workflows/docs.yml` 会自动将文档部署到
GitHub Pages（英文位于站点根目录，中文位于 `/zh/`）。

### Jupyter Notebook

**作用：** 交互式数据分析和实验。

**使用：**

```bash
# 启动 Jupyter Lab
uv run jupyter lab

# 启动 Jupyter Notebook
uv run jupyter notebook

# 管理 notebook 输出
uv run nbstripout --keep-output
```

## Pre-commit（Git Hooks）

**作用：** 在提交前自动运行代码检查。

**配置文件：** `.pre-commit-config.yaml`

**已配置的 hooks：** ruff-check（`--fix`）、ruff-format、nbstripout（`--keep-output`）、
check-ast、check-toml、check-yaml（`--unsafe`）、end-of-file-fixer、trailing-whitespace、
interrogate（`--fail-under=80`）、mypy

**使用：**

```bash
# 安装 hooks
uv run pre-commit install

# 手动运行所有检查
uv run pre-commit run --all-files

# 运行特定 hook
uv run pre-commit run ruff-check --all-files

# 跳过 hooks（不推荐）
git commit --no-verify
```

## 性能分析

### Snakeviz

**作用：** 可视化 Python 代码的运行时性能。

**使用：**

```python
import cProfile
import pstats
from snakeviz.cli import main

# 分析代码
profiler = cProfile.Profile()
profiler.enable()

# 运行你的代码
your_function()

profiler.disable()
profiler.dump_stats("tmp/profile.stats")

# 启动可视化
main(["tmp/profile.stats"])
```

## 版本管理

### Release Please

**作用：** 自动化版本管理和发布流程。

**配置文件：** `release-please-config.json`、`.release-please-manifest.json`（记录当前版本）

**工作流程：**
1. 推送代码到 main/master 分支
2. Release Please 自动创建版本 PR
3. 合并 PR 后自动创建 release 和 tag
4. 若仓库变量 `PUBLISH_TO_PYPI` 为 `"true"`，GitHub Actions 自动构建并发布到 PyPI

## 配置最佳实践

### 开发环境

1. 安装 pre-commit hooks
2. 配置 IDE 集成（如 VS Code 的 Python 扩展）
3. 启用自动保存时格式化

### CI/CD

确保 CI 中运行：

```yaml
- uv sync --locked
- uv run pre-commit run --all-files   # 含 ruff、interrogate、mypy
- uv run pytest                       # Python 3.10–3.13 矩阵
```

模板自带的 `.github/workflows/ci.yml` 已实现上述流程。

### 团队协作

- 统一使用相同的工具版本
- 共享 `pyproject.toml` 配置
- 定期更新依赖版本

## 故障排除

### 工具冲突

本模板已统一使用 Ruff 完成检查、import 排序和格式化。如果从旧项目迁移后仍残留
Black、isort 或 Flake8 的配置，建议删除它们，只保留 `[tool.ruff]`。

### 性能优化

- 使用 ruff 替代 flake8（更快）
- 使用 uv 替代 pip（更快）
- 使用 pytest-xdist 并行运行测试（`uv add --dev pytest-xdist`）

### 常见错误

**错误：** `command not found: uv`
**解决：** 确保安装了 uv 或在正确版本的 Python 环境中

**错误：** `ModuleNotFoundError`
**解决：** 确保激活了虚拟环境并安装了依赖
