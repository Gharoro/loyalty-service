import { useEffect } from "react";
import echo from "../utils/echo";
import { useQueryClient } from "@tanstack/react-query";
import confetti from "canvas-confetti";
import { LoyaltyEvent } from "../shared/enums/loyalty-event.enum";
import type { BadgeUnlockedEvent } from "../shared/interfaces/loyalty-events.interface";

export const useBadgeUpdates = (userId: string | null) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!userId) return;

    const channel = echo.private(`users.${userId}`);

    channel.listen(LoyaltyEvent.BADGE_UNLOCKED, (e: BadgeUnlockedEvent) => {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#64748b", "#ffd700", "#cd7f32"],
      });

      queryClient.setQueryData(["currentUser", userId], (oldData: any) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          data: {
            ...oldData.data,
            user: {
              ...oldData.data.user,
              badge: e.badge,
            },
          },
        };
      });
    });

    return () => {
      channel.stopListening(LoyaltyEvent.BADGE_UNLOCKED);
    };
  }, [userId, queryClient]);
};
