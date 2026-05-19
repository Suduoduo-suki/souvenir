"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Avatar } from "@/components/ui/Avatar";
import { useState, useEffect } from "react";

export default function ProfilePage() {
  const { user, profile, signOut, refreshProfile } = useAuth();
  const supabase = useSupabase();
  const { toast } = useToast();
  const [displayName, setDisplayName] = useState(profile?.display_name || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) setDisplayName(profile.display_name || "");
  }, [profile]);

  async function handleSave() {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ display_name: displayName })
      .eq("id", user.id);
    if (error) {
      toast("保存失败：" + error.message, "error");
    } else {
      await refreshProfile();
      toast("资料更新成功！", "success");
    }
    setSaving(false);
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-extrabold text-text-primary md:text-3xl">个人资料</h1>
      <p className="mt-1.5 text-text-secondary">管理你的账号信息</p>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-card space-y-5">
        {/* Avatar */}
        <div className="flex items-center gap-4">
          <Avatar src={profile?.avatar_url} name={profile?.display_name || profile?.username} size="lg" />
          <div>
            <p className="font-bold text-text-primary">{profile?.display_name || profile?.username}</p>
            <p className="text-sm text-text-muted">{user?.email}</p>
          </div>
        </div>

        <Input
          id="displayName"
          label="显示名称"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="大家怎么叫你？"
          maxLength={20}
        />

        <Button onClick={handleSave} disabled={saving} className="w-full">
          {saving ? "保存中..." : "保存"}
        </Button>
      </div>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-card">
        <h3 className="font-bold text-text-primary">退出登录</h3>
        <p className="mt-1 text-sm text-text-muted">
          退出后需要重新登录才能访问记忆空间
        </p>
        <Button variant="ghost" className="mt-4 text-red-500 hover:bg-red-50" onClick={() => signOut()}>
          退出登录
        </Button>
      </div>
    </div>
  );
}
