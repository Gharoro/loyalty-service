import type { NotificationToastProps } from "../../shared/interfaces/dashboard-components.interface";

export const NotificationToast = ({
  title,
  message,
  type = "info",
  icon,
  visible,
  className = "",
}: NotificationToastProps) => {
  if (!visible) return null;

  const typeConfig = {
    success: {
      bg: "bg-primary-light",
      text: "text-primary",
      border: "border-color",
      iconColor: "text-primary",
    },
    error: {
      bg: "bg-danger/10",
      text: "text-danger",
      border: "border-danger/20",
      iconColor: "text-danger",
    },
    info: {
      bg: "bg-slate-50",
      text: "text-slate-900",
      border: "border-color",
      iconColor: "text-slate-500",
    },
  };

  const config = typeConfig[type];

  return (
    <div
      className={`fixed bottom-6 right-6 bg-white border ${config.border} shadow-2xl rounded-xl p-4 flex gap-4 items-center z-[150] fade-in max-w-sm ${className}`}
    >
      {icon && (
        <div className={`p-3 rounded-full ${config.bg} ${config.iconColor}`}>
          {icon}
        </div>
      )}
      <div>
        <h4 className={`font-bold text-lg mb-1 ${config.text}`}>{title}</h4>
        <p className="text-muted text-sm leading-tight">{message}</p>
      </div>
    </div>
  );
};
