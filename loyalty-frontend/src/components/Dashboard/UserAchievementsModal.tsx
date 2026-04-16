import { X, Award, Info } from "lucide-react";
import { AchievementCard } from "./AchievementCard";
import type { UserAchievementsModalProps } from "../../shared/interfaces/dashboard-components.interface";

export const UserAchievementsModal = ({
  user,
  onClose,
}: UserAchievementsModalProps) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm fade-in">
      <div className="card w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col scale-in p-0">
        <div className="p-6 border-b border-color flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Award size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold">{user.name}'s Achievements</h2>
              <p className="text-sm text-muted">{user.email}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {user.achievements.length > 0 ? (
            user.achievements.map((achievement) => (
              <AchievementCard
                key={achievement.key}
                name={achievement.name}
                description={achievement.description}
                unlockedAt={achievement.unlocked_at}
              />
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                <Award size={32} />
              </div>
              <p className="text-muted">No achievements unlocked yet.</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-color bg-gray-50 flex justify-between items-center">
          <div className="flex items-center gap-2 text-sm text-muted">
            <Info size={16} />
            <span>Total: {user.total_achievements} achievements</span>
          </div>
          <button onClick={onClose} className="btn btn-primary px-8">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
