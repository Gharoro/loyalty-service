import type { StatCardProps } from "../../shared/interfaces/dashboard-components.interface";

export const StatCard = ({
  icon,
  label,
  value,
  iconBgColor,
  iconColor,
  borderColor,
  className = "",
  variant = "gradient",
}: StatCardProps) => {
  if (variant === "center") {
    return (
      <div className={`card text-center p-6 ${className}`}>
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: iconBgColor, color: iconColor }}
        >
          {icon}
        </div>
        <h3 className="text-3xl font-bold mb-1">{value}</h3>
        <p className="text-sm font-semibold text-muted">{label}</p>
      </div>
    );
  }

  return (
    <div
      className={`card bg-gradient-to-br from-white to-gray-50 border-t-4 ${className}`}
      style={{ borderColor }}
    >
      <div className="flex items-center gap-4">
        <div
          className="p-3 rounded-xl"
          style={{ background: iconBgColor, color: iconColor }}
        >
          {icon}
        </div>
        <div>
          <p className="text-sm font-semibold text-muted mb-1">{label}</p>
          <h3 className="text-3xl font-bold">{value}</h3>
        </div>
      </div>
    </div>
  );
};
