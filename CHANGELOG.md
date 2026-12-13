# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [3.0.0](https://github.com/SongshGeo/Python-Project-Template/compare/v2.0.0...v3.0.0) (2026-12-13)


### ⚠ BREAKING CHANGES

* projects built from the template now require Python 3.11 or newer; Python 3.10 reached end of life in October 2026.

### Features

* :sparkles: include a github sponsor workflow ([fe69410](https://github.com/SongshGeo/Python-Project-Template/commit/fe694102b43883baf14a108f4703ea60094fc73c))
* :sparkles: include tox.ini ([335c5b3](https://github.com/SongshGeo/Python-Project-Template/commit/335c5b3b9927ee6c3dbcd0242f97c4a82ade3c49))
* :sparkles: 使用 release-please 代替过时的 standard-version ([d76f48c](https://github.com/SongshGeo/Python-Project-Template/commit/d76f48cf319555c22d027f5d2d793bf4d7545bd1))
* :sparkles: 使用 standard-version 进行版本管理 ([bccda87](https://github.com/SongshGeo/Python-Project-Template/commit/bccda87c86295fe3b0f034b7864a6077c760a7d3))
* :sparkles: 更好的版本发布 ([f5ad128](https://github.com/SongshGeo/Python-Project-Template/commit/f5ad128751959e128ffa11b4c142dbb5bbf8ffec))
* :sparkles: 自动 setup 新项目 ([e350678](https://github.com/SongshGeo/Python-Project-Template/commit/e350678576c5de4743dcf98ecf43e7092fc2aa08))
* adopt Claude Code workflow and switch to uv-only ([92b01d9](https://github.com/SongshGeo/Python-Project-Template/commit/92b01d97f42171d4444d3efb8e9d4a91c83046b2))
* adopt Claude Code workflow and switch to uv-only ([0498012](https://github.com/SongshGeo/Python-Project-Template/commit/0498012b25c647265ba4e0f5f235dfbc0f84bac2))
* **cursor:** :sparkles: Add cursorignore file, keep file for plans, and define AI assistant coding rules in cursorrules.mdc ([50ff4f9](https://github.com/SongshGeo/Python-Project-Template/commit/50ff4f995b82f446633f6eba84188ea155eac37b))
* **cursor:** :sparkles: Add new documentation files for architecture, model design, progress, and tech stack ([1c3ce46](https://github.com/SongshGeo/Python-Project-Template/commit/1c3ce469b75d2e03b5dc4ba28c08434779b233a8))
* drop support for Python 3.10 ([444d85d](https://github.com/SongshGeo/Python-Project-Template/commit/444d85d28d888c54c3a7cd2fd45f3699f9768d4c))
* **i18n:** :sparkles: Implement gettext-based internationalization for project configuration script, adding support for English and Chinese translations ([10ca892](https://github.com/SongshGeo/Python-Project-Template/commit/10ca89249d6313993e9d56c48bac9093d6651390))
* **init-this-repo,-commands:-new,-init,-fresh:** now, can build repo, cp initialize files and then generate readme file automatically ([5f69346](https://github.com/SongshGeo/Python-Project-Template/commit/5f693461647e9b73c5968d93f095b87401410251))
* interactive template tour, Zensical docs, Python 3.11-3.14 ([b93ce28](https://github.com/SongshGeo/Python-Project-Template/commit/b93ce28a4a8d5f4ca71369e5944dd28b565aadb8))
* **makefile:** :sparkles: Add multi-version testing support with tox and update README instructions ([f68f78b](https://github.com/SongshGeo/Python-Project-Template/commit/f68f78b812997062d7b8000adc78b95b3b60e7dc))
* **makefile:** :sparkles: Add support for optional dependency groups in setup process ([cd872c6](https://github.com/SongshGeo/Python-Project-Template/commit/cd872c65d44bf104cc128f8bcd22f1926e81c35b))
* **project:** :sparkles: Enhance project setup with uv and poetry support, update README and configuration scripts ([2ac0e5a](https://github.com/SongshGeo/Python-Project-Template/commit/2ac0e5a7844bb27b359f4b2d46ce41cdb49902e5))
* **setup:** reset version to 0.1.0 when configuring a new project ([b8cb185](https://github.com/SongshGeo/Python-Project-Template/commit/b8cb185510f4ccdebc55beaab84cbfc4064ff8b4))
* **setup:** strip template-only content when configuring a project ([f6a05b8](https://github.com/SongshGeo/Python-Project-Template/commit/f6a05b888c49a139e6bb8c7941c0592e145e7dcc))
* **site:** add an interactive bilingual tour of the template ([0b80ec6](https://github.com/SongshGeo/Python-Project-Template/commit/0b80ec6a5fe6f69e713c00ec6f5e36d335c8201f))
* support Python 3.11-3.14, drop end-of-life 3.10 ([7007156](https://github.com/SongshGeo/Python-Project-Template/commit/7007156c9c06e533e2f5809bed190d9f8ac464e3))


### Bug Fixes

* :bug: Fix release please to update python package version ([04c6248](https://github.com/SongshGeo/Python-Project-Template/commit/04c624831786ba9a733e3a85b5fc9b198d7e2a1c))
* :bug: 让 GitHub workflow 在 main 和 master 分支都能用 ([d5c368e](https://github.com/SongshGeo/Python-Project-Template/commit/d5c368e59e08fe9a3c6c46be63cab246e9789cb5))
* :green_heart: 不再默认配置发布到 pypi ([7c078ba](https://github.com/SongshGeo/Python-Project-Template/commit/7c078ba0f047ebf6d26a19d715764a4394b090cf))
* :green_heart: 修正版本更新器 ([46fdbb6](https://github.com/SongshGeo/Python-Project-Template/commit/46fdbb6b7c3f32e9186b20346b63cfa9b7d65a4b))
* :heavy_minus_sign: 不再使用 sourcery 检查代码 ([e60bb53](https://github.com/SongshGeo/Python-Project-Template/commit/e60bb53b6e26f30e616b12596157a189a8cefaea))
* **ci:** :bug: Update documentation build process to clean site direc… ([6bd4cfb](https://github.com/SongshGeo/Python-Project-Template/commit/6bd4cfb3dbf506fee9f88cffc335075bea033df2))
* **ci:** :bug: Update documentation build process to clean site directory, build English and Chinese versions, and verify outputs ([40f2abb](https://github.com/SongshGeo/Python-Project-Template/commit/40f2abb6232800a211833027ee77e9e826d0cf96))
* **ci:** make PyPI publishing opt-in via PUBLISH_TO_PYPI ([afabaac](https://github.com/SongshGeo/Python-Project-Template/commit/afabaac332348ff7be4fe8a18ed69b7d05d16eb0))
* **ci:** move release-please to v5 manifest mode ([a5c78a1](https://github.com/SongshGeo/Python-Project-Template/commit/a5c78a1e930ddc340f758d74e0c804dc1dc077b1))
* **command-new:** now command new run at cmd correctly ([29e4095](https://github.com/SongshGeo/Python-Project-Template/commit/29e4095fd49781c68b779f3be00ff868271a1099))
* **docs:** make the Pages deploy actually run and point at the right repo ([5aa7d9b](https://github.com/SongshGeo/Python-Project-Template/commit/5aa7d9b04a3209f6a2f9b2ee2ae7c4e44717558f))
* **release:** keep uv.lock in step with the release PR ([33d8be8](https://github.com/SongshGeo/Python-Project-Template/commit/33d8be8a85237c20bb974d827548bb87064ed905))
* **release:** mark 3.10 removal as breaking, keep uv.lock in sync ([9cd1a02](https://github.com/SongshGeo/Python-Project-Template/commit/9cd1a026b7bc9872db65c5f35ad1436fa249119d))
* **setup:** ship compiled translations so zh prompts actually load ([b258e78](https://github.com/SongshGeo/Python-Project-Template/commit/b258e7863197dbf0570b829833b44aeb82810b24))
* **test:** run the tox matrix through tox-uv ([5410ddb](https://github.com/SongshGeo/Python-Project-Template/commit/5410ddb36ffa963a4560b9849070dc482fed196b))


### Documentation

* **agents:** make AGENTS.md the single source of agent rules ([d8023d6](https://github.com/SongshGeo/Python-Project-Template/commit/d8023d6527f2bc3b2abdaecab3172a51f8556f7e))
* **cache:** :memo: Add initial documentation files for architecture, progress, and project design ([8910233](https://github.com/SongshGeo/Python-Project-Template/commit/89102334074c7b2fe609dc28f67673d0786df1f3))
* **config:** :memo: Add platform-specific data source configurations for Linux, macOS, and Windows ([4c49090](https://github.com/SongshGeo/Python-Project-Template/commit/4c4909027b01f862cd1e1f6cac67bd180ea5391a))
* **docs:** :memo: Add comprehensive documentation including quick start guide, configuration details, and deployment instructions ([e58ef08](https://github.com/SongshGeo/Python-Project-Template/commit/e58ef08f622a5b4f9fa7a269461301f69403f27f))
* **memory-bank:** record the tooling modernization in progress ([a935a49](https://github.com/SongshGeo/Python-Project-Template/commit/a935a49e391fcae1d6477bed179620a512047c01))
* point the READMEs and memory bank at the tour and Zensical docs ([1da53b6](https://github.com/SongshGeo/Python-Project-Template/commit/1da53b6e6b75e3be318e6cbb0e845d25a3bbab53))
* **readme:** align quick start with the template tour ([#37](https://github.com/SongshGeo/Python-Project-Template/issues/37)) ([e577064](https://github.com/SongshGeo/Python-Project-Template/commit/e577064f00c7b305a3578faaed73edbb3c6667b2))
* **tech-stack:** :memo: Add initial tech stack documentation outlini… ([bfce29c](https://github.com/SongshGeo/Python-Project-Template/commit/bfce29cf7176a315ab62461b89412a03120f734f))
* **tech-stack:** :memo: Add initial tech stack documentation outlining development environment, tooling, quality gates, and testing harness ([5d6b62b](https://github.com/SongshGeo/Python-Project-Template/commit/5d6b62b13af2083df9ea81114b9cf067d35c8048))
* update README and site for the modernized tooling ([a48287d](https://github.com/SongshGeo/Python-Project-Template/commit/a48287d0e43a869067466717510def5e11357ac1))

## [2.0.0](https://github.com/SongshGeo/Python-Project-Template/compare/v1.6.0...v2.0.0) (2026-12-13)


### ⚠ BREAKING CHANGES

* projects built from the template now require Python 3.11 or newer; Python 3.10 reached end of life in October 2026.

### Features

* drop support for Python 3.10 ([444d85d](https://github.com/SongshGeo/Python-Project-Template/commit/444d85d28d888c54c3a7cd2fd45f3699f9768d4c))
* interactive template tour, Zensical docs, Python 3.11-3.14 ([b93ce28](https://github.com/SongshGeo/Python-Project-Template/commit/b93ce28a4a8d5f4ca71369e5944dd28b565aadb8))
* **setup:** reset version to 0.1.0 when configuring a new project ([b8cb185](https://github.com/SongshGeo/Python-Project-Template/commit/b8cb185510f4ccdebc55beaab84cbfc4064ff8b4))
* **setup:** strip template-only content when configuring a project ([f6a05b8](https://github.com/SongshGeo/Python-Project-Template/commit/f6a05b888c49a139e6bb8c7941c0592e145e7dcc))
* **site:** add an interactive bilingual tour of the template ([0b80ec6](https://github.com/SongshGeo/Python-Project-Template/commit/0b80ec6a5fe6f69e713c00ec6f5e36d335c8201f))
* support Python 3.11-3.14, drop end-of-life 3.10 ([7007156](https://github.com/SongshGeo/Python-Project-Template/commit/7007156c9c06e533e2f5809bed190d9f8ac464e3))


### Bug Fixes

* **ci:** make PyPI publishing opt-in via PUBLISH_TO_PYPI ([afabaac](https://github.com/SongshGeo/Python-Project-Template/commit/afabaac332348ff7be4fe8a18ed69b7d05d16eb0))
* **ci:** move release-please to v5 manifest mode ([a5c78a1](https://github.com/SongshGeo/Python-Project-Template/commit/a5c78a1e930ddc340f758d74e0c804dc1dc077b1))
* **docs:** make the Pages deploy actually run and point at the right repo ([5aa7d9b](https://github.com/SongshGeo/Python-Project-Template/commit/5aa7d9b04a3209f6a2f9b2ee2ae7c4e44717558f))
* **release:** keep uv.lock in step with the release PR ([33d8be8](https://github.com/SongshGeo/Python-Project-Template/commit/33d8be8a85237c20bb974d827548bb87064ed905))
* **release:** mark 3.10 removal as breaking, keep uv.lock in sync ([9cd1a02](https://github.com/SongshGeo/Python-Project-Template/commit/9cd1a026b7bc9872db65c5f35ad1436fa249119d))
* **setup:** ship compiled translations so zh prompts actually load ([b258e78](https://github.com/SongshGeo/Python-Project-Template/commit/b258e7863197dbf0570b829833b44aeb82810b24))
* **test:** run the tox matrix through tox-uv ([5410ddb](https://github.com/SongshGeo/Python-Project-Template/commit/5410ddb36ffa963a4560b9849070dc482fed196b))


### Documentation

* **agents:** make AGENTS.md the single source of agent rules ([d8023d6](https://github.com/SongshGeo/Python-Project-Template/commit/d8023d6527f2bc3b2abdaecab3172a51f8556f7e))
* **memory-bank:** record the tooling modernization in progress ([a935a49](https://github.com/SongshGeo/Python-Project-Template/commit/a935a49e391fcae1d6477bed179620a512047c01))
* point the READMEs and memory bank at the tour and Zensical docs ([1da53b6](https://github.com/SongshGeo/Python-Project-Template/commit/1da53b6e6b75e3be318e6cbb0e845d25a3bbab53))
* update README and site for the modernized tooling ([a48287d](https://github.com/SongshGeo/Python-Project-Template/commit/a48287d0e43a869067466717510def5e11357ac1))

## [1.6.0](https://github.com/SongshGeo/Python-Project-Template/compare/v1.5.1...v1.6.0) (2026-07-02)


### Features

* adopt Claude Code workflow and switch to uv-only ([0498012](https://github.com/SongshGeo/Python-Project-Template/commit/0498012b25c647265ba4e0f5f235dfbc0f84bac2))

## [1.5.1](https://github.com/SongshGeo/Python-Project-Template/compare/v1.5.0...v1.5.1) (2026-01-05)


### Bug Fixes

* **ci:** :bug: Update documentation build process to clean site directory, build English and Chinese versions, and verify outputs ([40f2abb](https://github.com/SongshGeo/Python-Project-Template/commit/40f2abb6232800a211833027ee77e9e826d0cf96))

## [1.5.0](https://github.com/SongshGeo/Python-Project-Template/compare/v1.4.0...v1.5.0) (2026-01-04)


### Features

* **cursor:** :sparkles: Add new documentation files for architecture, model design, progress, and tech stack ([1c3ce46](https://github.com/SongshGeo/Python-Project-Template/commit/1c3ce469b75d2e03b5dc4ba28c08434779b233a8))
* **i18n:** :sparkles: Implement gettext-based internationalization for project configuration script, adding support for English and Chinese translations ([10ca892](https://github.com/SongshGeo/Python-Project-Template/commit/10ca89249d6313993e9d56c48bac9093d6651390))


### Documentation

* **config:** :memo: Add platform-specific data source configurations for Linux, macOS, and Windows ([4c49090](https://github.com/SongshGeo/Python-Project-Template/commit/4c4909027b01f862cd1e1f6cac67bd180ea5391a))

## [1.4.0](https://github.com/SongshGeo/Python-Project-Template/compare/v1.3.1...v1.4.0) (2025-12-28)


### Features

* **cursor:** :sparkles: Add cursorignore file, keep file for plans, and define AI assistant coding rules in cursorrules.mdc ([50ff4f9](https://github.com/SongshGeo/Python-Project-Template/commit/50ff4f995b82f446633f6eba84188ea155eac37b))
* **makefile:** :sparkles: Add support for optional dependency groups in setup process ([cd872c6](https://github.com/SongshGeo/Python-Project-Template/commit/cd872c65d44bf104cc128f8bcd22f1926e81c35b))


### Documentation

* **cache:** :memo: Add initial documentation files for architecture, progress, and project design ([8910233](https://github.com/SongshGeo/Python-Project-Template/commit/89102334074c7b2fe609dc28f67673d0786df1f3))

## [1.3.1](https://github.com/SongshGeo/Python-Project-Template/compare/v1.3.0...v1.3.1) (2025-12-28)


### Documentation

* **tech-stack:** :memo: Add initial tech stack documentation outlining development environment, tooling, quality gates, and testing harness ([5d6b62b](https://github.com/SongshGeo/Python-Project-Template/commit/5d6b62b13af2083df9ea81114b9cf067d35c8048))

## [1.3.0](https://github.com/SongshGeo/Python-Project-Template/compare/v1.2.0...v1.3.0) (2025-10-26)


### Features

* **makefile:** :sparkles: Add multi-version testing support with tox and update README instructions ([f68f78b](https://github.com/SongshGeo/Python-Project-Template/commit/f68f78b812997062d7b8000adc78b95b3b60e7dc))
* **project:** :sparkles: Enhance project setup with uv and poetry support, update README and configuration scripts ([2ac0e5a](https://github.com/SongshGeo/Python-Project-Template/commit/2ac0e5a7844bb27b359f4b2d46ce41cdb49902e5))


### Documentation

* **docs:** :memo: Add comprehensive documentation including quick start guide, configuration details, and deployment instructions ([e58ef08](https://github.com/SongshGeo/Python-Project-Template/commit/e58ef08f622a5b4f9fa7a269461301f69403f27f))

## [1.2.0](https://github.com/SongshGeo/Python-Project-Template/compare/v1.1.0...v1.2.0) (2025-02-14)


### Features

* :sparkles: include a github sponsor workflow ([fe69410](https://github.com/SongshGeo/Python-Project-Template/commit/fe694102b43883baf14a108f4703ea60094fc73c))
* :sparkles: 自动 setup 新项目 ([e350678](https://github.com/SongshGeo/Python-Project-Template/commit/e350678576c5de4743dcf98ecf43e7092fc2aa08))


### Bug Fixes

* :bug: Fix release please to update python package version ([04c6248](https://github.com/SongshGeo/Python-Project-Template/commit/04c624831786ba9a733e3a85b5fc9b198d7e2a1c))

## [1.1.0](https://github.com/SongshGeo/Python-Project-Template/compare/v1.0.1...v1.1.0) (2024-12-07)


### Features

* :sparkles: 使用 release-please 代替过时的 standard-version ([d76f48c](https://github.com/SongshGeo/Python-Project-Template/commit/d76f48cf319555c22d027f5d2d793bf4d7545bd1))


### Bug Fixes

* :bug: 让 GitHub workflow 在 main 和 master 分支都能用 ([d5c368e](https://github.com/SongshGeo/Python-Project-Template/commit/d5c368e59e08fe9a3c6c46be63cab246e9789cb5))
* :green_heart: 不再默认配置发布到 pypi ([7c078ba](https://github.com/SongshGeo/Python-Project-Template/commit/7c078ba0f047ebf6d26a19d715764a4394b090cf))

### [1.0.1](https://github.com/SongshGeo/Python-Project-Template/compare/v1.0.0...v1.0.1) (2024-11-18)


### 🐛 Bug Fixes

* :heavy_minus_sign: 不再使用 sourcery 检查代码 ([e60bb53](https://github.com/SongshGeo/Python-Project-Template/commit/e60bb53b6e26f30e616b12596157a189a8cefaea))

## 1.0.0 (2024-11-18)


### ⚠ BREAKING CHANGES

* **build-package:**
* **init-this-repo,-commands:-new,-init,-fresh:**

### 🔧 Chores

* :see_no_evil: 忽略playground笔记本 ([0ea63d3](https://github.com/SongshGeo/Python-Project-Template/commit/0ea63d34a40f8ab5eef41105e98e9166ab170802))


### 🏗️ Build System

* :arrow_up: 放宽版本依赖 ([e0005b2](https://github.com/SongshGeo/Python-Project-Template/commit/e0005b29a3b23351ae959ba62a370b7ba668caf6))
* **build-package:** my first package mksci built ([c3d9a49](https://github.com/SongshGeo/Python-Project-Template/commit/c3d9a497e01a554876703b1335c1b3db1314facb))


### ♻️ Code Refactoring

* :recycle: 删除不再需要的文档工具，更新说明文档 ([7a614e2](https://github.com/SongshGeo/Python-Project-Template/commit/7a614e235c8b862d24fcc6428b62d2a59a94bf01))
* :recycle: 重新配置为python项目模板 ([6b28503](https://github.com/SongshGeo/Python-Project-Template/commit/6b28503fbb2424d110a7edb9ab50efe6af92a99c))


### ✨ Features

* :sparkles: include tox.ini ([335c5b3](https://github.com/SongshGeo/Python-Project-Template/commit/335c5b3b9927ee6c3dbcd0242f97c4a82ade3c49))
* :sparkles: 使用 standard-version 进行版本管理 ([bccda87](https://github.com/SongshGeo/Python-Project-Template/commit/bccda87c86295fe3b0f034b7864a6077c760a7d3))
* :sparkles: 更好的版本发布 ([f5ad128](https://github.com/SongshGeo/Python-Project-Template/commit/f5ad128751959e128ffa11b4c142dbb5bbf8ffec))
* **init-this-repo,-commands:-new,-init,-fresh:** now, can build repo, cp initialize files and then generate readme file automatically ([5f69346](https://github.com/SongshGeo/Python-Project-Template/commit/5f693461647e9b73c5968d93f095b87401410251))


### 🐛 Bug Fixes

* :green_heart: 修正版本更新器 ([46fdbb6](https://github.com/SongshGeo/Python-Project-Template/commit/46fdbb6b7c3f32e9186b20346b63cfa9b7d65a4b))
* **command-new:** now command new run at cmd correctly ([29e4095](https://github.com/SongshGeo/Python-Project-Template/commit/29e4095fd49781c68b779f3be00ff868271a1099))
