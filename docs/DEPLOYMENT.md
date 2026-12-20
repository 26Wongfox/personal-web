# 部署与维护指南

## 预发布

1. 在 GitHub 创建分支并推送变更。
2. 在 Vercel 导入 `26Wongfox/personal-web`，生成 Preview。
3. 使用 `EVALS.md` 检查页面、内容、移动端和链接。

## 生产

```bash
pnpm run doctor:strict
pnpm typecheck && pnpm lint && pnpm test && pnpm build && pnpm test:e2e
```

确认公开内容、联系方式、域名、环境变量和回滚版本后再发布。GitHub push、Vercel 项目创建、域名和分析工具属于外部授权操作，当前未执行。

## 内容更新

编辑 `content/profile.ts` 后运行完整质量门禁；新增文章可先在 `content/articles/` 使用 Markdown，第二阶段再接入内容管理系统。每次公开更新同步 `TASKS.md`、`HANDOFF.md` 和 `CHANGELOG.md`。


## 当前生产环境

- Production URL：<https://personal-website-public-six.vercel.app>
- Vercel 项目：`personal-website-public`
- 部署方式：独立 Vercel 项目，本地源码部署
- 当前部署状态：Ready
- 生产验证：`/`、`/projects`、`/writing/ai-analysis-agent-notes`、`/api/health`、`/sitemap.xml`、`/robots.txt` 均返回 HTTP 200。
