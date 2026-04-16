import { useState } from "react";
import { Layout } from "../components/Layout";
import { SkeletonTheme } from "react-loading-skeleton";
import { CardSkeleton, TableSkeleton } from "../components/SkeletonLoader";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Users,
  Wallet,
  Eye,
  Info,
} from "lucide-react";
import { formatNumber, formatNaira } from "../utils/formatters.ts";
import { StatCard, UserAchievementsModal } from "../components/Dashboard";
import { useAdminDashboard } from "../hooks/useAdminDashboard";
import { BADGE_METADATA } from "../shared/constants/badge.constants";
import type { AdminUserAchievement } from "../shared/interfaces/api.interface";

export const AdminDashboard = () => {
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<AdminUserAchievement | null>(
    null,
  );

  const {
    data: dashboard,
    isLoading,
    isPlaceholderData,
    error,
  } = useAdminDashboard(page);

  if (error) {
    return (
      <Layout>
        <div className="p-8 text-center bg-red-50 rounded-2xl mx-auto max-w-2xl mt-12 border border-red-100">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
            <Info size={32} />
          </div>
          <h2 className="text-xl font-bold text-red-900 mb-2">
            Data Loading Error
          </h2>
          <p className="text-red-700 mb-6">
            We encountered a problem while fetching the admin dashboard data.
            Please check your connection and try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-primary"
          >
            Retry Loading
          </button>
        </div>
      </Layout>
    );
  }

  const meta = dashboard?.meta;
  const summary = dashboard?.summary;
  const users = dashboard?.data || [];

  return (
    <Layout>
      <SkeletonTheme baseColor="#e2e8f0" highlightColor="#f8fafc">
        <div className="p-4 md:p-8 fade-in">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Program Overview</h1>
            <p className="text-muted">
              Manage your loyalty members and activity.
            </p>
          </div>

          {isLoading || !dashboard ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </div>
              <TableSkeleton rows={10} columns={6} />
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                <StatCard
                  variant="center"
                  icon={<Users size={24} />}
                  label="Total Customers"
                  value={formatNumber(summary!.total_customers)}
                  iconBgColor="#dbeafe"
                  iconColor="#2563eb"
                />

                <StatCard
                  variant="center"
                  icon={<Star size={24} />}
                  label="Points Issued"
                  value={formatNumber(Number(summary!.total_points_awarded))}
                  iconBgColor="#fef3c7"
                  iconColor="#d97706"
                />

                <StatCard
                  variant="center"
                  icon={<Wallet size={24} />}
                  label="Cashback Awarded"
                  value={formatNaira(Number(summary!.total_cashback_awarded))}
                  iconBgColor="#d1fae5"
                  iconColor="#059669"
                />
              </div>

              <div className="card p-0 overflow-hidden">
                <div
                  className="p-6 border-b border-color bg-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                  style={{ background: "#f8fafc" }}
                >
                  <h2 className="text-xl font-bold">Loyalty Customers</h2>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-primary-light/50 px-4 py-2 rounded-full border border-primary-light transition-all animate-pulse">
                    <Info size={14} />
                    <span>
                      Click on any customer to view achievement details
                    </span>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table
                    className="w-full text-left"
                    style={{ width: "100%", minWidth: "900px" }}
                  >
                    <thead>
                      <tr
                        className="border-b border-color text-sm text-muted"
                        style={{ background: "#f1f5f9" }}
                      >
                        <th className="p-4 font-bold">Customer Name</th>
                        <th className="p-4 font-bold">Email Address</th>
                        <th className="p-4 font-bold text-center">
                          Badge Level
                        </th>
                        <th className="p-4 font-bold text-right">Points</th>
                        <th className="p-4 font-bold text-right">Cashback</th>
                        <th className="p-4 font-bold text-center">
                          Achievements
                        </th>
                        <th className="p-4 font-bold text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr
                          key={user.id}
                          onClick={() => setSelectedUser(user)}
                          className="border-b border-color hover:bg-primary-light/10 transition-all cursor-pointer group"
                        >
                          <td className="p-4">
                            <div className="font-bold text-slate-900">
                              {user.name}
                            </div>
                          </td>
                          <td className="p-4 text-sm text-muted font-medium">
                            {user.email}
                          </td>
                          <td className="p-4 text-center">
                            {(() => {
                              const badge =
                                BADGE_METADATA[user.badge] ||
                                BADGE_METADATA.bronze;
                              return (
                                <div
                                  className="inline-flex items-center gap-1.5 font-bold"
                                  style={{ color: badge.color }}
                                >
                                  <badge.icon size={16} strokeWidth={2.5} />{" "}
                                  {badge.name}
                                </div>
                              );
                            })()}
                          </td>
                          <td className="p-4 text-right font-black text-primary">
                            {formatNumber(user.points)}
                          </td>
                          <td className="p-4 text-right font-black text-success">
                            {formatNaira(user.cashback_balance)}
                          </td>
                          <td className="p-4 text-center">
                            <span className="badge px-4 py-1.5">
                              {formatNumber(user.total_achievements)}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="inline-flex items-center gap-1.5 text-primary opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all">
                              <Eye size={18} />
                              <span className="text-xs font-bold uppercase tracking-wider">
                                Details
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div
                  className="p-6 flex flex-col md:flex-row items-center justify-between border-t border-color gap-4"
                  style={{ background: "#f8fafc" }}
                >
                  <div className="text-sm font-semibold text-muted">
                    Showing records{" "}
                    <span className="text-slate-900">{meta!.from}</span> to{" "}
                    <span className="text-slate-900">{meta!.to}</span> of{" "}
                    <span className="text-slate-900">{meta!.total}</span> total
                    customers
                  </div>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1 || isPlaceholderData}
                      className="btn btn-outline py-2 px-6 text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed flex items-center border-2"
                    >
                      <ChevronLeft size={18} className="mr-1" /> Previous
                    </button>
                    <div className="flex items-center px-6 font-black text-sm bg-white border-2 border-primary-light text-primary rounded-xl shadow-inner">
                      Page {page} of {meta!.last_page}
                    </div>
                    <button
                      onClick={() =>
                        setPage((p) => (p < meta!.last_page ? p + 1 : p))
                      }
                      disabled={page === meta!.last_page || isPlaceholderData}
                      className="btn btn-outline py-2 px-6 text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed flex items-center border-2"
                    >
                      Next <ChevronRight size={18} className="ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {selectedUser && (
            <UserAchievementsModal
              user={selectedUser}
              onClose={() => setSelectedUser(null)}
            />
          )}
        </div>
      </SkeletonTheme>
    </Layout>
  );
};
