"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/Toast";
import { Timeline } from "@/components/features/moments/Timeline";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Space, Tag, MomentWithRelations } from "@/lib/types/database";
import { Camera } from "lucide-react";

export default function TimelinePage() {
  const params = useParams();
  const spaceId = params.spaceId as string;
  const supabase = useSupabase();
  const { user } = useAuth();
  const { toast } = useToast();

  const [space, setSpace] = useState<Space | null>(null);
  const [tags, setTags] = useState<Tag[]>([]);
  const [moments, setMoments] = useState<MomentWithRelations[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  const PAGE_SIZE = 20;

  // Load space info and tags
  useEffect(() => {
    async function load() {
      const { data: spaceData } = await supabase
        .from("spaces")
        .select("*")
        .eq("id", spaceId)
        .returns<Space[]>()
        .single();
      if (spaceData) setSpace(spaceData);

      const { data: tagData } = await supabase
        .from("tags")
        .select("*")
        .eq("space_id", spaceId)
        .order("is_preset", { ascending: false })
        .returns<Tag[]>();
      if (tagData) setTags(tagData);
    }
    load();
  }, [supabase, spaceId]);

  // Load initial moments
  const loadMoments = useCallback(async () => {
    const { data } = await supabase
      .from("moments")
      .select("*, profiles(id, username, display_name, avatar_url), moment_photos(*), moment_tags(tag_id, tags(*))")
      .eq("space_id", spaceId)
      .order("created_at", { ascending: false })
      .limit(PAGE_SIZE)
      .returns<MomentWithRelations[]>();

    if (data) {
      setMoments(data);
      setHasMore(data.length === PAGE_SIZE);
    }
    setLoading(false);
  }, [supabase, spaceId]);

  // Load more (pagination)
  const loadMore = useCallback(async () => {
    const { data } = await supabase
      .from("moments")
      .select("*, profiles(id, username, display_name, avatar_url), moment_photos(*), moment_tags(tag_id, tags(*))")
      .eq("space_id", spaceId)
      .order("created_at", { ascending: false })
      .range(moments.length, moments.length + PAGE_SIZE - 1)
      .returns<MomentWithRelations[]>();

    if (data?.length) {
      setMoments((prev) => [...prev, ...data]);
      setHasMore(data.length === PAGE_SIZE);
    } else {
      setHasMore(false);
    }
  }, [supabase, spaceId, moments.length]);

  useEffect(() => {
    loadMoments();
  }, [loadMoments]);

  // Realtime subscription — see Step 8

  // Handle moment deleted from UI
  const handleMomentDeleted = useCallback((momentId: string) => {
    setMoments((prev) => prev.filter((m) => m.id !== momentId));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center pt-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <Timeline
      space={space}
      tags={tags}
      moments={moments}
      hasMore={hasMore}
      onLoadMore={loadMore}
      onMomentCreated={(m) => setMoments((prev) => [m, ...prev])}
      onMomentUpdated={(m) =>
        setMoments((prev) => prev.map((x) => (x.id === m.id ? m : x)))
      }
      onMomentDeleted={handleMomentDeleted}
    />
  );
}
