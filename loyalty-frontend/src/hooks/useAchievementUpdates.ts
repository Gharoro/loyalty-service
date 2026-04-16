import { useEffect } from "react";
import echo from "../utils/echo";
import { useQueryClient } from "@tanstack/react-query";
import { LoyaltyEvent } from "../shared/enums/loyalty-event.enum";
import type { AchievementUnlockedEvent } from "../shared/interfaces/loyalty-events.interface";
import confetti from "canvas-confetti";

export const useAchievementUpdates = (userId: string | null) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!userId) return;

    const channel = echo.private(`users.${userId}`);

    channel.listen(
      LoyaltyEvent.ACHIEVEMENT_UNLOCKED,
      (e: AchievementUnlockedEvent) => {
        queryClient.setQueryData(["currentUser", userId], (oldData: any) => {
          if (!oldData) return oldData;

          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#64748b", "#ffd700", "#cd7f32"],
          });

          const newAchievement = {
            key: e.achievement.key,
            name: e.achievement.name,
            description: e.achievement.description,
            unlocked_at: e.achievement.unlocked_at,
          };

          const existingAchievements = oldData.data.achievements.data || [];

          if (
            existingAchievements.some(
              (a: { key: string }) => a.key === newAchievement.key,
            )
          ) {
            return oldData;
          }

          return {
            ...oldData,
            data: {
              ...oldData.data,
              user: {
                ...oldData.data.user,
                total_achievements: e.totalCount,
              },
              achievements: {
                ...oldData.data.achievements,
                data: [newAchievement, ...existingAchievements],
              },
            },
          };
        });
      },
    );

    return () => {
      channel.stopListening(LoyaltyEvent.ACHIEVEMENT_UNLOCKED);
    };
  }, [userId, queryClient]);
};
