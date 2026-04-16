import type { ReactNode } from "react";
import type { AdminUserAchievement } from "./api.interface";

export interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  iconBgColor?: string;
  iconColor?: string;
  borderColor?: string;
  className?: string;
  variant?: "gradient" | "center";
}

export interface AchievementCardProps {
  name: string;
  description: string;
  unlockedAt?: string | null;
}

export interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPurchase: (amount: number) => void;
  isPending: boolean;
}
export interface NotificationToastProps {
  title: string;
  message: ReactNode;
  type?: "success" | "error" | "info";
  icon?: ReactNode;
  visible: boolean;
  className?: string;
}

export interface UserAchievementsModalProps {
  user: AdminUserAchievement;
  onClose: () => void;
}
