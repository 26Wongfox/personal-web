# 测试计划

## 测试层级

- 单元：纯函数、schema、状态转换。
- API：状态码、输入校验、鉴权、错误响应和数据库边界。
- E2E：用户从页面开始的核心流程。
- 回归：每次 PR 运行 typecheck、lint、unit、build；核心流程运行 E2E。

## 质量门禁

```bash
pnpm run doctor:strict
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```

## 缺陷记录

每个缺陷包含复现步骤、预期、实际、日志、影响、根因、修复和回归测试。
