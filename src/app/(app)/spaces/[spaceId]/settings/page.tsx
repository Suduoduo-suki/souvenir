"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/Toast";
import { InviteCodeDisplay } from "@/components/features/spaces/InviteCodeDisplay";
import { ModeSelector } from "@/components/features/spaces/ModeSelector";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { MODE_THEME_COLORS, MODE_PRESET_TAGS, type SpaceMode } from "@/lib/utils/constants";
import type { Space } from "@/lib/types/database";

export default function SettingsPage() {
  const params = useParams();
  const router = useRouter();
  const spaceId = params.spaceId as string;
  const supabase = useSupabase();
  const { user } = useAuth();
  const { toast } = useToast();

  const [space, setSpace] = useState<Space | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [mode, setMode] = useState<SpaceMode>("couple");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("spaces")
        .select("*")
        .eq("id", spaceId)
        .returns<Space[]>()
        .single();
      if (data) {
        setSpace(data);
        setName(data.name);
        setDescription(data.description || "");
        setMode(data.mode as SpaceMode);
      }
      setLoading(false);
    }
    load();
  }, [supabase, spaceId]);

  async function handleSave() {
    if (!space) return;
    setSaving(true);

    const themeColor = MODE_THEME_COLORS[mode];
    const { error } = await supabase
      .from("spaces")
      .update({ name, description: description || null, mode, theme_color: themeColor, updated_at: new Date().toISOString() })
      .eq("id", spaceId);

    if (error) {
      toast("保存失败：" + error.message, "error");
    } else {
      toast("设置已更新！", "success");
    }
    setSaving(false);
  }

  if (loading) {
    return (
      <div className="flex justify-center pt-10">
        <LoadingSpinner size="md" />
      </div>
    );
  }

  return (
    <div className="max-w-lg space-y-8">
      {/* Invite */}
      <div className="rounded-2xl bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-text-primary mb-4">邀请成员</h2>
        {space && <InviteCodeDisplay inviteCode={space.invite_code} />}
      </div>

      {/* Edit info */}
      <div className="rounded-2xl bg-white p-6 shadow-card space-y-4">
        <h2 className="text-lg font-bold text-text-primary">空间设置</h2>

        <Input
          id="name"
          label="空间名称"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={30}
        />

        <Textarea
          id="desc"
          label="空间简介"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          maxLength={100}
        />

        <div>
          <p className="mb-2 text-sm font-semibold text-text-primary">模式</p>
          <ModeSelector selected={mode} onSelect={setMode} />
        </div>

        <Button onClick={handleSave} disabled={saving} className="w-full">
          {saving ? "保存中..." : "保存设置"}
        </Button>
      </div>
    </div>
  );
}
