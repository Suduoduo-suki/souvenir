"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useAuth } from "@/components/providers/AuthProvider";
import { MomentCard } from "./MomentCard";
import { CreateMomentModal } from "./CreateMomentModal";
import { EditMomentModal } from "./EditMomentModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { Camera, Plus } from "lucide-react";
import type { Space, Tag, MomentWithRelations } from "@/lib/types/database";

interface TimelineProps {
  space: Space | null;
  tags: Tag[];
  moments: MomentWithRelations[];
  hasMore: boolean;
  onLoadMore: () => Promise<void>;
  onMomentCreated: (m: MomentWithRelations) => void;
  onMomentUpdated: (m: MomentWithRelations) => void;
  onMomentDeleted: (id: string) => void;
}

export function Timeline({
  space,
  tags,
  moments,
  hasMore,
  onLoadMore,
  onMomentCreated,
  onMomentUpdated,
  onMomentDeleted,
}: TimelineProps) {
  const { user } = useAuth();
  const supabase = useSupabase();
  const { toast } = useToast();
  const [showCreate, setShowCreate] = useState(false);
  const [editMoment, setEditMoment] = useState<MomentWithRelations | null>(null);
  const [deleteMoment, setDeleteMoment] = useState<MomentWithRelations | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Infinite scroll
  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore) {
          setLoadingMore(true);
          onLoadMore().finally(() => setLoadingMore(false));
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loadingMore, onLoadMore]);

  // Delete moment
  const handleDelete = useCallback(async () => {
    if (!deleteMoment) return;
    setDeleting(true);

    // Delete photos from storage first
    if (deleteMoment.moment_photos?.length) {
      const paths = deleteMoment.moment_photos.map((p) => p.storage_path);
      await supabase.storage.from("moment-photos").remove(paths);
    }

    const { error } = await supabase
      .from("moments")
      .delete()
      .eq("id", deleteMoment.id);

    if (error) {
      toast("删除失败：" + error.message, "error");
    } else {
      onMomentDeleted(deleteMoment.id);
      toast("已删除", "info");
    }
    setDeleteMoment(null);
    setDeleting(false);
  }, [deleteMoment, supabase, toast, onMomentDeleted]);

  return (
    <div>
      {/* Space info header */}
      {space && (
        <div className="mb-6 flex items-center gap-4">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl"
            style={{ backgroundColor: `${space.theme_color}18` }}
          >
            {space.mode === "couple" ? "💕" : space.mode === "bestie" ? "🌸" : space.mode === "family" ? "🏠" : "⚽"}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-text-primary">{space.name}</h1>
            {space.description && (
              <p className="text-text-muted">{space.description}</p>
            )}
          </div>
        </div>
      )}

      {/* Create button */}
      <div className="mb-6">
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="h-4 w-4 mr-1.5" />
          记录瞬间
        </Button>
      </div>

      {/* Moments list */}
      {moments.length === 0 ? (
        <div className="rounded-2xl bg-white shadow-card">
          <EmptyState
            icon={Camera}
            title="还没有瞬间"
            description="发布第一个美好瞬间吧！"
          >
            <Button onClick={() => setShowCreate(true)}>
              <Plus className="h-4 w-4 mr-1.5" />
              记录瞬间
            </Button>
          </EmptyState>
        </div>
      ) : (
        <div className="space-y-4">
          {moments.map((moment) => (
            <MomentCard
              key={moment.id}
              moment={moment}
              isOwner={moment.user_id === user?.id}
              onEdit={() => setEditMoment(moment)}
              onDelete={() => setDeleteMoment(moment)}
            />
          ))}

          {/* Load more trigger */}
          <div ref={loadMoreRef} className="flex justify-center py-4">
            {loadingMore && <LoadingSpinner size="md" />}
            {!hasMore && moments.length > 10 && (
              <p className="text-sm text-text-muted">— 已经到底啦 —</p>
            )}
          </div>
        </div>
      )}

      {/* Create modal */}
      {showCreate && (
        <CreateMomentModal
          spaceId={space?.id || ""}
          tags={tags}
          onClose={() => setShowCreate(false)}
          onCreated={(m) => {
            onMomentCreated(m);
            setShowCreate(false);
          }}
        />
      )}

      {/* Edit modal */}
      {editMoment && (
        <EditMomentModal
          moment={editMoment}
          tags={tags}
          onClose={() => setEditMoment(null)}
          onUpdated={(m) => {
            onMomentUpdated(m);
            setEditMoment(null);
          }}
        />
      )}

      {/* Delete confirm */}
      <ConfirmDialog
        open={!!deleteMoment}
        onClose={() => setDeleteMoment(null)}
        onConfirm={handleDelete}
        title="删除这个瞬间？"
        message="照片和文字都会被永久删除，无法恢复。"
        confirmLabel="确认删除"
        loading={deleting}
      />
    </div>
  );
}
