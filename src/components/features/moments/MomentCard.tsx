import { MomentHeader } from "./MomentHeader";
import { MomentContent } from "./MomentContent";
import { PhotoGrid } from "./PhotoGrid";
import { TagBar } from "./TagBar";
import { MomentActions } from "./MomentActions";
import { Card } from "@/components/ui/Card";
import type { MomentWithRelations } from "@/lib/types/database";

interface MomentCardProps {
  moment: MomentWithRelations;
  isOwner: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export function MomentCard({ moment, isOwner, onEdit, onDelete }: MomentCardProps) {
  const profile = moment.profiles;

  return (
    <Card className="p-5 animate-[fade-in-up_0.4s_ease-out]">
      <div className="flex items-center justify-between">
        <MomentHeader
          username={profile?.display_name || profile?.username || "?"}
          avatarUrl={profile?.avatar_url}
          createdAt={moment.created_at}
        />
        {isOwner && <MomentActions onEdit={onEdit} onDelete={onDelete} />}
      </div>

      {moment.content && (
        <div className="mt-3">
          <MomentContent content={moment.content} />
        </div>
      )}

      {moment.moment_photos?.length > 0 && (
        <div className="mt-3">
          <PhotoGrid photos={moment.moment_photos} />
        </div>
      )}

      {moment.moment_tags?.length > 0 && (
        <div className="mt-3">
          <TagBar tags={moment.moment_tags} />
        </div>
      )}
    </Card>
  );
}
