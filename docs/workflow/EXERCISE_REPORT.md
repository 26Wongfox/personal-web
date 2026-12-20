# 工作流实战验证报告

## 样例功能

Idea Board：用户打开 `/workflow-demo`，看到一个示例想法，输入新想法并提交；页面调用 `/api/workflow-demo`，API 使用 Zod 校验并返回新记录。

## 过程产物

- 产品：`TASKS.md` 中的 WF-003，使用工作流模板定义页面、API、校验和验收。
- 设计：页面包含加载、成功、失败和空输入反馈；核心动作使用可访问标签。
- 技术：GET/POST API、Zod schema、明确的 201/400 响应。
- 开发：页面、API、E2E 测试和文档在同一变更中提交。
- 质量：typecheck、lint、unit、build 和 Playwright 均通过。

## 验收结果

- [x] 页面 `/workflow-demo` 可访问。
- [x] 示例数据可见。
- [x] 用户可以提交新想法。
- [x] 成功状态显示“已创建”。
- [x] E2E 验证页面和交互。
- [x] 生产构建包含新页面和 API。

## 发现与改进

- pnpm 的 `doctor` 是内置命令，项目脚本必须使用 `pnpm run doctor`。
- Supabase 配置属于云端授权，基础页面需要能在无云端配置时运行，真实数据功能在授权后验收。
- Playwright webServer 需要允许本地端口绑定；受限执行环境中应使用带网络权限的验证命令。
