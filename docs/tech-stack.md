# 技术选型

| 层级 | 技术 | 版本 | 理由 |
|------|------|------|------|
| 前端框架 | Next.js (App Router) | 16 | 服务端渲染、文件路由、Vercel 一键部署 |
| 语言 | TypeScript | 5 | 类型安全 |
| 样式 | Tailwind CSS | 4 | 原子化CSS、自定义主题、响应式 |
| 动画 | tw-animate-css | 最新 | Tailwind v4 动画扩展 |
| 后端服务 | Supabase | — | PostgreSQL + Auth + Storage + Realtime |
| Supabase SDK | @supabase/supabase-js + @supabase/ssr | 最新 | 浏览器/服务端客户端 |
| 图标 | Lucide React | 最新 | 轻量、Tree-shaking |
| 工具 | clsx + tailwind-merge | 最新 | className 合并 |
| 日期 | date-fns | 4 | 日期格式化和相对时间 |
| 部署 | Vercel | — | 免费层、GitHub集成、自动部署 |

## 不使用的技术

- **不做 PWA**: 先用网页，PWA 后面看需求再加
- **不做移动端 App**: 响应式网页已覆盖手机
- **不用 NextAuth.js**: Supabase Auth 与 RLS 深度集成，够用
- **不用 Redux/Zustand**: Context + hooks 够用
- **不用 ORM**: Supabase SDK 直接查询
