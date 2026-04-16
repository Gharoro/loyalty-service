import type {
  User,
  Badge,
  Achievement,
} from "../shared/interfaces/loyalty.interface";

export const badges: Badge[] = [
  { id: "bronze", name: "Bronze", icon: "🥉", minPoints: 0, color: "#cd7f32" },
  {
    id: "silver",
    name: "Silver",
    icon: "🥈",
    minPoints: 500,
    color: "#64748b",
  },
  { id: "gold", name: "Gold", icon: "🥇", minPoints: 1000, color: "#ffd700" },
  {
    id: "platinum",
    name: "Platinum",
    icon: "💎",
    minPoints: 2500,
    color: "#8b5cf6",
  },
  {
    id: "diamond",
    name: "Diamond",
    icon: "✨",
    minPoints: 5000,
    color: "#0ea5e9",
  },
];

export const achievements: Achievement[] = [
  {
    key: "first_purchase",
    name: "First Purchase",
    description: "Welcome to the family! You've made your first purchase.",
    points: 100,
    unlocked_at: "2024-01-15T10:30:00Z",
  },
  {
    key: "big_spender",
    name: "Big Spender",
    description: "Spent over ₦50,000 in a single transaction.",
    points: 250,
    unlocked_at: "2024-02-01T14:20:00Z",
  },
  {
    key: "loyal_customer",
    name: "Loyal Customer",
    description: "Maintained a silver badge for over 3 months.",
    points: 500,
    unlocked_at: null,
  },
];

export const users: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "johndoe@test.com",
    points: 750,
    role: "customer",
    badge: "silver",
    total_achievements: 2,
    cashback_balance: 12.5,
    joined_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "2",
    name: "Jane Doe",
    email: "janedoe@test.com",
    points: 1500,
    role: "customer",
    badge: "gold",
    total_achievements: 2,
    cashback_balance: 12.5,
    joined_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "3",
    name: "Frank Doe",
    email: "frankdoe@test.com",
    points: 850,
    role: "customer",
    badge: "silver",
    total_achievements: 2,
    cashback_balance: 12.5,
    joined_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "4",
    name: "Sarah Doe",
    email: "sarahdoe@test.com",
    points: 1850,
    role: "customer",
    badge: "diamond",
    total_achievements: 2,
    cashback_balance: 12.5,
    joined_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "5",
    name: "Admin",
    email: "admin@loyalty.dev",
    points: 0,
    role: "admin",
    badge: "platinum",
    total_achievements: 0,
    cashback_balance: 0,
    joined_at: "2026-01-01T00:00:00Z",
  },
];
