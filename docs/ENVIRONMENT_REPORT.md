# 环境检查报告

检查时间：2026-12-20（本次会话环境时间）

| 项目 | 结果 |
|---|---|
| macOS | 26.6.2 |
| 架构 | x86_64 / Intel |
| Shell | `/bin/zsh` 5.9 |
| Homebrew | 7.0.13，路径 `/usr/local/bin/brew` |
| Git | 2.50.1，已配置 user.name/user.email |
| Node.js | v22.17.0，满足 Next.js 需要 |
| npm | 11.11.0 |
| pnpm | 9.15.4 |
| VS Code CLI | 3.32.10；当前发现应用位于 `~/Downloads/Visual Studio Code.app` |
| Codex CLI | 0.174.0 |
| PostgreSQL CLI | 未发现 `psql` |
| Docker/OrbStack | `docker` 和 `orb` 命令存在，未启动本地数据库 |
| npm 网络 | 当前 DNS 无法解析 `registry.npmjs.org`，因此本次无法完成依赖下载 |

## 最小化方案

已有工具链已满足开发要求，不重复安装 Node、Git、pnpm 或 Codex。Node 22 LTS、pnpm 9、Next.js App Router、Supabase 云数据库、Vitest 和 Playwright 作为默认组合。PostgreSQL 先使用 Supabase 托管实例；需要离线本地数据库时再启用 Docker/OrbStack。

## 当前授权依赖

- 需要网络可访问 npm registry 才能安装项目依赖和 Playwright Chromium。
- 需要用户创建或登录 Supabase 项目并提供 URL/anon key，才能验证真实数据库读写和 Magic Link。
- 需要用户登录 GitHub/Vercel，才能创建仓库和部署。

## 已完成

- 创建模板目录和基础工程文件。
- 写入页面、API、Supabase 客户端、迁移、测试、Codex 指引和新手文档。
- 初始化 Git 并完成静态文件检查（见交付报告）。
