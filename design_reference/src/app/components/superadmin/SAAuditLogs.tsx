import type { ReactNode } from "react";
import { LogIn, ShieldCheck, Store, CreditCard, Lock, Filter, Search } from "lucide-react";
import { Badge } from "../shared/Badge";

const logs = [
  { id: 1, type: "Login", user: "superadmin@gigglegrove.com", action: "Successful login from Chrome on Windows", ip: "192.168.1.102", time: "Jun 15, 2024 · 9:14 AM", category: "Login" },
  { id: 2, type: "Admin Action", user: "admin1@gigglegrove.com", action: "Approved vendor: Little Einsteins STEM Lab", ip: "192.168.1.45", time: "Jun 15, 2024 · 9:02 AM", category: "Vendor" },
  { id: 3, type: "Admin Action", user: "admin2@gigglegrove.com", action: "Rejected vendor application: Sunshine Learning Center", ip: "192.168.1.87", time: "Jun 14, 2024 · 4:38 PM", category: "Vendor" },
  { id: 4, type: "Payment", user: "system", action: "Refund processed: TXN-9819 · $125.00 to Aisha Patel", ip: "System", time: "Jun 14, 2024 · 3:12 PM", category: "Payment" },
  { id: 5, type: "Login", user: "admin1@gigglegrove.com", action: "Successful login from Safari on MacOS", ip: "192.168.1.45", time: "Jun 14, 2024 · 8:55 AM", category: "Login" },
  { id: 6, type: "Security", user: "system", action: "Failed login attempt: unknown@test.com (3 attempts)", ip: "203.45.122.9", time: "Jun 13, 2024 · 11:22 PM", category: "Security" },
  { id: 7, type: "Admin Action", user: "admin1@gigglegrove.com", action: "Updated booking BK-2844 status to Cancelled", ip: "192.168.1.45", time: "Jun 13, 2024 · 2:44 PM", category: "Booking" },
  { id: 8, type: "Security", user: "superadmin@gigglegrove.com", action: "Password changed successfully", ip: "192.168.1.102", time: "Jun 12, 2024 · 10:30 AM", category: "Security" },
];

const categoryIcons: Record<string, ReactNode> = {
  Login: <LogIn size={13} />,
  Vendor: <Store size={13} />,
  Payment: <CreditCard size={13} />,
  Security: <Lock size={13} />,
  Booking: <ShieldCheck size={13} />,
};

const categoryColors: Record<string, string> = {
  Login: "info",
  Vendor: "success",
  Payment: "warning",
  Security: "danger",
  Booking: "primary",
};

export function SAAuditLogs() {
  return (
    <div className="p-6 space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Login Logs", value: 342, color: "#3B82F6", bg: "#EFF6FF" },
          { label: "Admin Actions", value: 1847, color: "#10B981", bg: "#ECFDF5" },
          { label: "Vendor Approvals", value: 104, color: "#FFC107", bg: "#FFF3CD" },
          { label: "Payment Logs", value: 892, color: "#F59E0B", bg: "#FFFBEB" },
          { label: "Security Alerts", value: 7, color: "#EF4444", bg: "#FEF2F2" },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-2xl p-4 border border-gray-100 text-center">
            <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "22px", fontWeight: 700, color: item.color }}>{item.value}</p>
            <p className="text-gray-500 mt-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{item.label}</p>
          </div>
        ))}
      </div>

      {/* Search and filter */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input placeholder="Search audit logs..."
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-72"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 transition-colors"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
          <Filter size={14} /> Filter by Type
        </button>
      </div>

      {/* Logs table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["#", "Type", "User", "Action", "IP Address", "Timestamp"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-5 py-3.5">
                    <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>#{log.id.toString().padStart(4, "0")}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#F8F9FA", color: "#6B7280" }}>
                        {categoryIcons[log.category]}
                      </div>
                      <Badge variant={categoryColors[log.category] as any}>{log.category}</Badge>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{log.user}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{log.action}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="font-mono text-gray-500" style={{ fontSize: "11px" }}>{log.ip}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{log.time}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
