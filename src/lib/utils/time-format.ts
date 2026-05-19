import { formatDistanceToNow, format } from "date-fns";
import { zhCN } from "date-fns/locale";

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return formatDistanceToNow(date, { addSuffix: true, locale: zhCN });
  }
  if (diffDays === 1) {
    return "昨天 " + format(date, "HH:mm");
  }
  if (diffDays < 7) {
    return diffDays + "天前";
  }
  return format(date, "yyyy年M月d日 HH:mm");
}
