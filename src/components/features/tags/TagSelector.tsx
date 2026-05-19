"use client";

import { TagChip } from "@/components/ui/TagChip";
import type { Tag } from "@/lib/types/database";

interface TagSelectorProps {
  tags: Tag[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

export function TagSelector({ tags, selected, onChange }: TagSelectorProps) {
  function toggle(tagId: string) {
    if (selected.includes(tagId)) {
      onChange(selected.filter((id) => id !== tagId));
    } else {
      onChange([...selected, tagId]);
    }
  }

  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-text-primary">标签</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <TagChip
            key={tag.id}
            label={tag.name}
            icon={tag.icon}
            selected={selected.includes(tag.id)}
            onClick={() => toggle(tag.id)}
          />
        ))}
      </div>
    </div>
  );
}
