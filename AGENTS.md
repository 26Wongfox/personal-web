# Codex 项目指引

## 项目定位

这是黄智宽的个人专业品牌网站，内容围绕数据分析、业务增长、数据产品和 AI Agent。内容事实以 `content/profile.ts` 和 `docs/research/` 为来源；新增公开事实先在文档中标注来源或待确认状态。

## 技术栈

Next.js App Router、TypeScript、Tailwind CSS v4、Supabase（后续内容管理）、pnpm、Vitest、Playwright、Vercel。

## 开发规范

- 页面放在 `app/`，个人内容放在 `content/`，可复用 UI 放在 `components/`。
- 项目、经历和文章优先使用静态内容文件，避免为低频内容过早引入后台。
- API 输入用 Zod 校验；错误返回明确 HTTP 状态码和 `{ error: string }`。
- 不公开手机号；邮箱、雇主内部指标、客户数据和未授权图片必须经过本人确认。
- 每项修改先更新 `TASKS.md` 中的验收条件，完成后同步 `HANDOFF.md`、`EVALS.md` 或 `CHANGELOG.md`。

## 验证命令

```bash
pnpm install
pnpm run doctor
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```

## Codex 工作方式

1. 先读取 `PROJECT.md`、`TASKS.md`、`HANDOFF.md`、相关设计/研究文档和当前代码。
2. 区分已确认事实、简历提供但待公开确认的内容、合理推测和待研究信息。
3. 先给出计划和待决策项，再小步修改。
4. 每次修改后运行最贴近的检查；失败时修复根因并更新文档。
5. 涉及公开内容、账号授权、密钥、生产数据、付费服务、GitHub push、Vercel 部署或域名时，准备具体步骤并暂停等待确认。
6. 完成后报告文件、测试、未完成项和风险。
