import { useState } from "react";
import { Plus, Edit2, Trash2, MapPin, Activity, Search } from "lucide-react";
import { Badge } from "../shared/Badge";

interface SAAdminsProps {
  onAddAdmin?: () => void;
}

const admins = [
  {
    id: 1,
    name: "Marcus Thompson",
    email: "admin1@gigglegrove.com",
    area: "North Dallas & Plano",
    permissions: ["Vendors", "Bookings", "Reviews", "Activities"],
    status: "Active",
    lastActive: "2 min ago",
    actionsToday: 23,
    avatar: "MT",
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "admin2@gigglegrove.com",
    area: "Frisco & McKinney",
    permissions: ["Vendors", "Bookings", "Reviews", "Payments"],
    status: "Active",
    lastActive: "15 min ago",
    actionsToday: 17,
    avatar: "PP",
  },
];

const activityLogs = [
  { admin: "Marcus Thompson", action: "Approved vendor Dallas Dance Academy", time: "2 min ago" },
  { admin: "Priya Patel", action: "Rejected vendor application — missing docs", time: "18 min ago" },
  { admin: "Marcus Thompson", action: "Updated booking #BK-2847 status", time: "1 hr ago" },
  { admin: "Priya Patel", action: "Moderated 2 reviews for TechKids STEM", time: "2 hr ago" },
  { admin: "Marcus Thompson", action: "Added new activity: Junior Robotics Camp", time: "3 hr ago" },
];

export function SAAdmins({ onAddAdmin }: SAAdminsProps) {
  const [search, setSearch] = useState("");

  return (
    <div className="p-6 space-y-6">
      {/* Header actions */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search admins..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 w-64"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          />
        </div>
        <button
          onClick={() => onAddAdmin?.()}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors shadow-sm"
          style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}
        >
          <Plus size={16} /> Add Admin
        </button>
      </div>

      {/* Admins table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Admin List</h3>
          <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>2 admins total</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["Admin", "Assigned Area", "Permissions", "Status", "Last Active", "Actions Today", ""].map((h) => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {admins.filter(a => a.name.toLowerCase().includes(search.toLowerCase())).map((admin) => (
                <tr key={admin.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#FFC107] flex items-center justify-center flex-shrink-0">
                        <span style={{ fontSize: "12px", fontWeight: 700, color: "#14213D" }}>{admin.avatar}</span>
                      </div>
                      <div>
                        <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{admin.name}</p>
                        <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{admin.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-gray-400" />
                      <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{admin.area}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {admin.permissions.slice(0, 3).map((p) => (
                        <span key={p} className="px-2 py-0.5 bg-[#F8F9FA] rounded-lg text-gray-600 border border-gray-200"
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 500 }}>
                          {p}
                        </span>
                      ))}
                      {admin.permissions.length > 3 && (
                        <span className="px-2 py-0.5 bg-[#FFF3CD] rounded-lg text-[#856404] border border-[#FFC107]/30"
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 500 }}>
                          +{admin.permissions.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <Badge variant="success">{admin.status}</Badge>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{admin.lastActive}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <Activity size={12} className="text-[#FFC107]" />
                      <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{admin.actionsToday}</span>
                      <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>actions</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
                        <Edit2 size={14} />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Logs */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Admin Activity Logs</h3>
        <div className="space-y-3">
          {activityLogs.map((log, i) => (
            <div key={i} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0">
              <div className="w-8 h-8 rounded-full bg-[#FFF3CD] flex items-center justify-center flex-shrink-0">
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#14213D" }}>{log.admin.split(" ").map(n => n[0]).join("")}</span>
              </div>
              <div className="flex-1">
                <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
                  <span className="text-[#FFC107] font-semibold">{log.admin}</span> {log.action}
                </p>
              </div>
              <span className="text-gray-400 flex-shrink-0" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{log.time}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
