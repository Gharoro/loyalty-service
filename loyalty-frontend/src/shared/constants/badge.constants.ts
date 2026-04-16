import { Award, Medal, Trophy, Gem } from "lucide-react";
import type { BadgeMetadata } from "../interfaces/loyalty.interface";

export const BADGE_METADATA: Record<string, BadgeMetadata> = {
  bronze: { name: "Bronze", icon: Award, color: "#cd7f32" },
  silver: { name: "Silver", icon: Medal, color: "#64748b" },
  gold: { name: "Gold", icon: Trophy, color: "#ffd700" },
  diamond: { name: "Diamond", icon: Gem, color: "#0ea5e9" },
};
