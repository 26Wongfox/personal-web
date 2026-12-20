# 新手开发手册

## 先理解四层结构

- 页面层：`app/` 负责浏览器看到的内容。
- API 层：`app/api/` 负责接收请求、校验和返回 JSON。
- 数据层：Supabase 托管 PostgreSQL，迁移文件记录表结构和权限。
- 质量层：Vitest 验证函数，Playwright 验证浏览器完整流程。

## 让 Codex 帮你开发

把需求写成：`为 [用户] 增加 [动作]，结果是 [可观察结果]；验收条件是 [条件1、条件2]。先检查现有结构，给出计划，修改后运行 typecheck、测试和 build。`

让 Codex 修改前先解释会改哪些文件；让它每次保留可运行状态。出现错误时，复制完整终端输出并要求它定位根因。

## 第一个练习

复制 `app/demo/page.tsx` 为 `app/notes/page.tsx`，添加一个标题和输入框；再在 `app/api/notes/route.ts` 添加 GET/POST。先用内存数据练习，再接 Supabase 表和迁移。

## Git 节奏

```bash
git status
git diff
# 验证通过后
git add . && git commit -m "feat: add notes flow"
```

## 开发前 Doctor 检查

`pnpm dev` 会先执行严格检查，确认 Node.js、pnpm、Git、依赖、Supabase 环境变量、数据库连接和 3000 端口状态。任何失败或警告都会阻止开发服务器启动。

```bash
pnpm run doctor          # 检查并显示结果
pnpm run doctor:strict   # 把警告也视为失败
pnpm exec next dev   # 仅在 Supabase 尚未配置时调试基础页面
```

检查脚本不会打印密钥内容。端口 3000 已被占用时，先停止旧进程，或查看 Doctor 输出的进程信息。

## 开发前 Doctor 检查

`pnpm dev` 会先执行严格检查，确认 Node.js、pnpm、Git、依赖、Supabase 环境变量、数据库连接和 3000 端口状态。任何失败或警告都会阻止开发服务器启动。

```bash
pnpm run doctor
pnpm run doctor:strict
pnpm exec next dev   # 仅在 Supabase 尚未配置时调试基础页面
```

检查脚本不会打印密钥内容。
