import type { LucideIcon } from "lucide-react";

export interface BadgeMetadata {
  name: string;
  icon: LucideIcon;
  color: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  minPoints: number;
  color: string;
}

export interface Achievement {
  key: string;
  name: string;
  description: string;
  points?: number;
  unlocked_at: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  points: number;
  role: "customer" | "admin";
  badge: string; 
  total_achievements: number;
  cashback_balance: number;
  joined_at: string;
}

export interface AuthResponse {
  user: User;
}

export interface LoginCredentials {
  email: string;
  password?: string;
}
