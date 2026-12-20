# 部署与维护 SOP

## 本地

`pnpm run doctor` → `pnpm dev` → `pnpm test`。

## Preview

推送分支 → Vercel Preview → 执行 E2E 和手工验收 → 记录 URL 与结果。

## Production

确认 `pnpm run doctor:strict`、构建、迁移计划、环境变量、回滚版本和监控；再由项目负责人批准发布。

## 环境变量

`.env.example` 记录变量名和用途；本地使用 `.env.local`；Vercel 使用项目环境变量。禁止提交真实密钥。

## 备份、日志、回滚

数据库启用 Supabase 备份；日志脱敏并保留请求 ID；发布记录 Git SHA；回滚使用上一稳定部署和向后兼容迁移。
