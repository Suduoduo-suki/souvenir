// 数据库表类型 — 与 supabase/migrations/00001_initial_schema.sql 对应

export type SpaceMode = "couple" | "bestie" | "family" | "brother";

// 用户资料
export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

// 回忆空间
export interface Space {
  id: string;
  name: string;
  description: string | null;
  invite_code: string;
  mode: SpaceMode;
  theme_color: string;
  cover_image_url: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// 空间成员
export interface SpaceMember {
  id: string;
  space_id: string;
  user_id: string;
  joined_at: string;
}

// 标签
export interface Tag {
  id: string;
  space_id: string;
  name: string;
  icon: string;
  color: string | null;
  is_preset: boolean;
  created_at: string;
}

// 记忆瞬间
export interface Moment {
  id: string;
  space_id: string;
  user_id: string;
  content: string | null;
  created_at: string;
  updated_at: string;
}

// 瞬间配图
export interface MomentPhoto {
  id: string;
  moment_id: string;
  storage_path: string;
  photo_url: string;
  sort_order: number;
  width: number | null;
  height: number | null;
  created_at: string;
}

// 瞬间带关联数据（列表查询用）
export interface MomentWithRelations extends Moment {
  profiles: Pick<Profile, "id" | "username" | "display_name" | "avatar_url">;
  moment_photos: MomentPhoto[];
  moment_tags: { tag_id: string; tags: Tag }[];
}

// 空间带成员信息
export interface SpaceWithMeta extends Space {
  member_count: number;
  latest_moment_at: string | null;
}

// 数据库完整 schema
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at">;
        Update: Partial<Omit<Profile, "id">>;
      };
      spaces: {
        Row: Space;
        Insert: Omit<Space, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Space, "id">>;
      };
      space_members: {
        Row: SpaceMember;
        Insert: Omit<SpaceMember, "id" | "joined_at">;
        Update: Partial<Omit<SpaceMember, "id">>;
      };
      tags: {
        Row: Tag;
        Insert: Omit<Tag, "id" | "created_at">;
        Update: Partial<Omit<Tag, "id">>;
      };
      moments: {
        Row: Moment;
        Insert: Omit<Moment, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Moment, "id">>;
      };
      moment_photos: {
        Row: MomentPhoto;
        Insert: Omit<MomentPhoto, "id" | "created_at">;
        Update: Partial<Omit<MomentPhoto, "id">>;
      };
      moment_tags: {
        Row: { moment_id: string; tag_id: string };
        Insert: { moment_id: string; tag_id: string };
        Update: never;
      };
    };
  };
}
