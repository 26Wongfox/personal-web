# 个人品牌网站任务看板

## 当前里程碑：MVP 内容网站

| ID | 任务 | 状态 | 依赖 | 验证 |
|---|---|---|---|---|
| P0-001 | 检查仓库与开发环境 | Done | - | `docs/`、remote 检查 |
| P1-001 | 明确品牌定位与公开边界 | Done | 简历素材 | `docs/research/BRAND_POSITIONING.md` |
| P1-002 | 盘点经历、项目、文章和联系方式 | Done | P1-001 | `CONTENT_INVENTORY.md` |
| P2-001 | 建立竞品研究框架 | Ready | 网络研究 | `COMPETITOR_RESEARCH.md` |
| P2-002 | 确认视觉方向和页面结构 | Done | P1-001 | `DESIGN_DIRECTION.md` |
| P3-001 | 完成首页和导航 | Done | P2-002 | Playwright |
| P3-002 | 完成经历、项目、文章和联系页面 | Done | 内容盘点 | typecheck/build |
| P3-003 | 补充真实文章正文和素材图 | Blocked | 本人提供素材 | 内容审阅 |
| P4-001 | 完成 SEO、响应式和基础可访问性 | In progress | 页面完成 | Evals |
| P5-001 | Vercel Production 部署 | Done | Vercel 账号授权 | 线上访问 |
| P5-002 | GitHub 自动部署连接、域名和分析 | Blocked | Hobby team 限制/账号配置 | 线上自动发布 |
| P6-001 | 公开内容审核 | Done | 本人确认 | `EVALS.md` |

## 阶段验收

- [x] 首页、经历、项目、文章、联系页面可构建。
- [x] 简历素材已整理，敏感字段默认隐藏。
- [x] TypeScript、Lint、单元、E2E、构建通过。
- [ ] 竞品研究完成 8–12 个样本。
- [x] 本人确认公开内容、项目结果和邮箱。
- [ ] 生产部署和域名完成。
