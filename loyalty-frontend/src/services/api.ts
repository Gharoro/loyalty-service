import type { UserAchievementsResponse, AdminDashboardResponse } from "../shared/interfaces/api.interface.ts";
import { httpPost, httpGet } from "../utils/httpClient.ts";

export const api = {
  purchase: (
    amount: number,
    total_purchase_count: number,
    purchase_reference: string,
    total_spend: number,
  ): Promise<{ success: boolean; message: string }> => {
    return httpPost("/api/v1/purchase", {
      amount,
      total_purchase_count,
      purchase_reference,
      total_spend,
    });
  },

  getUserAchievements: (userId: string): Promise<UserAchievementsResponse> => {
    return httpGet(`/api/v1/users/${userId}/achievements`);
  },

  getAdminDashboard: (page: number): Promise<AdminDashboardResponse> => {
    return httpGet(`/api/v1/admin/users/achievements?page=${page}`);
  },
};
