# 个人 AI 产品标准开发工作流

这套工作流把一个想法推进到可发布版本，适用于一个人使用 Codex 开发个人 AI 产品。每个阶段都有输入、产物、验证和完成条件；文档放在项目仓库内，代码和文档一起迭代。

## 阶段总览

1. 产品：写 Product Brief、PRD、User Stories、功能清单和验收标准。
2. 设计：确定页面结构、用户流程、交互规则和组件计划。
3. 技术：确定架构、数据库、API、安全边界、选型和风险。
4. 交付：拆解任务、管理依赖、记录里程碑和阶段验收。
5. AI 开发：让 Codex 读取上下文、计划、修改、验证、提交和更新文档。
6. 质量：执行类型检查、Lint、单元、API、E2E、构建和回归。
7. 发布：管理环境、预览、生产、日志、备份和回滚。
8. 迭代：记录变更、复盘指标和下一轮需求。

## 每个需求的最小路径

```text
Brief → PRD → User Stories → Design → Technical Design → TASKS.md
→ Codex 实现 → 测试 → Preview → 验收 → Production → CHANGELOG
```

## 文件约定

- 当前项目的工作项写在根目录 `TASKS.md`。
- 产品和技术决策使用 `docs/decisions/`，每个决策一个 Markdown 文件。
- 可复制的空白模板位于 `docs/workflow/templates/`。
- 完成一个阶段后，在 `TASKS.md` 勾选验收项，并在 `CHANGELOG.md` 记录结果。
