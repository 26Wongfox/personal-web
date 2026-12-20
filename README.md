# Personal Website

黄智宽的个人专业品牌网站，展示数据分析、用户增长、数据产品和 AI Agent 实践。

## 本地开发

```bash
pnpm install
pnpm run doctor
pnpm dev
```

打开 <http://localhost:3000>。

## 项目文档

- [项目目标与技术决策](PROJECT.md)
- [任务看板](TASKS.md)
- [当前交接状态](HANDOFF.md)
- [网站验收](EVALS.md)
- [品牌定位](docs/research/BRAND_POSITIONING.md)
- [内容盘点](docs/research/CONTENT_INVENTORY.md)
- [设计方向](docs/design/DESIGN_DIRECTION.md)
- [竞品研究](docs/research/COMPETITOR_RESEARCH.md)

## 内容维护

个人简介、经历、项目和文章入口维护在 `content/profile.ts`。新增公开内容前先检查隐私和事实来源，再更新 `TASKS.md` 与测试。

## 部署

生产发布前执行：

```bash
pnpm run doctor:strict
pnpm typecheck && pnpm lint && pnpm test && pnpm build && pnpm test:e2e
```

Vercel、域名、分析工具和最终联系方式需要账号与本人授权后配置。
