import { cn } from "@/lib/utils/cn";

interface TagChipProps {
  label: string;
  icon?: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function TagChip({ label, icon, selected, onClick, className }: TagChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border-2 px-3 py-1 text-sm font-semibold transition-all",
        selected
          ? "border-rose-400 bg-rose-50 text-rose-500"
          : "border-warm-200 bg-white text-text-secondary hover:border-rose-300 hover:text-rose-400",
        className
      )}
    >
      {icon && <span className="text-base">{icon}</span>}
      {label}
    </button>
  );
}
