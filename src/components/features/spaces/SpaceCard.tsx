import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";
import type { SpaceWithMeta } from "@/lib/types/database";

const modeEmoji: Record<string, string> = {
  couple: "💕",
  bestie: "🌸",
  family: "🏠",
  brother: "⚽",
};

export function SpaceCard({ space }: { space: SpaceWithMeta }) {
  return (
    <Link href={`/spaces/${space.id}`}>
      <Card hover className="p-5 transition-all hover:-translate-y-0.5">
        <div className="flex items-start gap-4">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl"
            style={{ backgroundColor: `${space.theme_color}18` }}
          >
            {modeEmoji[space.mode] || "✨"}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-extrabold text-text-primary">
              {space.name}
            </h3>
            {space.description && (
              <p className="mt-0.5 truncate text-sm text-text-muted">
                {space.description}
              </p>
            )}
            <div className="mt-3 flex items-center gap-4 text-xs text-text-muted">
              <span>{space.member_count || 1} 位成员</span>
              {space.latest_moment_at && (
                <span>最近更新: {new Date(space.latest_moment_at).toLocaleDateString("zh-CN")}</span>
              )}
            </div>
          </div>
          <div className="shrink-0 text-text-muted">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Card>
    </Link>
  );
}
