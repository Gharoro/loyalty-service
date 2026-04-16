import { useEffect } from "react";
import echo from "../utils/echo";
import { useQueryClient } from "@tanstack/react-query";
import { LoyaltyEvent } from "../shared/enums/loyalty-event.enum";
import type { CashbackEarnedEvent } from "../shared/interfaces/loyalty-events.interface";

export const useCashbackUpdates = (userId: string | null) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!userId) return;

    const channel = echo.private(`users.${userId}`);

    channel.listen(LoyaltyEvent.CASHBACK_EARNED, (e: CashbackEarnedEvent) => {
      queryClient.setQueryData(["currentUser", userId], (oldData: any) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          data: {
            ...oldData.data,
            user: {
              ...oldData.data.user,
              cashback_balance: e.cashbackBalance,
            },
          },
        };
      });
    });

    return () => {
      channel.stopListening(LoyaltyEvent.CASHBACK_EARNED);
    };
  }, [userId, queryClient]);
};
