import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";

export const useDashboardData = (userId: string | null) => {
  return useQuery({
    queryKey: ["currentUser", userId],
    queryFn: () => {
      if (!userId) throw new Error("User ID is required");
      return api.getUserAchievements(userId);
    },
    enabled: !!userId,
    staleTime: 3 * 60 * 1000,
  });
};
