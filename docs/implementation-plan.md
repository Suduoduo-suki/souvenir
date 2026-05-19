# 分步实施计划

## 第 1 步：项目初始化 + 文档 ✅
- [x] 创建 Next.js 项目 + 依赖
- [x] 配置 Tailwind 主题
- [x] 创建目录结构
- [x] 编写标准文档
- [x] 创建 CLAUDE.md
- [ ] 创建 Supabase 项目，配置密钥

## 第 2 步：数据库搭建
- 在 Supabase 执行建表 SQL（7 张表 + RLS + 触发器）
- 创建 Storage Buckets
- 配置 Storage RLS 策略
- 生成 TypeScript 类型
- 编写 Supabase 客户端工具函数

## 第 3 步：认证系统
- 实现 AuthProvider + useAuth hook
- 实现 /login 登录页
- 实现 /register 注册页
- 路由保护中间件（已完成）
- 测试：注册 → 验证 → 登录 → 退出

## 第 4 步：基础 UI 组件库
- Button, Input, Textarea, Modal, Card
- Avatar, Badge, Toast, ConfirmDialog
- EmptyState, LoadingSpinner, LoadingSkeleton
- DecorativeBackground

## 第 5 步：空间管理
- Dashboard（空间卡片列表）
- 创建空间（模式选择 + 自动预设标签 + 邀请码）
- 通过邀请码加入
- 个人资料设置

## 第 6 步：时间线核心功能
- 时间线页面 + MomentCard
- 发布瞬间（照片上传 + 文字 + 标签）
- 编辑/删除
- 照片放大查看

## 第 7 步：辅助页面
- 成员列表
- 空间设置
- 邀请码分享

## 第 8 步：实时同步
- Supabase Realtime 订阅
- 新瞬间自动出现 + 动画

## 第 9 步：视觉打磨
- 响应式细节
- 动画过渡
- 空状态插图
- 骨架屏

## 第 10 步：部署上线
- 推送 GitHub
- Vercel 部署
- 配置环境变量和域名
