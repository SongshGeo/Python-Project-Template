/*
 * Every word on the showcase site lives here, in English and Chinese.
 * The map, the line strips and the repository atlas are all rendered from
 * this one file, so a station described once reads the same everywhere.
 *
 * This site is template-only: scripts/configure_project.py deletes the whole
 * template-site/ directory when a new project is configured.
 */
window.SITE = {
  repo: "https://github.com/SongshGeo/Python-Project-Template",

  ui: {
    skip: { en: "Skip to the map", zh: "跳到线路图" },
    navMap: { en: "Map", zh: "线路图" },
    navLines: { en: "Lines", zh: "线路" },
    navLoop: { en: "Agent loop", zh: "Agent 环线" },
    navAtlas: { en: "Atlas", zh: "全站目录" },
    navStart: { en: "Start", zh: "上车" },
    useTemplate: { en: "Use this template", zh: "使用此模板" },
    readLines: { en: "Ride the lines", zh: "沿线浏览" },
    heroEyebrow: { en: "Python Project Template", zh: "Python 项目模板" },
    heroTitle: {
      en: "Every part of a Python project, on one map.",
      zh: "一张线路图，看懂 Python 项目的每一个部分。",
    },
    heroLead: {
      en: "Six lines run through this template: setting up, writing code, checking quality, releasing, publishing docs, and working with AI agents. Every stop is a real file or folder in the repository. Select one to see what it does.",
      zh: "这个模板里跑着六条线：初始化、写代码、质量检查、发布、文档，以及与 AI agent 协作。每一站都是仓库里真实存在的文件或目录。点一下，看看它做什么。",
    },
    legendHint: { en: "Show one line", zh: "只看一条线" },
    showAll: { en: "All lines", zh: "全部线路" },
    cardEmptyTitle: { en: "Select a stop", zh: "选一个站" },
    cardEmptyBody: {
      en: "Click or tab to any station on the map. Interchanges, the larger white stops with a black ring, are files that more than one line depends on.",
      zh: "点击或用 Tab 键选中地图上的任意一站。黑框白心的大圆点是换乘站：被不止一条线共同依赖的文件。",
    },
    cardWhat: { en: "What it is", zh: "它是什么" },
    cardRun: { en: "Try it", zh: "试一下" },
    cardFate: { en: "In your new project", zh: "在你的新项目里" },
    cardLines: { en: "Lines", zh: "所在线路" },
    terminus: { en: "Outside the repo", zh: "仓库之外" },
    interchange: { en: "Interchange", zh: "换乘站" },
    linesTitle: { en: "The lines, stop by stop", zh: "逐站看每条线" },
    linesLead: {
      en: "Each line is a sequence you actually go through. Stops are in the order things happen.",
      zh: "每条线都是你实际会走一遍的流程，站点按发生顺序排列。",
    },
    stops: { en: "stops", zh: "站" },
    loopTitle: { en: "How the work is managed", zh: "项目管理体系" },
    loopLead: {
      en: "Code is only half of a project. The other half is the context: why it is built this way, what is done, what comes next. This template keeps that context in the repository, in three layers that you and any AI agent share.",
      zh: "代码只是项目的一半，另一半是上下文：为什么这样设计、做到了哪里、下一步是什么。这个模板把上下文放进仓库，分三层，由你和任何 AI agent 共同维护。",
    },
    loopCycleTitle: { en: "One task, one lap", zh: "一个任务，跑一圈" },
    atlasTitle: { en: "Repository atlas", zh: "全站目录" },
    atlasLead: {
      en: "Everything in the template, and what happens to it when you configure your own project. Nothing marked “removed” follows you.",
      zh: "模板里的每一样东西，以及配置你自己的项目时它会怎样。标为「删除」的内容不会跟着你走。",
    },
    filterAll: { en: "Everything", zh: "全部" },
    filterChanges: { en: "Changed on setup", zh: "初始化时会变" },
    commandsTitle: { en: "Commands you will type", zh: "常用命令" },
    startTitle: { en: "Board here", zh: "从这里上车" },
    startLead: {
      en: "Four steps from this page to your own project.",
      zh: "从这一页到你自己的项目，四步。",
    },
    copy: { en: "Copy", zh: "复制" },
    copied: { en: "Copied", zh: "已复制" },
    footerSite: {
      en: "This page lives in template-site/ of the template repository. Configuring a new project deletes it, so your project starts with its own docs, not this tour.",
      zh: "本页位于模板仓库的 template-site/ 目录。配置新项目时它会被删除，你的项目从自己的文档开始，而不是这份导览。",
    },
    footerLicense: { en: "MIT License", zh: "MIT 许可证" },
    noscript: {
      en: "This tour needs JavaScript. The README covers the same ground.",
      zh: "这份导览需要 JavaScript。README 里有同样的内容。",
    },
  },

  // What configure_project.py (or the setup-project skill) does to a path.
  fates: {
    kept: { en: "Kept", zh: "保留" },
    renamed: { en: "Renamed", zh: "改名" },
    reset: { en: "Reset", zh: "重置" },
    rewritten: { en: "Rewritten", zh: "重写" },
    cleared: { en: "Cleared", zh: "清空" },
    removed: { en: "Removed", zh: "删除" },
    fill: { en: "Yours to fill", zh: "待你填写" },
    check: { en: "Check", zh: "请核对" },
  },

  lines: [
    {
      id: "setup",
      color: "#00808A",
      name: { en: "Setup line", zh: "初始化线" },
      tagline: {
        en: "From “Use this template” to a configured project, once.",
        zh: "从「Use this template」到配置完成的项目，只走一次。",
      },
      stops: ["tpl", "make", "lock", "cfg", "pyp", "prec", "mb"],
      steps: {
        tpl: { en: "Create your repository from the template", zh: "用模板创建你的仓库", cmd: "gh repo create my-project --template SongshGeo/Python-Project-Template --private --clone" },
        make: { en: "Install and configure in one go", zh: "一条命令安装并配置", cmd: "make setup" },
        lock: { en: "uv installs the exact locked versions", zh: "uv 按锁定的版本安装依赖", cmd: "uv sync" },
        cfg: { en: "Name, description, package rename, version 0.1.0", zh: "填写名称和描述，重命名包，版本归零到 0.1.0", cmd: "make configure-project" },
        pyp: { en: "Your metadata is now in [project]", zh: "你的项目信息写入 [project]", cmd: "uv add <package>" },
        prec: { en: "Hooks will run on every commit", zh: "此后每次提交都会运行检查", cmd: "uv run pre-commit install" },
        mb: { en: "Draft the project context for agents", zh: "为 agent 起草项目上下文", cmd: "/setup-project" },
      },
    },
    {
      id: "dev",
      color: "#C2364A",
      name: { en: "Develop line", zh: "开发线" },
      tagline: {
        en: "Daily work: read the rules, write code, explore, test.",
        zh: "日常开发：读规则、写代码、做探索、跑测试。",
      },
      stops: ["agents", "src", "conf", "nb", "tests", "make"],
      steps: {
        agents: { en: "Know the house rules", zh: "先了解项目规范", cmd: "cat AGENTS.md" },
        src: { en: "Write the code in your package", zh: "在你的包里写代码", cmd: "uv run python -m my_project" },
        conf: { en: "Keep settings out of code", zh: "把配置从代码里拿出来", cmd: "config/config.yaml" },
        nb: { en: "Try ideas before they become code", zh: "想法先在 notebook 里试", cmd: "uv run --with jupyterlab jupyter lab" },
        tests: { en: "Write the test first, then make it pass", zh: "先写测试，再让它通过", cmd: "uv run pytest" },
        make: { en: "Run the suite the short way", zh: "用简短命令跑测试", cmd: "make test" },
      },
    },
    {
      id: "quality",
      color: "#E2A008",
      ink: "#2A1F00",
      name: { en: "Quality line", zh: "质量线" },
      tagline: {
        en: "The same checks on your laptop and on every pull request.",
        zh: "本地和每个 pull request 上跑的是同一套检查。",
      },
      stops: ["pyp", "prec", "tox", "wf", "prchk"],
      steps: {
        pyp: { en: "Rules live in [tool.ruff] and [tool.interrogate]", zh: "规则写在 [tool.ruff] 和 [tool.interrogate]", cmd: "uv run ruff check --fix ." },
        prec: { en: "Lint, format, docstrings and types on commit", zh: "提交时检查代码风格、格式、文档字符串和类型", cmd: "uv run pre-commit run --all-files" },
        tox: { en: "Every supported Python, locally", zh: "在本地跑遍所有支持的 Python 版本", cmd: "make tox" },
        wf: { en: "ci.yml repeats it all in the cloud", zh: "ci.yml 在云端再跑一遍", cmd: ".github/workflows/ci.yml" },
        prchk: { en: "Green checks on the pull request", zh: "pull request 上亮起绿灯", cmd: "gh pr checks" },
      },
    },
    {
      id: "release",
      color: "#2F6DB5",
      name: { en: "Release line", zh: "发布线" },
      tagline: {
        en: "Commit messages in, versioned releases out. No hand-edited versions.",
        zh: "输入提交信息，输出带版本号的发布。不用手改版本号。",
      },
      stops: ["pyp", "rpc", "man", "wf", "chg", "pypi"],
      steps: {
        pyp: { en: "The version lives in [project]", zh: "版本号写在 [project] 里", cmd: "git commit -m \"feat: add exporter\"" },
        rpc: { en: "Release rules: Python, tags like v1.2.3", zh: "发布规则：Python 类型，tag 形如 v1.2.3", cmd: "release-please-config.json" },
        man: { en: "The last released version", zh: "上一次发布的版本", cmd: ".release-please-manifest.json" },
        wf: { en: "release-please opens a release pull request", zh: "release-please 自动开出发版 PR", cmd: ".github/workflows/release-please.yml" },
        chg: { en: "Merging it writes the changelog and tags", zh: "合并后写入更新日志并打 tag", cmd: "gh pr merge --squash" },
        pypi: { en: "Optional: publish the package", zh: "可选：发布到 PyPI", cmd: "PUBLISH_TO_PYPI=true" },
      },
    },
    {
      id: "docs",
      color: "#2E7D46",
      name: { en: "Docs line", zh: "文档线" },
      tagline: {
        en: "Markdown in docs/, a published site out.",
        zh: "在 docs/ 写 Markdown，发布成网站。",
      },
      stops: ["docsdir", "zen", "wf", "pages"],
      steps: {
        docsdir: { en: "Write pages in Markdown", zh: "用 Markdown 写页面", cmd: "docs/index.md" },
        zen: { en: "Preview with live reload", zh: "本地预览，保存即刷新", cmd: "make docs" },
        wf: { en: "docs.yml builds on every docs change", zh: "docs.yml 在文档变动时构建", cmd: ".github/workflows/docs.yml" },
        pages: { en: "The site goes live", zh: "网站上线", cmd: "Settings → Pages → GitHub Actions" },
      },
    },
    {
      id: "agent",
      color: "#7445B0",
      loop: true,
      name: { en: "Agent loop", zh: "Agent 环线" },
      tagline: {
        en: "Rules, memory and playbooks that you and AI agents share.",
        zh: "你和 AI agent 共用的规则、记忆和操作手册。",
      },
      stops: ["mb", "skills", "claude", "agents"],
      steps: {
        mb: { en: "Read the project memory first", zh: "先读项目记忆", cmd: "memory-bank/progress.md" },
        skills: { en: "Run a playbook instead of improvising", zh: "照操作手册做，不临场发挥", cmd: "/quality-check" },
        claude: { en: "Claude Code loads the rules and skills", zh: "Claude Code 载入规则和 skill", cmd: "claude" },
        agents: { en: "One rule file for every agent", zh: "所有 agent 共用一份规则", cmd: "AGENTS.md" },
      },
    },
  ],

  // x/y are map grid units; lab is where the label sits (n, s, e, w, ne, nw, se, sw).
  stations: {
    tpl: {
      x: 0, y: 3, lab: "s", terminus: true,
      name: { en: "Use this template", zh: "Use this template" },
      what: {
        en: "GitHub's “Use this template” button copies this repository into a new one of yours, without this repository's history.",
        zh: "GitHub 上的「Use this template」按钮会把本仓库复制为你名下的新仓库，不带本仓库的提交历史。",
      },
      cmd: "gh repo create my-project --template SongshGeo/Python-Project-Template --private --clone",
      fate: null,
    },
    make: {
      x: 2, y: 3, lab: "n", path: "makefile",
      what: {
        en: "Short names for everyday commands: setup, test, tox, docs. It only wraps uv, and stops with an install hint if uv is missing.",
        zh: "给日常命令起的短名字：setup、test、tox、docs。它只是包了一层 uv，没装 uv 时会提示安装方法。",
      },
      cmd: ["make setup", "make test", "make tox", "make docs"],
      fate: "kept",
    },
    lock: {
      x: 4, y: 3, lab: "s", path: "uv.lock",
      what: {
        en: "The exact version of every dependency, so your laptop, a colleague's and CI install the same thing. Committed to git; uv rewrites it when dependencies change.",
        zh: "每个依赖的精确版本，保证你的电脑、同事的电脑和 CI 装的是同一套东西。纳入 git；依赖变化时由 uv 自动更新。",
      },
      cmd: "uv sync",
      fate: "kept",
    },
    cfg: {
      x: 6, y: 3, lab: "n", path: "scripts/configure_project.py",
      what: {
        en: "The one-time setup wizard. It sets your name and description, renames src/songshgeo/ to your package, resets the version to 0.1.0, rewrites the READMEs, clears the changelog and deletes the template-only files, including this site.",
        zh: "一次性的初始化向导：写入名称和描述，把 src/songshgeo/ 改名为你的包，版本归零到 0.1.0，重写 README，清空更新日志，并删除仅属于模板的文件（包括本网站）。",
      },
      cmd: "uv run python scripts/configure_project.py --name my-project --description \"…\"",
      fate: "kept",
    },
    pyp: {
      x: 8, y: 3, lab: "sw", path: "pyproject.toml",
      what: {
        en: "The one config file: metadata and runtime dependencies in [project], dev and docs tools in [dependency-groups], and settings for Ruff and interrogate.",
        zh: "唯一的配置文件：[project] 放元数据和运行时依赖，[dependency-groups] 放开发和文档工具，另有 Ruff 与 interrogate 的设置。",
      },
      cmd: ["uv add <package>", "uv add --dev <package>"],
      fate: "renamed",
    },
    prec: {
      x: 10, y: 3, lab: "n", path: ".pre-commit-config.yaml",
      what: {
        en: "Checks that run before every commit: Ruff lint and format, notebook clean-up, file hygiene, docstring coverage of at least 80%, and mypy.",
        zh: "每次提交前运行的检查：Ruff 检查与格式化、notebook 清理、文件规范、不低于 80% 的文档字符串覆盖率，以及 mypy。",
      },
      cmd: "uv run pre-commit run --all-files",
      fate: "kept",
    },
    tox: {
      x: 11.5, y: 3, lab: "s", path: "tox.ini",
      what: {
        en: "Runs the tests on Python 3.11 to 3.14 through tox-uv, with the versions pinned in uv.lock.",
        zh: "通过 tox-uv 在 Python 3.11 到 3.14 上跑测试，依赖版本取自 uv.lock。",
      },
      cmd: ["make tox", "uv run tox -e py312"],
      fate: "kept",
    },
    wf: {
      x: 13, y: 3, lab: "ne", path: ".github/workflows/",
      what: {
        en: "Where three lines meet. ci.yml checks every push and pull request, release-please.yml versions and releases, docs.yml publishes your docs.",
        zh: "三条线在这里交汇：ci.yml 检查每次推送和 pull request，release-please.yml 负责版本与发布，docs.yml 发布文档。",
      },
      cmd: "gh run list",
      fate: "kept",
    },
    prchk: {
      x: 16, y: 3, lab: "s", terminus: true,
      name: { en: "Pull request checks", zh: "PR 检查" },
      what: {
        en: "Every push and pull request runs pre-commit and pytest on Python 3.11 to 3.14. Turn on branch protection to require them before merging.",
        zh: "每次推送和 pull request 都会运行 pre-commit，并在 Python 3.11 到 3.14 上跑 pytest。开启分支保护后，可要求检查通过才能合并。",
      },
      cmd: "gh pr checks",
      fate: null,
    },
    rpc: {
      x: 9, y: 1, lab: "w", path: "release-please-config.json",
      what: {
        en: "How releases are cut: the Python release type, tags like v1.2.3, and where the changelog goes.",
        zh: "发布规则：Python 发布类型、形如 v1.2.3 的 tag，以及更新日志的位置。",
      },
      cmd: "cat release-please-config.json",
      fate: "kept",
    },
    man: {
      x: 11, y: 1, lab: "n", path: ".release-please-manifest.json",
      what: {
        en: "The last released version. release-please reads it to work out the next one from your commit messages.",
        zh: "上一次发布的版本号。release-please 据此结合提交信息推算下一个版本。",
      },
      cmd: "cat .release-please-manifest.json",
      fate: "reset",
    },
    chg: {
      x: 14.5, y: 4.5, lab: "e", path: "CHANGELOG.md",
      what: {
        en: "Written by release-please from your Conventional Commit messages (feat:, fix:, …). Never edit it by hand.",
        zh: "由 release-please 根据 Conventional Commits 提交信息（feat:、fix: 等）生成。请勿手动编辑。",
      },
      cmd: "git commit -m \"fix: handle empty input\"",
      fate: "cleared",
    },
    pypi: {
      x: 16, y: 6, lab: "s", terminus: true,
      name: { en: "PyPI", zh: "PyPI" },
      what: {
        en: "Optional. Publishing only runs when the repository variable PUBLISH_TO_PYPI is “true” and a PYPI_TOKEN secret exists, so projects that are not libraries never try.",
        zh: "可选。只有设置了仓库变量 PUBLISH_TO_PYPI 为 \"true\" 并配置了密钥 PYPI_TOKEN 才会发布，不是库的项目不会误发。",
      },
      cmd: "gh variable set PUBLISH_TO_PYPI --body true",
      fate: null,
    },
    docsdir: {
      x: 13, y: -1, lab: "e", path: "docs/",
      what: {
        en: "Your project's documentation, in Markdown. It starts as a short skeleton for you to fill, not as a copy of this tour.",
        zh: "你项目的文档，用 Markdown 写。它从一份简短的骨架开始，等你来填，而不是这份导览的副本。",
      },
      cmd: "docs/index.md",
      fate: "fill",
    },
    zen: {
      x: 13, y: 1, lab: "e", path: "zensical.toml",
      what: {
        en: "Settings for Zensical, the static site generator by the team behind Material for MkDocs: site name, navigation and theme.",
        zh: "Zensical 的配置。Zensical 是 Material for MkDocs 团队推出的静态站点生成器；这里设置站点名称、导航和主题。",
      },
      cmd: ["make docs", "make docs-build"],
      fate: "renamed",
    },
    pages: {
      x: 13, y: 5, lab: "s", terminus: true,
      name: { en: "GitHub Pages", zh: "GitHub Pages" },
      what: {
        en: "docs.yml builds the site and publishes it to GitHub Pages. Set the Pages source to “GitHub Actions” once in the repository settings.",
        zh: "docs.yml 构建网站并发布到 GitHub Pages。只需在仓库设置里把 Pages 来源设为「GitHub Actions」一次。",
      },
      cmd: "Settings → Pages → Source: GitHub Actions",
      fate: null,
    },
    mb: {
      x: 11, y: 5, lab: "w", path: "memory-bank/",
      what: {
        en: "Long-lived project context in plain Markdown: architecture, data model, tech stack, progress, and one plan per task in plans/. Agents read it before working and update it after.",
        zh: "用 Markdown 保存的长期项目上下文：架构、数据模型、技术栈、进度，以及 plans/ 里每个任务一份的计划。agent 动手前读，完成后更新。",
      },
      cmd: "/update-memory-bank",
      fate: "fill",
    },
    skills: {
      x: 13, y: 7, lab: "e", path: ".claude/skills/",
      what: {
        en: "Step-by-step playbooks Claude Code can run: setup-project, upgrade-project, update-memory-bank, quality-check and commit. Other agents can read them as plain documents.",
        zh: "Claude Code 可直接运行的分步操作手册：setup-project、upgrade-project、update-memory-bank、quality-check、commit。其他 agent 可以当普通文档阅读。",
      },
      cmd: ["/quality-check", "/commit"],
      fate: "kept",
    },
    claude: {
      x: 11, y: 9, lab: "s", path: "CLAUDE.md",
      what: {
        en: "Claude Code's entry point. It imports AGENTS.md with @AGENTS.md and adds the list of project skills, so the rules are never written twice.",
        zh: "Claude Code 的入口。它通过 @AGENTS.md 引入规范，再补充项目 skill 列表，规则不必写两遍。",
      },
      cmd: "claude",
      fate: "kept",
    },
    agents: {
      x: 9, y: 7, lab: "nw", path: "AGENTS.md",
      what: {
        en: "The rules every AI agent follows here: full typing, Google-style docstrings, pytest only, Conventional Commits, and keeping the memory bank current. Cursor and Codex read it directly.",
        zh: "所有 AI agent 在这里遵守的规范：完整类型注解、Google 风格文档字符串、只用 pytest、Conventional Commits，并保持 memory bank 更新。Cursor 和 Codex 会直接读取它。",
      },
      cmd: "cat AGENTS.md",
      fate: "kept",
    },
    src: {
      x: 7.25, y: 7, lab: "s", path: "src/songshgeo/",
      what: {
        en: "Your package, with core/ and api/ subpackages to start. Setup renames it to your import name: my-project becomes src/my_project/.",
        zh: "你的包，自带 core/ 和 api/ 两个子包。初始化时改为你的导入名：my-project 会变成 src/my_project/。",
      },
      cmd: "uv run python -c \"import my_project\"",
      fate: "renamed",
    },
    conf: {
      x: 5.5, y: 7, lab: "n", path: "config/",
      what: {
        en: "YAML configuration in the Hydra style: config.yaml composes a data-source file for your platform from ds/ (mac, linux, win).",
        zh: "Hydra 风格的 YAML 配置：config.yaml 从 ds/ 中组合出对应平台（mac、linux、win）的数据源配置。",
      },
      cmd: "config/config.yaml",
      fate: "kept",
    },
    nb: {
      x: 3.75, y: 7, lab: "s", path: "playground.ipynb",
      what: {
        en: "A scratch notebook for trying ideas before they become code in src/. Outputs are kept on commit; nbstripout removes the noisy metadata.",
        zh: "草稿 notebook，想法成熟前先在这里试，再写进 src/。提交时保留输出，nbstripout 会去掉多余的元数据。",
      },
      cmd: "uv run --with jupyterlab jupyter lab playground.ipynb",
      fate: "kept",
    },
    tests: {
      x: 2, y: 7, lab: "w", path: "tests/",
      what: {
        en: "The pytest suite: shared fixtures in conftest.py, helpers in helper.py, and tests for the setup script to start from.",
        zh: "pytest 测试集：conftest.py 放共享 fixture，helper.py 放辅助函数，另附初始化脚本的测试作为起点。",
      },
      cmd: "uv run pytest",
      fate: "kept",
    },
  },

  // The three layers of the project-management system.
  layers: [
    {
      line: "agent",
      title: { en: "Rules", zh: "规则" },
      body: {
        en: "How code is written here. One file, read by every agent.",
        zh: "代码在这里该怎么写。一份文件，所有 agent 都读。",
      },
      items: [
        { path: "AGENTS.md", en: "The single source: typing, docstrings, tests, commits, memory-bank habit.", zh: "唯一来源：类型、文档字符串、测试、提交、memory bank 习惯。" },
        { path: "CLAUDE.md", en: "Imports AGENTS.md and lists the Claude Code skills.", zh: "引入 AGENTS.md，并列出 Claude Code skill。" },
        { path: ".cursor/rules/", en: "A one-line pointer to AGENTS.md, no rules of its own.", zh: "只有一句话指向 AGENTS.md，本身不写规则。" },
      ],
    },
    {
      line: "agent",
      title: { en: "Memory", zh: "记忆" },
      body: {
        en: "What the project is and where it stands. Read before work, updated after.",
        zh: "项目是什么、走到了哪里。动手前读，完成后更新。",
      },
      items: [
        { path: "architecture.md", en: "Structure, module boundaries, key flows.", zh: "结构、模块边界、关键流程。" },
        { path: "model-design.md", en: "Core entities, relationships, invariants.", zh: "核心实体、关系与不变量。" },
        { path: "tech-stack.md", en: "Chosen tools and why.", zh: "选用的工具及理由。" },
        { path: "progress.md", en: "Done, open questions, next steps.", zh: "已完成、待解决、下一步。" },
        { path: "plans/", en: "One implementation plan per task.", zh: "每个任务一份实施计划。" },
      ],
    },
    {
      line: "agent",
      title: { en: "Playbooks", zh: "操作手册" },
      body: {
        en: "Repeatable procedures, so the same task is done the same way.",
        zh: "可复用的流程，同样的任务每次都按同样的方式完成。",
      },
      items: [
        { path: "/setup-project", en: "Configure a fresh copy of the template.", zh: "配置一份全新的模板副本。" },
        { path: "/upgrade-project", en: "Bring an older project up to date, safely re-runnable.", zh: "升级用旧版模板建的项目，可重复运行。" },
        { path: "/update-memory-bank", en: "Refresh architecture, model and progress notes.", zh: "更新架构、模型与进度记录。" },
        { path: "/quality-check", en: "Tests, hooks, docstring coverage, optional tox.", zh: "测试、hook、文档覆盖率，可选 tox。" },
        { path: "/commit", en: "Stage and write a Conventional Commit.", zh: "暂存并写一条 Conventional Commit。" },
        { path: "npx skills add SongshGeo/skills", en: "Optional pack: grill-me, tdd, code-review and more.", zh: "可选技能包：grill-me、tdd、code-review 等。" },
      ],
    },
  ],

  // The task cycle drawn as a circle line; the order is the order of work.
  cycle: [
    { en: "Plan", zh: "计划", note: { en: "Question the request, write memory-bank/plans/<task>.md", zh: "追问需求，写下 memory-bank/plans/<任务>.md" } },
    { en: "Design", zh: "设计", note: { en: "Update architecture.md and model-design.md if the shape changes", zh: "结构有变化时更新 architecture.md 与 model-design.md" } },
    { en: "Build", zh: "实现", note: { en: "Test first, then code; /quality-check before committing", zh: "先写测试再写代码；提交前跑 /quality-check" } },
    { en: "Record", zh: "记录", note: { en: "/commit, then note what changed in progress.md", zh: "/commit 提交，并在 progress.md 记下变化" } },
  ],

  // Full repository listing for the atlas, grouped by where things live.
  atlas: [
    { group: { en: "Your code", zh: "你的代码" }, entries: [
      { path: "src/songshgeo/", lines: ["dev"], fate: "renamed", en: "Your package (core/, api/). Becomes src/<your_import_name>/.", zh: "你的包（core/、api/）。改名为 src/<你的导入名>/。" },
      { path: "tests/", lines: ["dev", "quality"], fate: "kept", en: "pytest suite, fixtures in conftest.py, helpers in helper.py.", zh: "pytest 测试集，conftest.py 放 fixture，helper.py 放辅助函数。" },
      { path: "config/", lines: ["dev"], fate: "kept", en: "Hydra-style YAML: config.yaml plus per-platform ds/ files.", zh: "Hydra 风格 YAML：config.yaml 加按平台区分的 ds/ 文件。" },
      { path: "playground.ipynb", lines: ["dev"], fate: "kept", en: "Scratch notebook; nbstripout tidies it on commit.", zh: "草稿 notebook；提交时由 nbstripout 清理。" },
      { path: "scripts/configure_project.py", lines: ["setup"], fate: "kept", en: "The setup wizard, with en/zh prompts in scripts/locales/.", zh: "初始化向导，中英文提示在 scripts/locales/。" },
    ]},
    { group: { en: "Configuration and tooling", zh: "配置与工具" }, entries: [
      { path: "pyproject.toml", lines: ["setup", "quality", "release"], fate: "renamed", en: "Name, description and version are set for you; dependencies and tool settings stay.", zh: "名称、描述和版本会替你改好；依赖与工具设置保持不变。" },
      { path: "uv.lock", lines: ["setup"], fate: "kept", en: "Locked dependency versions; uv refreshes it on the next sync.", zh: "锁定的依赖版本；下次 uv sync 时自动刷新。" },
      { path: "makefile", lines: ["setup", "dev"], fate: "kept", en: "setup, test, tox, docs, docs-build, report, configure-project.", zh: "setup、test、tox、docs、docs-build、report、configure-project。" },
      { path: "tox.ini", lines: ["quality"], fate: "kept", en: "Python 3.11–3.14 matrix through tox-uv.", zh: "通过 tox-uv 跑 Python 3.11–3.14 矩阵。" },
      { path: ".pre-commit-config.yaml", lines: ["setup", "quality"], fate: "kept", en: "Ruff, nbstripout, file checks, interrogate, mypy.", zh: "Ruff、nbstripout、文件检查、interrogate、mypy。" },
      { path: ".gitignore", lines: [], fate: "kept", en: "Python, tooling and editor leftovers; tmp/ is ignored.", zh: "忽略 Python、工具和编辑器的临时文件；tmp/ 不入库。" },
    ]},
    { group: { en: "Automation", zh: "自动化" }, entries: [
      { path: ".github/workflows/ci.yml", lines: ["quality"], fate: "kept", en: "pre-commit and pytest on 3.11–3.14 for pushes and pull requests.", zh: "推送和 PR 时运行 pre-commit 与 3.11–3.14 的 pytest。" },
      { path: ".github/workflows/release-please.yml", lines: ["release"], fate: "kept", en: "Release pull requests, tags, optional PyPI publishing.", zh: "发版 PR、打 tag、可选的 PyPI 发布。" },
      { path: ".github/workflows/docs.yml", lines: ["docs"], fate: "kept", en: "Builds docs/ with Zensical and deploys to GitHub Pages.", zh: "用 Zensical 构建 docs/ 并部署到 GitHub Pages。" },
      { path: "release-please-config.json", lines: ["release"], fate: "kept", en: "Release type and tag format.", zh: "发布类型与 tag 格式。" },
      { path: ".release-please-manifest.json", lines: ["release"], fate: "reset", en: "Back to 0.1.0 for your first release.", zh: "归零到 0.1.0，迎接你的第一次发布。" },
      { path: "CHANGELOG.md", lines: ["release"], fate: "cleared", en: "Empty; release-please fills it from your commits.", zh: "清空；由 release-please 根据你的提交生成。" },
    ]},
    { group: { en: "Docs", zh: "文档" }, entries: [
      { path: "docs/", lines: ["docs"], fate: "fill", en: "A two-page skeleton for your project's own docs.", zh: "两页骨架，用来写你项目自己的文档。" },
      { path: "zensical.toml", lines: ["docs"], fate: "renamed", en: "Site name and description follow your project.", zh: "站点名称和描述随你的项目更新。" },
      { path: "README.md", lines: [], fate: "rewritten", en: "Replaced with your project's title and description.", zh: "替换为你项目的标题和描述。" },
      { path: "README.zh.md", lines: [], fate: "rewritten", en: "Same, for the Chinese readme.", zh: "中文 README 同样替换。" },
      { path: "LICENSE", lines: [], fate: "check", en: "MIT. Change the copyright line to your name.", zh: "MIT 许可证。请把版权行改成你的名字。" },
    ]},
    { group: { en: "Working with agents", zh: "与 agent 协作" }, entries: [
      { path: "AGENTS.md", lines: ["dev", "agent"], fate: "kept", en: "Coding rules for every agent.", zh: "给所有 agent 的编码规范。" },
      { path: "CLAUDE.md", lines: ["agent"], fate: "kept", en: "Imports AGENTS.md, lists the skills.", zh: "引入 AGENTS.md，列出 skill。" },
      { path: "memory-bank/", lines: ["setup", "agent"], fate: "fill", en: "Describes the template today; /setup-project drafts yours.", zh: "目前描述的是模板本身；/setup-project 会为你重新起草。" },
      { path: ".claude/skills/", lines: ["agent"], fate: "kept", en: "Five project playbooks.", zh: "五个项目操作手册。" },
      { path: ".claude/settings.json", lines: ["agent"], fate: "kept", en: "Pre-approved commands such as uv, make and pytest.", zh: "预先允许的命令，如 uv、make、pytest。" },
      { path: ".claude/recommended-skills.md", lines: ["agent"], fate: "kept", en: "The recommended external skill set and how it maps to the loop.", zh: "推荐的外部 skill 及其在循环中的位置。" },
      { path: ".cursor/", lines: ["agent"], fate: "kept", en: "Pointer rule to AGENTS.md and an ignore list.", zh: "指向 AGENTS.md 的规则和忽略列表。" },
    ]},
    { group: { en: "Template only", zh: "仅属于模板" }, entries: [
      { path: "template-site/", lines: [], fate: "removed", en: "This tour.", zh: "就是这份导览。" },
      { path: ".github/workflows/template-site.yml", lines: [], fate: "removed", en: "Publishes this tour; runs only in the template repository.", zh: "发布这份导览；只在模板仓库运行。" },
      { path: ".github/FUNDING.yml", lines: [], fate: "removed", en: "The template author's sponsor links.", zh: "模板作者的赞助链接。" },
    ]},
  ],

  commands: [
    { cmd: "make setup", en: "Install dependencies, then run the setup wizard", zh: "安装依赖并运行初始化向导" },
    { cmd: "make test", en: "Run pytest", zh: "运行 pytest" },
    { cmd: "make tox", en: "Test on Python 3.11–3.14", zh: "在 Python 3.11–3.14 上测试" },
    { cmd: "make docs", en: "Preview the docs with live reload", zh: "本地预览文档，保存即刷新" },
    { cmd: "uv add <pkg>", en: "Add a runtime dependency", zh: "添加运行时依赖" },
    { cmd: "uv add --dev <pkg>", en: "Add a development tool", zh: "添加开发工具" },
    { cmd: "uv run pre-commit run --all-files", en: "Run every check now", zh: "立即运行全部检查" },
    { cmd: "git commit -m \"feat: …\"", en: "A commit that drives the next release", zh: "一条会推动下次发布的提交" },
  ],

  start: [
    {
      title: { en: "Create your repository", zh: "创建你的仓库" },
      body: { en: "Press “Use this template” on GitHub, or use the GitHub CLI.", zh: "在 GitHub 上点「Use this template」，或使用 GitHub CLI。" },
      cmd: "gh repo create my-project --template SongshGeo/Python-Project-Template --private --clone",
    },
    {
      title: { en: "Configure it", zh: "配置项目" },
      body: { en: "The wizard asks for a name and a description. In Claude Code, the setup-project skill does this plus pre-commit and the memory bank.", zh: "向导会询问名称和描述。在 Claude Code 里运行 setup-project skill，还会顺带装好 pre-commit 并初始化 memory bank。" },
      cmd: "make setup",
    },
    {
      title: { en: "Check what changed", zh: "看看改了什么" },
      body: { en: "Your name is in pyproject.toml and zensical.toml, the package is renamed, the version is 0.1.0, and this tour is gone.", zh: "pyproject.toml 和 zensical.toml 里已是你的名字，包已改名，版本为 0.1.0，这份导览也已删除。" },
      cmd: "git status",
    },
    {
      title: { en: "Make the first commit", zh: "完成第一次提交" },
      body: { en: "Hooks run on commit; CI runs on push. From here, Conventional Commits drive your releases.", zh: "提交时运行 hook，推送后运行 CI。此后，Conventional Commits 会驱动你的发布。" },
      cmd: "git add -A && git commit -m \"chore: initial project setup\"",
    },
  ],
};
