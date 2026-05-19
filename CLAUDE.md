# Souvenir (小纪念品)

一个共享记忆空间。朋友/伴侣/家人一起记录美好瞬间的网页应用。

---

## 文档索引

- [需求规格说明](docs/requirements.md)
- [数据库设计](docs/database-schema.md)
- [设计规范](docs/design-system.md)
- [技术选型](docs/tech-stack.md)
- [实施计划](docs/implementation-plan.md)
- [Git工作流与部署](docs/workflow.md)

## 开发日志

每日开发完成后在 `dev-log/YYYY-MM-DD.md` 记录：
- 今日完成事项
- 遇到的问题
- 待办事项
- 下一步计划

## 技术栈

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Supabase

## 关键命令

```bash
npm run dev     # 启动开发服务器 (http://localhost:3000)
npm run build   # 生产构建
npm run lint    # 代码检查
```

## 工作约定

1. 每次只做一个步骤，完成并验证后再继续
2. 每步完成后写 dev-log，提交 git commit
3. 不过度设计，不需要的功能不加
4. 每个功能手动测试后再标记完成
5. 先做核心功能（认证 → 空间 → 时间线），再做辅助和打磨

## 色彩速查

- 页面背景: `#FFF9EC` (奶油黄)
- 情侣: `rose-*` (#F06292 玫瑰粉)
- 闺蜜: `lavender-*` (#B39DDB 淡紫)
- 家人: `warm-*` (#FFAB76 橙色)
- 兄弟: `sky-*` (#64B5F6 蓝色)

## 环境变量

复制 `.env.example` 为 `.env.local`，填入 Supabase 项目 URL 和 ANON_KEY。
