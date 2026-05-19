"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function JoinForm() {
  const router = useRouter();
  const supabase = useSupabase();
  const { user } = useAuth();
  const { toast } = useToast();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    const upperCode = code.toUpperCase().trim();

    const { data: space, error } = await supabase
      .from("spaces")
      .select("id, name, mode")
      .eq("invite_code", upperCode)
      .returns<{ id: string; name: string; mode: string }[]>()
      .single();

    if (error || !space) {
      toast("无效的邀请码", "error");
      setLoading(false);
      return;
    }

    const { data: existing } = await supabase
      .from("space_members")
      .select("id")
      .eq("space_id", space.id)
      .eq("user_id", user.id)
      .returns<{ id: string }[]>()
      .maybeSingle();

    if (existing) {
      toast("你已经在这个空间里了！", "info");
      router.push(`/spaces/${space.id}`);
      return;
    }

    const { error: joinError } = await supabase
      .from("space_members")
      .insert({ space_id: space.id, user_id: user.id });

    if (joinError) {
      toast("加入失败：" + joinError.message, "error");
    } else {
      toast(`成功加入「${space.name}」！`, "success");
      router.push(`/spaces/${space.id}`);
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="code"
        label="邀请码"
        required
        maxLength={6}
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        placeholder="输入6位邀请码，如 A3F9K2"
        className="text-center text-2xl font-bold tracking-[0.3em] font-mono"
      />
      <Button type="submit" disabled={loading || code.length < 6} className="w-full" size="lg">
        {loading ? "加入中..." : "加入空间"}
      </Button>
    </form>
  );
}
