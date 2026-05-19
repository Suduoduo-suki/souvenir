"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { SpaceCard } from "@/components/features/spaces/SpaceCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Button } from "@/components/ui/Button";
import { Plus, Sparkles, UserPlus } from "lucide-react";
import type { Space, SpaceWithMeta } from "@/lib/types/database";

export default function DashboardPage() {
  const supabase = useSupabase();
  const { user } = useAuth();
  const [spaces, setSpaces] = useState<SpaceWithMeta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    async function load() {
      // Get the list of space IDs the user belongs to
      const { data: memberships } = await supabase
        .from("space_members")
        .select("space_id")
        .eq("user_id", user!.id)
        .returns<{ space_id: string }[]>();

      if (!memberships?.length) {
        setLoading(false);
        return;
      }

      const spaceIds = memberships.map((m) => m.space_id);

      // Fetch spaces
      const { data: spaceData } = await supabase
        .from("spaces")
        .select("*")
        .in("id", spaceIds)
        .order("created_at", { ascending: false })
        .returns<Space[]>();

      if (spaceData) {
        const enriched: SpaceWithMeta[] = [];

        for (const space of spaceData) {
          const { count: memberCount } = await supabase
            .from("space_members")
            .select("*", { count: "exact", head: true })
            .eq("space_id", space.id)
            .returns<{ id: string }[]>();

          const { data: latestMoment } = await supabase
            .from("moments")
            .select("created_at")
            .eq("space_id", space.id)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle<{ created_at: string }>();

          enriched.push({
            ...space,
            member_count: memberCount ?? 1,
            latest_moment_at: latestMoment?.created_at ?? null,
          });
        }

        setSpaces(enriched);
      }

      setLoading(false);
    }

    load();
  }, [supabase, user]);

  if (loading) {
    return (
      <div className="flex justify-center pt-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div>
        <h1 className="text-2xl font-extrabold text-text-primary md:text-3xl">
          我的记忆空间
        </h1>
        <p className="mt-1.5 text-text-secondary">
          和你珍惜的人一起记录美好
        </p>
      </div>

      {spaces.length === 0 ? (
        <div className="mt-12 rounded-2xl bg-white shadow-card">
          <EmptyState
            icon={Sparkles}
            title="还没有记忆空间"
            description="创建一个空间，或者用邀请码加入朋友的空间"
          >
            <div className="flex gap-3">
              <Link href="/create">
                <Button>
                  <Plus className="h-4 w-4 mr-1.5" />
                  创建空间
                </Button>
              </Link>
              <Link href="/join">
                <Button variant="secondary">
                  <UserPlus className="h-4 w-4 mr-1.5" />
                  加入空间
                </Button>
              </Link>
            </div>
          </EmptyState>
        </div>
      ) : (
        <>
          <div className="mt-8 space-y-4">
            {spaces.map((space) => (
              <SpaceCard key={space.id} space={space} />
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <Link href="/create">
              <Button variant="secondary" size="sm">
                <Plus className="h-4 w-4 mr-1.5" />
                创建空间
              </Button>
            </Link>
            <Link href="/join">
              <Button variant="ghost" size="sm">
                <UserPlus className="h-4 w-4 mr-1.5" />
                加入空间
              </Button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
