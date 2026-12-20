# 常见问题排查 SOP

## `pnpm: command not found`

执行 `npm install --global pnpm`，重新打开终端，确认 `pnpm --version`。

## 依赖安装失败或 DNS 错误

先检查 `curl -I https://registry.npmjs.org/next`。公司网络、代理或 DNS 会影响安装；切换到可访问 npm 的网络后重新执行 `pnpm install`。不要提交 `node_modules`。

## 页面能打开但登录提示未配置

确认项目根目录存在 `.env.local`，变量名与 `.env.example` 完全一致，然后重启 `pnpm dev`。

## Supabase 读写 401/403

检查用户是否已登录、迁移是否执行、RLS policy 是否允许当前角色。用 Dashboard 的 SQL Editor 查看表和策略。

## Playwright 找不到浏览器

执行 `pnpm exec playwright install chromium`。这会下载浏览器文件，网络受限时需要可访问外网的网络。

## Build 失败

依次运行 `pnpm typecheck`、`pnpm lint`，先修复第一个错误，再运行 `pnpm build`。

## Doctor 检查失败

执行 `pnpm run doctor` 查看具体项目。依赖失败执行 `pnpm install`；环境变量失败复制 `.env.example` 为 `.env.local` 并填写 Supabase URL 和 anon key；数据库失败检查网络、URL 和 Supabase 项目状态；端口失败停止占用 3000 的旧开发进程。

## Doctor 检查失败

执行 `pnpm run doctor` 查看具体项目。依赖失败执行 `pnpm install`；环境变量失败复制 `.env.example` 为 `.env.local` 并填写 Supabase URL 和 anon key；数据库失败检查网络、URL 和 Supabase 项目状态；端口失败停止占用 3000 的旧开发进程。
