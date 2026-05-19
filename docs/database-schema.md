# 数据库设计

## 概述

使用 Supabase PostgreSQL。所有表启用 RLS（行级安全策略）。

---

## 表结构

### 1. profiles — 用户资料

| 列名 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uuid PK | ✓ | 关联 auth.users.id |
| username | text UNIQUE | ✓ | 用户昵称 |
| display_name | text | | 显示名称 |
| avatar_url | text | | 头像图片 URL |
| created_at | timestamptz | ✓ | DEFAULT now() |
| updated_at | timestamptz | ✓ | DEFAULT now() |

### 2. spaces — 回忆空间

| 列名 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uuid PK | ✓ | DEFAULT gen_random_uuid() |
| name | text | ✓ | 空间名称 |
| description | text | | 空间简介 |
| invite_code | text UNIQUE | ✓ | 6位邀请码 |
| mode | text | ✓ | couple / bestie / family / brother |
| theme_color | text | ✓ | 默认色按模式预设 |
| cover_image_url | text | | 封面图 |
| created_by | uuid FK | ✓ | REFERENCES auth.users(id) |
| created_at | timestamptz | ✓ | DEFAULT now() |
| updated_at | timestamptz | ✓ | DEFAULT now() |

### 3. space_members — 空间成员

| 列名 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uuid PK | ✓ | DEFAULT gen_random_uuid() |
| space_id | uuid FK | ✓ | REFERENCES spaces(id) ON DELETE CASCADE |
| user_id | uuid FK | ✓ | REFERENCES auth.users(id) ON DELETE CASCADE |
| joined_at | timestamptz | ✓ | DEFAULT now() |

唯一约束: UNIQUE(space_id, user_id)

### 4. tags — 标签

| 列名 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uuid PK | ✓ | DEFAULT gen_random_uuid() |
| space_id | uuid FK | ✓ | REFERENCES spaces(id) ON DELETE CASCADE |
| name | text | ✓ | 标签名称 |
| icon | text | ✓ | emoji图标 DEFAULT '📌' |
| color | text | | 标签颜色 |
| is_preset | boolean | ✓ | DEFAULT false |
| created_at | timestamptz | ✓ | DEFAULT now() |

唯一约束: UNIQUE(space_id, name)

### 5. moments — 记忆瞬间

| 列名 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uuid PK | ✓ | DEFAULT gen_random_uuid() |
| space_id | uuid FK | ✓ | REFERENCES spaces(id) ON DELETE CASCADE |
| user_id | uuid FK | ✓ | REFERENCES auth.users(id) |
| content | text | | 文字内容（可为空，纯图片时） |
| created_at | timestamptz | ✓ | DEFAULT now() |
| updated_at | timestamptz | ✓ | DEFAULT now() |

索引: moments(space_id, created_at DESC)

### 6. moment_photos — 瞬间配图

| 列名 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uuid PK | ✓ | DEFAULT gen_random_uuid() |
| moment_id | uuid FK | ✓ | REFERENCES moments(id) ON DELETE CASCADE |
| storage_path | text | ✓ | Supabase Storage 路径 |
| photo_url | text | ✓ | 公开访问URL |
| sort_order | integer | ✓ | DEFAULT 0 |
| width | integer | | 图片宽度 |
| height | integer | | 图片高度 |
| created_at | timestamptz | ✓ | DEFAULT now() |

### 7. moment_tags — 瞬间-标签关联

| 列名 | 类型 | 必填 | 说明 |
|------|------|------|------|
| moment_id | uuid FK | ✓ | REFERENCES moments(id) ON DELETE CASCADE |
| tag_id | uuid FK | ✓ | REFERENCES tags(id) ON DELETE CASCADE |

主键: PRIMARY KEY (moment_id, tag_id)

---

## RLS 策略要点

- **profiles**: 登录用户可读所有，只能修改自己的
- **spaces**: 成员可读自己的空间
- **space_members**: 成员可读所属空间的成员
- **tags**: 成员可读所属空间的标签
- **moments**: 成员可读所属空间的瞬间，只能修改/删除自己的
- **moment_photos**: 随 moments 权限
- **moment_tags**: 随 moments 权限

---

## Storage Buckets

| 桶名称 | 用途 | 大小限制 |
|--------|------|----------|
| avatars | 用户头像 | 2MB |
| moment-photos | 瞬间照片 | 5MB/张 |
| space-covers | 空间封面 | 2MB |

---

## 触发器

- `handle_new_user()`: 新注册时自动创建 profiles 记录
