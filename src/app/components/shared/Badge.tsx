import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "success" | "warning" | "danger" | "info" | "neutral" | "primary";
}

const variantMap = {
  success: "bg-emerald-50 text-emerald-700 border-emerald-100",
  warning: "bg-amber-50 text-amber-700 border-amber-100",
  danger: "bg-red-50 text-red-600 border-red-100",
  info: "bg-blue-50 text-blue-700 border-blue-100",
  neutral: "bg-gray-100 text-gray-600 border-gray-200",
  primary: "bg-[#FFF3CD] text-[#856404] border-[#FFC107]/30",
};

export function Badge({ children, variant = "neutral" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border ${variantMap[variant]}`}
      style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
    >
      {children}
    </span>
  );
}
