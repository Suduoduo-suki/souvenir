-- ============================================
-- Souvenir 数据库初始化 SQL
-- 在 Supabase SQL Editor 中执行此文件
-- ============================================

-- 1. profiles 表（用户资料）
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. spaces 表（回忆空间）
CREATE TABLE public.spaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  invite_code TEXT UNIQUE NOT NULL,
  mode TEXT NOT NULL DEFAULT 'couple' CHECK (mode IN ('couple', 'bestie', 'family', 'brother')),
  theme_color TEXT NOT NULL DEFAULT '#F06292',
  cover_image_url TEXT,
  created_by UUID NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. space_members 表（空间成员）
CREATE TABLE public.space_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  space_id UUID NOT NULL REFERENCES public.spaces(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(space_id, user_id)
);

-- 4. tags 表（标签）
CREATE TABLE public.tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  space_id UUID NOT NULL REFERENCES public.spaces(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT '📌',
  color TEXT,
  is_preset BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(space_id, name)
);

-- 5. moments 表（记忆瞬间）
CREATE TABLE public.moments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  space_id UUID NOT NULL REFERENCES public.spaces(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id),
  content TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_moments_space_created ON public.moments(space_id, created_at DESC);

-- 6. moment_photos 表（瞬间配图）
CREATE TABLE public.moment_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  moment_id UUID NOT NULL REFERENCES public.moments(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  photo_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  width INTEGER,
  height INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. moment_tags 表（瞬间-标签关联）
CREATE TABLE public.moment_tags (
  moment_id UUID NOT NULL REFERENCES public.moments(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES public.tags(id) ON DELETE CASCADE,
  PRIMARY KEY (moment_id, tag_id)
);

-- ============================================
-- 触发器：新用户注册自动创建 profile
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, username, display_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'username', NEW.email),
    COALESCE(NEW.raw_user_meta_data ->> 'display_name', NEW.email)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- RLS 策略
-- ============================================

-- profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view profiles"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- spaces
ALTER TABLE public.spaces ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view their spaces"
  ON public.spaces FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.space_members
      WHERE space_members.space_id = id
      AND space_members.user_id = auth.uid()
    )
    OR created_by = auth.uid()
  );

CREATE POLICY "Anyone can create spaces"
  ON public.spaces FOR INSERT
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Creator can update space"
  ON public.spaces FOR UPDATE
  USING (created_by = auth.uid())
  WITH CHECK (created_by = auth.uid());

-- Anyone can read space by invite_code (for joining)
CREATE POLICY "Anyone can read space by invite code"
  ON public.spaces FOR SELECT
  USING (true);

-- space_members
ALTER TABLE public.space_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view member list"
  ON public.space_members FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.space_members sm
      WHERE sm.space_id = space_members.space_id
      AND sm.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can join a space"
  ON public.space_members FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- tags
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view tags"
  ON public.tags FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.space_members
      WHERE space_members.space_id = tags.space_id
      AND space_members.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can create tags in their spaces"
  ON public.tags FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.space_members
      WHERE space_members.space_id = tags.space_id
      AND space_members.user_id = auth.uid()
    )
  );

-- moments
ALTER TABLE public.moments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view moments"
  ON public.moments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.space_members
      WHERE space_members.space_id = moments.space_id
      AND space_members.user_id = auth.uid()
    )
  );

CREATE POLICY "Members can create moments"
  ON public.moments FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.space_members
      WHERE space_members.space_id = moments.space_id
      AND space_members.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own moments"
  ON public.moments FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own moments"
  ON public.moments FOR DELETE
  USING (user_id = auth.uid());

-- moment_photos
ALTER TABLE public.moment_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view photos"
  ON public.moment_photos FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.moments
      JOIN public.space_members ON space_members.space_id = moments.space_id
      WHERE moments.id = moment_photos.moment_id
      AND space_members.user_id = auth.uid()
    )
  );

CREATE POLICY "Members can create photos"
  ON public.moment_photos FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.moments
      JOIN public.space_members ON space_members.space_id = moments.space_id
      WHERE moments.id = moment_photos.moment_id
      AND space_members.user_id = auth.uid()
      AND moments.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own photos"
  ON public.moment_photos FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.moments
      WHERE moments.id = moment_photos.moment_id
      AND moments.user_id = auth.uid()
    )
  );

-- moment_tags
ALTER TABLE public.moment_tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view moment_tags"
  ON public.moment_tags FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.moments
      JOIN public.space_members ON space_members.space_id = moments.space_id
      WHERE moments.id = moment_tags.moment_id
      AND space_members.user_id = auth.uid()
    )
  );

CREATE POLICY "Members can create moment_tags"
  ON public.moment_tags FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.moments
      JOIN public.space_members ON space_members.space_id = moments.space_id
      WHERE moments.id = moment_tags.moment_id
      AND space_members.user_id = auth.uid()
      AND moments.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own moment_tags"
  ON public.moment_tags FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.moments
      WHERE moments.id = moment_tags.moment_id
      AND moments.user_id = auth.uid()
    )
  );
