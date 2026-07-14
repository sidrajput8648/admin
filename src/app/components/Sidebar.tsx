import { useState } from "react";
import {
  LayoutDashboard, Users, Baby, Store, Activity, Tag, CalendarCheck,
  CreditCard, Star, BarChart3, LineChart, Bell, FileText, Settings, User,
  LogOut, ChevronRight, Menu, X, ShieldCheck, Clipboard
} from "lucide-react";

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  userEmail: string;
  onCollapseChange?: (collapsed: boolean) => void;
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard",           page: "sa-dashboard" },
  { icon: Store,           label: "Vendor Approval",     page: "sa-vendors" },
  { icon: Users,           label: "User Management",     page: "sa-users" },
  { icon: Activity,        label: "Activity Management", page: "sa-activities" },
  { icon: CalendarCheck,   label: "Booking Monitoring",  page: "sa-bookings" },
  { icon: CreditCard,      label: "Payment Reports",     page: "sa-payments" },
  { icon: Star,            label: "Reviews Management",  page: "sa-reviews" },
  { icon: LineChart,       label: "Analytics",           page: "sa-analytics" },
  { icon: Settings,        label: "Settings",            page: "sa-settings" },
];

export function Sidebar({ currentPage, onNavigate, onLogout, userEmail, onCollapseChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapse = (v: boolean) => { setCollapsed(v); onCollapseChange?.(v); };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen z-30 flex flex-col transition-all duration-300 ${collapsed ? "w-16" : "w-64"}`}
      style={{ background: "#14213D", borderRight: "1px solid rgba(255,255,255,0.06)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FFC107] flex items-center justify-center flex-shrink-0">
              <ShieldCheck size={18} className="text-[#14213D]" />
            </div>
            <div>
              <p className="text-white" style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 700 }}>
                
              </p>
              <div className="flex items-center gap-1">
                <ShieldCheck size={10} className="text-[#FFC107]" />
                <p className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 500 }}>
                  Super Admin
                </p>
              </div>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-9 h-9 rounded-xl bg-[#FFC107] flex items-center justify-center mx-auto">
            <ShieldCheck size={18} className="text-[#14213D]" />
          </div>
        )}
        <button
          onClick={() => toggleCollapse(!collapsed)}
          className="text-white/50 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          style={{ marginLeft: collapsed ? "auto" : undefined }}
        >
          {collapsed ? <Menu size={16} /> : <X size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.page || currentPage.startsWith(item.page + "-detail");
          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group ${
                isActive
                  ? "bg-[#FFC107] text-[#14213D]"
                  : "text-white/60 hover:text-white hover:bg-white/8"
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} className={`flex-shrink-0 ${isActive ? "text-[#14213D]" : "text-white/60 group-hover:text-white"}`} />
              {!collapsed && (
                <>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: isActive ? 600 : 400 }}>
                    {item.label}
                  </span>
                  {isActive && <ChevronRight size={14} className="ml-auto text-[#14213D]" />}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="p-3 border-t border-white/10">
        {!collapsed ? (
          <div className="flex items-center gap-3 px-2 py-2">
            <button
              onClick={() => onNavigate("sa-profile")}
              className="flex items-center gap-3 flex-1 min-w-0 text-left hover:opacity-80 transition-opacity"
              title="View Profile"
            >
              <div className="w-8 h-8 rounded-full bg-[#FFC107] flex items-center justify-center flex-shrink-0">
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#14213D" }}>
                  {userEmail[0].toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
                  Super Admin
                </p>
                <p className="text-white/40 truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>
                  {userEmail}
                </p>
              </div>
            </button>
            <button
              onClick={onLogout}
              className="text-white/40 hover:text-red-400 transition-colors p-1 rounded-lg hover:bg-red-400/10"
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-1">
            <button
              onClick={() => onNavigate("sa-profile")}
              className="w-8 h-8 rounded-full bg-[#FFC107] flex items-center justify-center flex-shrink-0 hover:opacity-80 transition-opacity"
              title="View Profile"
            >
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#14213D" }}>
                {userEmail[0].toUpperCase()}
              </span>
            </button>
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center p-2 rounded-xl text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-colors"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
