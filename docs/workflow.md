# Git 工作流与部署流程

## 分支策略

- `main` — 生产分支，始终可部署
- 直接在 `main` 上开发（小项目简化策略）

## 提交规范

每完成一个步骤或一个重要功能点，提交一次：

```
git add -A
git commit -m "步骤简述"
```

## 部署流程

1. 代码推送到 GitHub `main` 分支
2. Vercel 自动检测到新提交
3. Vercel 自动构建并部署
4. 访问 `.vercel.app` 域名验证

## 环境变量

在 Vercel Dashboard 中配置：
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

本地开发在 `.env.local` 中配置（不提交到 Git）。

## 回滚

Vercel Dashboard → Deployments → 选择上一个版本 → Promote to Production

## Supabase 生产注意事项

- 开发阶段使用 Supabase 开发模式
- 上线前在 Supabase Dashboard 关闭 "Allow new users to sign up without email verification"（可选，但建议开启验证）
- 定期备份数据库（Supabase 自动每天备份，免费层保留7天）
