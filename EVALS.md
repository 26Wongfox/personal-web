# 网站验收清单

## 内容

- [x] 首页能在首屏说明“我是谁、解决什么问题、有什么证据”。
- [x] 经历按时间倒序展示。
- [x] 项目案例有背景、方法和结果字段。
- [x] 每个公开指标经本人确认可公开。
- [x] 邮箱经本人确认公开，手机号保持隐藏。

## 工程

- [x] TypeScript、Lint、Vitest、Playwright、生产构建通过。
- [x] 关键页面具备响应式布局。
- [x] 页面有 title、description、sitemap 和 robots。
- [ ] 生产域名和分析工具已配置。

## 发布门禁

```bash
pnpm run doctor:strict
pnpm typecheck && pnpm lint && pnpm test && pnpm build && pnpm test:e2e
```
