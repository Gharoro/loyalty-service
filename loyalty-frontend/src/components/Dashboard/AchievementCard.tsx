import { CheckCircle } from "lucide-react";
import type { AchievementCardProps } from "../../shared/interfaces/dashboard-components.interface";

export const AchievementCard = ({
  name,
  description,
  unlockedAt,
}: AchievementCardProps) => {
  return (
    <div className="card flex items-start gap-4 border border-primary-light bg-primary-light/10">
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-bold">{name}</h4>
          <CheckCircle size={18} className="text-success" />
        </div>
        <p className="text-sm text-muted mb-2">{description}</p>
        <div className="flex justify-between items-center mt-2">
          {unlockedAt && (
            <span className="text-xs text-muted flex items-center gap-1">
              <CheckCircle size={12} /> Unlocked:{" "}
              {new Date(unlockedAt).toLocaleString([], {
                year: "numeric",
                month: "numeric",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
