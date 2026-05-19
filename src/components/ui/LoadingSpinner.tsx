import { cn } from "@/lib/utils/cn";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const sizes = { sm: "h-4 w-4", md: "h-8 w-8", lg: "h-12 w-12" };

export function LoadingSpinner({ size = "md", className, label }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={cn(
          "animate-spin rounded-full border-3 border-rose-200 border-t-rose-400",
          sizes[size],
          className
        )}
      />
      {label && <p className="text-sm text-text-muted">{label}</p>}
    </div>
  );
}
