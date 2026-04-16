import { useState } from "react";
import { Layout } from "../components/Layout";
import { SkeletonTheme } from "react-loading-skeleton";
import { CardSkeleton } from "../components/SkeletonLoader";
import { Star, ShoppingBag, Plus, Trophy } from "lucide-react";
import { formatNumber, formatNaira } from "../utils/formatters.ts";
import { usePointsUpdates } from "../hooks/usePointsUpdates";
import { useBadgeUpdates } from "../hooks/useBadgeUpdates";
import { useAchievementUpdates } from "../hooks/useAchievementUpdates";
import { useCashbackUpdates } from "../hooks/useCashbackUpdates";
import { useDashboardData } from "../hooks/useDashboardData";
import { usePurchase } from "../hooks/usePurchase";
import { BADGE_METADATA } from "../shared/constants/badge.constants";
import {
  StatCard,
  AchievementCard,
  PurchaseModal,
  NotificationToast,
} from "../components/Dashboard";

export const CustomerDashboard = () => {
  const userId = localStorage.getItem("loyalty_user_id");
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
  const [notification, setNotification] = useState<{
    title: string;
    message: string;
    type?: "success" | "error";
  } | null>(null);

  const { data: userResponse, isLoading, error } = useDashboardData(userId);

  usePointsUpdates(userId);
  useBadgeUpdates(userId);
  useAchievementUpdates(userId);
  useCashbackUpdates(userId);

  const purchaseMutation = usePurchase({
    onSuccess: (data) => {
      setIsPurchaseModalOpen(false);
      setNotification({
        title: "Purchase Successful!",
        message: data.message,
        type: "success",
      });
      setTimeout(() => setNotification(null), 4000);
    },
    onError: (err: any) => {
      const message =
        err.response?.data?.message || "Purchase could not be completed.";
      setNotification({
        title: "Purchase Failed",
        message,
        type: "error",
      });
      setTimeout(() => setNotification(null), 4000);
    },
  });

  if (error) {
    return (
      <Layout>
        <div className="text-center text-danger mt-12">
          Failed to load dashboard data.
        </div>
      </Layout>
    );
  }

  const user = userResponse?.data.user;
  const achievements = userResponse?.data.achievements.data || [];
  const badge = user
    ? BADGE_METADATA[user.badge] || BADGE_METADATA.bronze
    : BADGE_METADATA.bronze;

  return (
    <Layout>


      <NotificationToast
        visible={!!notification}
        title={notification?.title || ""}
        message={notification?.message || ""}
        type={notification?.type}
        icon={
          notification?.type === "error" ? (
            <ShoppingBag size={24} />
          ) : (
            <Trophy size={24} />
          )
        }
      />

      <PurchaseModal
        isOpen={isPurchaseModalOpen}
        onClose={() => setIsPurchaseModalOpen(false)}
        onPurchase={(amount) => purchaseMutation.mutate(amount)}
        isPending={purchaseMutation.isPending}
      />

      <SkeletonTheme baseColor="#e2e8f0" highlightColor="#f8fafc">
        <div className="p-4 md:p-8 fade-in">
          {isLoading || !user ? (
            <>
              <div className="mb-8">
                <CardSkeleton />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <CardSkeleton />
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-8 gap-4">
                <div className="flex flex-col gap-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-1">
                      Welcome, {user.name}!
                    </h1>
                    <p className="text-muted">
                      Here's your loyalty summary and active rewards.
                    </p>
                  </div>
                  <div className="inline-flex items-center self-start gap-2 bg-primary-light text-primary px-4 py-2 rounded-lg md:rounded-full font-bold shadow-sm">
                    <badge.icon size={24} />
                    {badge.name} Badge
                  </div>
                </div>
                <div className="flex w-full lg:w-auto">
                  <button
                    onClick={() => setIsPurchaseModalOpen(true)}
                    className="btn btn-primary w-full md:w-auto"
                  >
                    <Plus size={18} /> Make a Purchase
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <StatCard
                  icon={<Star size={28} />}
                  label="Total Points"
                  value={formatNumber(user.points)}
                  iconBgColor="#fef3c7"
                  iconColor="#d97706"
                  borderColor="var(--warning)"
                />

                <StatCard
                  icon={<ShoppingBag size={28} />}
                  label="Cashback Balance"
                  value={formatNaira(user.cashback_balance)}
                  iconBgColor="#d1fae5"
                  iconColor="#059669"
                  borderColor="var(--success)"
                />

                <StatCard
                  icon={<Trophy size={28} />}
                  label="Achievements"
                  value={user.total_achievements}
                  iconBgColor="var(--primary-light)"
                  iconColor="var(--primary)"
                  borderColor="var(--primary)"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-3 space-y-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Trophy size={24} className="text-primary" /> Your
                    Achievements
                  </h2>
                  {!achievements.length && (
                    <p className="text-muted">
                      You currently have not unlocked any achievement, make a
                      purchase to unlock.
                    </p>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {achievements.map((achievement) => (
                      <AchievementCard
                        key={achievement.key}
                        name={achievement.name}
                        description={achievement.description}
                        unlockedAt={achievement.unlocked_at}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </SkeletonTheme>
    </Layout>
  );
};
