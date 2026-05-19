import { cn } from "@/lib/utils/cn";
import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: typeof Sparkles;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon = Sparkles,
  title,
  description,
  children,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center py-16 text-center", className)}>
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-50">
        <Icon className="h-10 w-10 text-rose-400" />
      </div>
      <h3 className="mt-5 text-lg font-bold text-text-primary">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm text-text-muted">{description}</p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
