import { TagChip } from "@/components/ui/TagChip";

interface TagBarProps {
  tags: { tag_id: string; tags: { id: string; name: string; icon: string } }[];
}

export function TagBar({ tags }: TagBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map(({ tag_id, tags: t }) => (
        <TagChip key={tag_id} label={t.name} icon={t.icon} />
      ))}
    </div>
  );
}
