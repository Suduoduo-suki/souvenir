import { Avatar } from "@/components/ui/Avatar";
import { formatRelativeTime } from "@/lib/utils/time-format";

interface MomentHeaderProps {
  username: string;
  avatarUrl?: string | null;
  createdAt: string;
}

export function MomentHeader({ username, avatarUrl, createdAt }: MomentHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Avatar src={avatarUrl} name={username} size="md" />
      <div>
        <p className="text-sm font-bold text-text-primary">{username}</p>
        <p className="text-xs text-text-muted">{formatRelativeTime(createdAt)}</p>
      </div>
    </div>
  );
}
