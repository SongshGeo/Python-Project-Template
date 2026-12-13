# 部署指南

[中文](deployment.md) | [English](https://songshgeo.github.io/Python-Project-Template/doc/deployment/)

本文档说明如何构建、测试和部署 Python 项目。

## 本地构建

### 安装依赖

```bash
# 运行时依赖 + dev 依赖组
uv sync

# 同时安装 docs 依赖组
uv sync --all-groups
```

### 运行测试

```bash
# 使用 Make
make test

# 直接运行
uv run pytest

# 生成测试报告
make report
```

### 代码质量检查

```bash
# 运行所有检查
uv run pre-commit run --all-files

# 格式化代码
uv run ruff format .

# 运行 linter
uv run ruff check .

# 类型检查
uv run pre-commit run mypy --all-files

# 文档覆盖率
uv run interrogate src/
```

## 构建包

```bash
# 构建 Wheel 和 Source Distribution
uv build

# 输出目录
ls dist/
```

### 验证构建

```bash
# 检查包内容
tar -tzf dist/*.tar.gz

# 安装并测试
pip install dist/*.whl
python -c "import my_project"
```

## 版本管理

### 自动版本管理（推荐）

项目使用 [release-please](https://github.com/googleapis/release-please) 自动管理版本：

1. 提交代码到 `main`/`master` 分支（使用 Conventional Commits）
2. Release Please 自动创建版本 PR
3. 合并 PR 后自动创建 GitHub release

**配置：** `release-please-config.json`、`.release-please-manifest.json`（记录当前版本）

!!! warning "注意"
    使用 release-please 时不要手动修改 `CHANGELOG.md` 或版本号，它们由提交信息自动生成。

### 手动版本管理

```bash
# 更新版本号（pyproject.toml 和 .release-please-manifest.json）
# [project]
# version = "1.2.0"

# 更新 CHANGELOG.md
# 提交更改
git add pyproject.toml .release-please-manifest.json CHANGELOG.md
git commit -m "chore: bump version to 1.2.0"

# 创建 tag
git tag -a v1.2.0 -m "Release version 1.2.0"
git push origin main --tags
```

## 发布到 PyPI

### 配置 PyPI Token

1. 登录 [PyPI](https://pypi.org/)
2. 访问 [Account settings](https://pypi.org/manage/account/)
3. 创建 API token
4. 添加到 GitHub Secrets：`PYPI_TOKEN`
5. 添加仓库变量 `PUBLISH_TO_PYPI`，值为 `true`
   （Settings → Secrets and variables → Actions → Variables）

### 自动发布（推荐）

PyPI 发布默认关闭，只有当仓库变量 `PUBLISH_TO_PYPI` 为 `"true"` 时，
GitHub Actions 才会在以下情况发布到 PyPI：

1. Release Please 创建新版本
2. 合并 version PR
3. 触发 `.github/workflows/release-please.yml`，以 `UV_PUBLISH_TOKEN` 环境变量
   （取自 `PYPI_TOKEN`）执行 `uv build` 和 `uv publish`

### 手动发布

#### 使用 uv

```bash
# 构建
uv build

# 发布到 PyPI
uv publish --token YOUR_PYPI_TOKEN

# 发布到 TestPyPI（测试）
uv publish --publish-url https://test.pypi.org/legacy/
```

#### 使用 twine

```bash
# 安装 twine
pip install twine

# 上传到 PyPI
twine upload dist/*

# 上传到 TestPyPI
twine upload --repository testpypi dist/*
```

## 版本兼容性测试

### 使用 tox

tox 通过 tox-uv 按 `uv.lock` 安装 `dev` 依赖组后运行 pytest。

```bash
# 测试所有 Python 版本（3.10-3.13）
make tox
# 或
uv run tox

# 测试特定版本
uv run tox -e py311

# 并行运行
uv run tox -p

# 跳过环境安装
uv run tox --notest
```

### CI 中运行

模板自带的 `.github/workflows/ci.yml` 会在推送到 main/master/dev 分支和 Pull Request 时，
运行 pre-commit 检查，并在 Python 3.10–3.13 上运行 pytest，详见下方「持续集成/持续部署」一节。

## 容器化部署

### Dockerfile 示例

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# 安装 uv
RUN pip install uv

# 复制依赖文件和源代码
COPY pyproject.toml uv.lock README.md ./
COPY src/ ./src/

# 按 uv.lock 安装（不含 dev 依赖组）
RUN uv sync --locked --no-dev

# 运行应用（my_project 为包的导入名）
CMD ["uv", "run", "--no-dev", "python", "-m", "my_project.main"]
```

### 构建镜像

```bash
# 构建
docker build -t myapp:latest .

# 运行
docker run -p 8000:8000 myapp:latest
```

## 持续集成/持续部署

### GitHub Actions 配置

#### 测试工作流

**.github/workflows/ci.yml（test 任务，节选）：**

```yaml
name: CI

on:
  push:
    branches: [main, master, dev]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        python-version: ["3.10", "3.11", "3.12", "3.13"]
    steps:
      - uses: actions/checkout@v7

      - name: Install uv
        uses: astral-sh/setup-uv@v10.4.2
        with:
          python-version: ${{ matrix.python-version }}
          enable-cache: true

      - name: Install dependencies
        run: uv sync --locked

      - name: Run tests
        run: uv run pytest
```

同一工作流中的 lint 任务会运行 `uv run pre-commit run --all-files`。

#### 发布工作流

已经配置在 `.github/workflows/release-please.yml`

## 文档部署

### MkDocs

```bash
# 本地预览
make docs

# 构建静态站点（英文 + 中文）
make docs-build
```

`mkdocs.yml` 仅包含 `INHERIT: mkdocs.en.yml`；英文配置为 `mkdocs.en.yml`，中文配置为
`mkdocs.zh.yml`。

### GitHub Pages

1. 在仓库 Settings → Pages 中将源设置为 **GitHub Actions**
2. 推送到 master/main 且修改了文档相关文件时，`.github/workflows/docs.yml` 会自动部署
   （英文位于站点根目录，中文位于 `/zh/`）

**工作流（节选）：**

```yaml
name: Deploy Docs

on:
  push:
    branches: [main, master]
    paths:
      - "docs/**"
      - "mkdocs.*.yml"

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7
      - name: Install uv
        uses: astral-sh/setup-uv@v10.4.2
        with:
          python-version: "3.12"
      - name: Install dependencies
        run: uv sync --locked --group docs
      - name: Build documentation (en + zh)
        run: |
          uv run --group docs mkdocs build --strict -f mkdocs.en.yml
          uv run --group docs mkdocs build --strict -f mkdocs.zh.yml
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with:
          path: ./site
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

## 环境配置

### 生产环境检查清单

- [ ] 使用生产级 WSGI 服务器（如 Gunicorn）
- [ ] 启用 HTTPS
- [ ] 配置日志记录
- [ ] 设置环境变量
- [ ] 配置监控和告警
- [ ] 备份数据库
- [ ] 配置防火墙

### 环境变量

```bash
# .env.production
DATABASE_URL=postgresql://user:pass@host:5432/dbname
SECRET_KEY=your-secret-key
DEBUG=False
LOG_LEVEL=INFO
```

## 监控和日志

### 日志配置

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    handlers=[logging.FileHandler("app.log"), logging.StreamHandler()],
)
```

### 健康检查

```python
from flask import Flask

app = Flask(__name__)


@app.route("/health")
def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}, 200
```

## 故障排除

### 常见问题

**Q: 构建失败怎么办？**

A: 检查以下几点：
1. Python 版本是否符合要求
2. 依赖版本是否兼容
3. 运行 `uv sync` 更新依赖（CI 中使用 `uv sync --locked`）
4. 检查错误日志

**Q: 测试覆盖率不够怎么办？**

A:
```bash
# 查看覆盖率报告（需先 uv add --dev pytest-cov；my_project 为包的导入名）
uv run pytest --cov=my_project --cov-report=html
open htmlcov/index.html
```

**Q: PyPI 发布失败怎么办？**

A:
1. 检查 API token 是否正确
2. 确保包名称唯一
3. 运行 `uv build` 检查构建文件

**Q: 如何回滚版本？**

A:
```bash
# 创建回滚 tag
git tag -a v1.0.0-rollback -m "Rollback to 1.0.0"

# 重新发布旧版本
# 需要从 Git 历史中恢复旧版本
```

## 下一步

- 查看 [快速开始指南](quick-start.md)
- 阅读 [工具链说明](tools.md)
- 学习 [开发规范](development.md)
