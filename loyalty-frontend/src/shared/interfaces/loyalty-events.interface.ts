import type { Achievement } from "./loyalty.interface";
import { CashbackStatus } from "../enums/cashback-status.enum";

export interface AchievementUnlockedEvent {
  achievement: Achievement;
  totalCount: number;
}

export interface BadgeUnlockedEvent {
  badge: string;
}

export interface PointsUpdatedEvent {
  points: number;
}

export interface CashbackEarnedEvent {
  amount: number;
  cashbackBalance: number;
  status: CashbackStatus;
  reference: string;
}
