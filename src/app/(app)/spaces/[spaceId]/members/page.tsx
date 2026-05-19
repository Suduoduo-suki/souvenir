"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { Avatar } from "@/components/ui/Avatar";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Users } from "lucide-react";

interface Member {
  user_id: string;
  joined_at: string;
  profiles: {
    id: string;
    username: string;
    display_name: string | null;
    avatar_url: string | null;
  } | null;
}

export default function MembersPage() {
  const params = useParams();
  const spaceId = params.spaceId as string;
  const supabase = useSupabase();
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("space_members")
        .select("user_id, joined_at, profiles(id, username, display_name, avatar_url)")
        .eq("space_id", spaceId)
        .order("joined_at", { ascending: true })
        .returns<Member[]>();

      if (data) setMembers(data);
      setLoading(false);
    }
    load();
  }, [supabase, spaceId]);

  if (loading) {
    return (
      <div className="flex justify-center pt-10">
        <LoadingSpinner size="md" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Users className="h-5 w-5 text-text-muted" />
        <p className="text-sm text-text-muted">
          共 {members.length} 位成员
        </p>
      </div>

      <div className="space-y-2">
        {members.map((member) => {
          const profile = member.profiles;
          return (
            <div
              key={member.user_id}
              className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-card"
            >
              <Avatar
                src={profile?.avatar_url}
                name={profile?.display_name || profile?.username}
                size="md"
              />
              <div>
                <p className="font-bold text-text-primary">
                  {profile?.display_name || profile?.username || "?"}
                </p>
                <p className="text-xs text-text-muted">
                  加入于 {new Date(member.joined_at).toLocaleDateString("zh-CN")}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
