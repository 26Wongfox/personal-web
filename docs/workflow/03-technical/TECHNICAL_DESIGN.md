# 技术设计说明

## 架构

描述浏览器、Next.js 页面/API、Supabase PostgreSQL、第三方 AI 服务和 Vercel 的边界。

## 数据设计

| 表 | 字段 | 主键 | 权限 | 索引 | 保留策略 |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

所有数据库变更写入 `supabase/migrations/`，并说明 RLS policy。

## API 规范

| Method | Path | Auth | Input | Success | Error |
|---|---|---|---|---|---|
| GET | `/api/...` |  |  | 200 | 400/401/500 |

API 先做 Zod 校验，再访问数据；错误响应使用 `{ error: string }`。

## 安全设计

- 浏览器只使用 anon key；Service Role Key 只在服务端使用。
- 认证、授权、RLS、输入校验、速率限制和日志脱敏逐项检查。
- 不把用户数据、密钥和完整 Prompt 写入日志。

## 选型与风险

记录方案、选择理由、替代方案、迁移成本和触发复盘的信号。
