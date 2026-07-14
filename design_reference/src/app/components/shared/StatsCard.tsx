import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  subtitle?: string;
  onClick?: () => void;
}

export function StatsCard({
  title,
  value,
  change,
  changeType = "up",
  icon: Icon,
  iconColor = "#FFC107",
  iconBg = "#FFF3CD",
  subtitle,
  onClick,
}: StatsCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 ${onClick ? "cursor-pointer hover:border-[#FFC107]/50 active:scale-95" : ""}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: iconBg }}
        >
          <Icon size={22} style={{ color: iconColor }} />
        </div>
        {change && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${
            changeType === "up" ? "bg-emerald-50 text-emerald-600" :
            changeType === "down" ? "bg-red-50 text-red-500" :
            "bg-gray-50 text-gray-500"
          }`}>
            {changeType === "up" ? <TrendingUp size={12} /> : changeType === "down" ? <TrendingDown size={12} /> : null}
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}>{change}</span>
          </div>
        )}
      </div>
      <p className="text-gray-500 mb-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
        {title}
      </p>
      <p className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "24px", fontWeight: 700, lineHeight: 1.2 }}>
        {value}
      </p>
      {subtitle && (
        <p className="text-gray-400 mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
