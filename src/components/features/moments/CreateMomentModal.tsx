"use client";

import { useState, useRef } from "react";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/Toast";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { PhotoUploader } from "@/components/features/photos/PhotoUploader";
import { TagSelector } from "@/components/features/tags/TagSelector";
import type { Tag, MomentWithRelations } from "@/lib/types/database";

interface CreateMomentModalProps {
  spaceId: string;
  tags: Tag[];
  onClose: () => void;
  onCreated: (moment: MomentWithRelations) => void;
}

export function CreateMomentModal({ spaceId, tags, onClose, onCreated }: CreateMomentModalProps) {
  const supabase = useSupabase();
  const { user } = useAuth();
  const { toast } = useToast();
  const [content, setContent] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user || (!content.trim() && photos.length === 0)) return;

    setUploading(true);

    // 1. Upload photos to storage
    const photoRecords: { storage_path: string; photo_url: string; width: number; height: number }[] = [];
    for (const file of photos) {
      const compressed = await compressImage(file);
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${spaceId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("moment-photos")
        .upload(path, compressed);
      if (uploadError) {
        toast("照片上传失败：" + uploadError.message, "error");
        setUploading(false);
        return;
      }
      const { data: urlData } = supabase.storage.from("moment-photos").getPublicUrl(path);
      photoRecords.push({
        storage_path: path,
        photo_url: urlData.publicUrl,
        width: 0,
        height: 0,
      });
    }

    // 2. Create moment
    const { data: moment, error } = await supabase
      .from("moments")
      .insert({
        space_id: spaceId,
        user_id: user.id,
        content: content.trim() || null,
      })
      .select("id")
      .single<{ id: string }>();

    if (error || !moment) {
      toast("发布失败：" + (error?.message || "未知错误"), "error");
      setUploading(false);
      return;
    }

    // 3. Insert photo records and tag relations (parallel)
    const ops: Promise<unknown>[] = [];

    if (photoRecords.length > 0) {
      ops.push(Promise.resolve(
        supabase.from("moment_photos").insert(
          photoRecords.map((p, i) => ({ moment_id: moment.id, ...p, sort_order: i }))
        ).then(({ error }) => { if (error) throw error; })
      ));
    }

    if (selectedTags.length > 0) {
      ops.push(Promise.resolve(
        supabase.from("moment_tags").insert(
          selectedTags.map((tagId) => ({ moment_id: moment.id, tag_id: tagId }))
        ).then(({ error }) => { if (error) throw error; })
      ));
    }

    if (ops.length > 0) await Promise.all(ops);

    // 5. Fetch the complete moment with relations
    const { data: fullMoment } = await supabase
      .from("moments")
      .select("*, profiles(id, username, display_name, avatar_url), moment_photos(*), moment_tags(tag_id, tags(*))")
      .eq("id", moment.id)
      .returns<MomentWithRelations[]>()
      .single();

    if (fullMoment) {
      onCreated(fullMoment);
      toast("发布成功！", "success");
    }
    onClose();
  }

  return (
    <Modal open onClose={onClose} title="记录一个瞬间">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          placeholder="写下此刻的心情..."
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <PhotoUploader photos={photos} onChange={setPhotos} />

        <TagSelector
          tags={tags}
          selected={selectedTags}
          onChange={setSelectedTags}
        />

        <Button
          type="submit"
          disabled={uploading || (!content.trim() && photos.length === 0)}
          className="w-full"
        >
          {uploading ? "发布中..." : "发布"}
        </Button>
      </form>
    </Modal>
  );
}

// Simple client-side image compression
async function compressImage(file: File): Promise<Blob> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let { width, height } = img;
      const maxW = 1920;
      if (width > maxW) {
        height = (height * maxW) / width;
        width = maxW;
      }
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d")!.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => resolve(blob || file),
        "image/jpeg",
        0.8
      );
    };
    img.src = URL.createObjectURL(file);
  });
}
