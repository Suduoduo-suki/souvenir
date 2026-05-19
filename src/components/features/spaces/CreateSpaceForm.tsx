"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/Toast";
import { ModeSelector } from "./ModeSelector";
import { generateInviteCode } from "@/lib/utils/invite-code";
import { MODE_THEME_COLORS, MODE_PRESET_TAGS, type SpaceMode } from "@/lib/utils/constants";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

export function CreateSpaceForm() {
  const router = useRouter();
  const supabase = useSupabase();
  const { user } = useAuth();
  const { toast } = useToast();
  const [mode, setMode] = useState<SpaceMode>("couple");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    const inviteCode = generateInviteCode();
    const themeColor = MODE_THEME_COLORS[mode];

    // 1. 创建空间
    const { data: space, error } = await supabase
      .from("spaces")
      .insert({
        name,
        description: description || null,
        invite_code: inviteCode,
        mode,
        theme_color: themeColor,
        created_by: user.id,
      })
      .select()
      .single();

    if (error || !space) {
      toast("创建失败：" + (error?.message || "未知错误"), "error");
      setLoading(false);
      return;
    }

    // 2. 创建者自动加入 + 插入预设标签（并行）
    const presetTags = MODE_PRESET_TAGS[mode];
    await Promise.all([
      Promise.resolve(
        supabase.from("space_members").insert({
          space_id: space.id,
          user_id: user.id,
        })
      ),
      Promise.resolve(
        supabase.from("tags").insert(
          presetTags.map((t) => ({
            space_id: space.id,
            name: t.name,
            icon: t.icon,
            is_preset: true,
          }))
        )
      ),
    ]);

    toast("空间创建成功！", "success");
    router.push(`/spaces/${space.id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="mb-2 block text-sm font-semibold text-text-primary">
          选择模式
        </label>
        <ModeSelector selected={mode} onSelect={setMode} />
      </div>

      <Input
        id="name"
        label="空间名称"
        required
        maxLength={30}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="比如「我们的小日子」"
      />

      <Textarea
        id="description"
        label="空间简介（可选）"
        rows={3}
        maxLength={100}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="一句话描述这个空间..."
      />

      <Button type="submit" disabled={loading} className="w-full" size="lg">
        {loading ? "创建中..." : "创建空间"}
      </Button>
    </form>
  );
}
