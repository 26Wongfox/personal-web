# 新项目初始化 SOP

1. `cp -R ~/Developer/templates/fullstack-starter ~/Developer/projects/<name>`。
2. 删除 `.git`、`.next`、`node_modules`，运行 `pnpm install`。
3. 创建独立 Supabase 项目，执行迁移，填写 `.env.local`。
4. `git init -b main`，创建 GitHub 仓库并推送。
5. 在 Vercel 导入仓库，填写环境变量，先部署 Preview。
6. 运行 typecheck、lint、单元测试、E2E 和 build。
7. 写清 README 的业务目标、数据表、环境变量和回滚方式。
