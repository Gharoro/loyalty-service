import type { Achievement } from "./loyalty.interface";

export interface UserAchievementsResponse {
  data: {
    user: {
      id: number;
      name: string;
      points: number;
      badge: string;
      cashback_balance: number;
      total_achievements: number;
    };
    achievements: {
      data: Achievement[];
      meta: {
        current_page: number;
        per_page: number;
        total: number;
        last_page: number;
      };
    };
  };
}

export interface UsePurchaseOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
}

export interface PurchaseSimulationData {
  totalPurchaseCount: number;
  purchaseReference: string;
  totalSpend: number;
}

export interface AdminUserAchievement {
  id: number;
  name: string;
  email: string;
  points: number;
  badge: string;
  total_achievements: number;
  cashback_balance: number;
  achievements: {
    key: string;
    name: string;
    description: string;
    unlocked_at: string;
  }[];
}

export interface AdminDashboardResponse {
  data: AdminUserAchievement[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
    from: number;
    to: number;
  };
  summary: {
    total_customers: number;
    total_points_awarded: string | number;
    total_cashback_awarded: string | number;
  };
}
