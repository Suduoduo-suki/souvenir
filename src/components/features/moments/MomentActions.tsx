import { Pencil, Trash2 } from "lucide-react";

interface MomentActionsProps {
  onEdit: () => void;
  onDelete: () => void;
}

export function MomentActions({ onEdit, onDelete }: MomentActionsProps) {
  return (
    <div className="flex gap-0.5">
      <button
        onClick={onEdit}
        className="rounded-lg p-2 text-text-muted hover:bg-warm-100 hover:text-text-primary transition-colors"
        title="编辑"
      >
        <Pencil className="h-4 w-4" />
      </button>
      <button
        onClick={onDelete}
        className="rounded-lg p-2 text-text-muted hover:bg-red-50 hover:text-red-500 transition-colors"
        title="删除"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
