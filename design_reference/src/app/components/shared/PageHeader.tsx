import type { ReactNode } from "react";
import { Bell, ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  userEmail: string;
  role: "superadmin" | "admin";
  canGoBack?: boolean;
  onBack?: () => void;
}

export function PageHeader({
  title, subtitle, actions, userEmail, role, canGoBack, onBack,
}: PageHeaderProps) {
  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3 min-w-0">
        {canGoBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 hover:bg-[#FFF3CD] hover:border-[#FFC107] text-gray-500 hover:text-[#14213D] transition-all flex-shrink-0 group"
            title="Go back"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>Back</span>
          </button>
        )}
        <div className="min-w-0">
          <h1
            className="text-[#14213D] truncate"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "20px", fontWeight: 700 }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-500 mt-0.5 truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        {actions}
        <button className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FFC107]" />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-gray-100">
          <div className="w-8 h-8 rounded-full bg-[#FFC107] flex items-center justify-center">
            <span style={{ fontSize: "13px", fontWeight: 700, color: "#14213D" }}>
              {userEmail[0].toUpperCase()}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>
              {role === "superadmin" ? "Super Admin" : "Admin"}
            </p>
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>
              Dallas, TX
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
