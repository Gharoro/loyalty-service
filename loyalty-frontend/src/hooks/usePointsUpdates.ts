import { useEffect } from "react";
import echo from "../utils/echo";
import { useQueryClient } from "@tanstack/react-query";
import { LoyaltyEvent } from "../shared/enums/loyalty-event.enum";
import type { PointsUpdatedEvent } from "../shared/interfaces/loyalty-events.interface";

export const usePointsUpdates = (userId: string | null) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!userId) return;

    const channel = echo.private(`users.${userId}`);

    channel.listen(LoyaltyEvent.POINTS_UPDATED, (e: PointsUpdatedEvent) => {
      queryClient.setQueryData(["currentUser", userId], (oldData: any) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          data: {
            ...oldData.data,
            user: {
              ...oldData.data.user,
              points: e.points,
            },
          },
        };
      });
    });

    return () => {
      channel.stopListening(LoyaltyEvent.POINTS_UPDATED);
    };
  }, [userId, queryClient]);
};
