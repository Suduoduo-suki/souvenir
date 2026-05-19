"use client";

import { useState } from "react";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { useToast } from "@/components/ui/Toast";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { TagSelector } from "@/components/features/tags/TagSelector";
import type { Tag, MomentWithRelations } from "@/lib/types/database";

interface EditMomentModalProps {
  moment: MomentWithRelations;
  tags: Tag[];
  onClose: () => void;
  onUpdated: (moment: MomentWithRelations) => void;
}

export function EditMomentModal({ moment, tags, onClose, onUpdated }: EditMomentModalProps) {
  const supabase = useSupabase();
  const { toast } = useToast();
  const [content, setContent] = useState(moment.content || "");
  const [selectedTags, setSelectedTags] = useState<string[]>(
    moment.moment_tags?.map((t) => t.tag_id) || []
  );
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    // Update content
    const { error } = await supabase
      .from("moments")
      .update({ content: content.trim() || null, updated_at: new Date().toISOString() })
      .eq("id", moment.id);

    if (error) {
      toast("更新失败：" + error.message, "error");
      setSaving(false);
      return;
    }

    // Update tags: delete all, then re-insert
    await supabase.from("moment_tags").delete().eq("moment_id", moment.id);
    if (selectedTags.length > 0) {
      await supabase.from("moment_tags").insert(
        selectedTags.map((tagId) => ({ moment_id: moment.id, tag_id: tagId }))
      );
    }

    // Fetch updated moment
    const { data: updated } = await supabase
      .from("moments")
      .select("*, profiles(id, username, display_name, avatar_url), moment_photos(*), moment_tags(tag_id, tags(*))")
      .eq("id", moment.id)
      .returns<MomentWithRelations[]>()
      .single();

    if (updated) {
      onUpdated(updated);
      toast("更新成功！", "success");
    }
    onClose();
  }

  return (
    <Modal open onClose={onClose} title="编辑瞬间">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          placeholder="修改你想说的..."
        />

        <TagSelector
          tags={tags}
          selected={selectedTags}
          onChange={setSelectedTags}
        />

        <Button type="submit" disabled={saving} className="w-full">
          {saving ? "保存中..." : "保存修改"}
        </Button>
      </form>
    </Modal>
  );
}
