import { Users, Baby, Store, CalendarCheck, DollarSign, Shield, TrendingUp, ArrowRight, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { StatsCard } from "../shared/StatsCard";
import { Badge } from "../shared/Badge";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 42000, bookings: 312 },
  { month: "Feb", revenue: 48500, bookings: 358 },
  { month: "Mar", revenue: 55200, bookings: 401 },
  { month: "Apr", revenue: 51800, bookings: 389 },
  { month: "May", revenue: 63400, bookings: 445 },
  { month: "Jun", revenue: 72100, bookings: 512 },
  { month: "Jul", revenue: 68900, bookings: 487 },
  { month: "Aug", revenue: 79300, bookings: 556 },
  { month: "Sep", revenue: 84200, bookings: 598 },
  { month: "Oct", revenue: 91700, bookings: 634 },
  { month: "Nov", revenue: 88400, bookings: 612 },
  { month: "Dec", revenue: 97600, bookings: 689 },
];

const vendorGrowthData = [
  { month: "Jan", vendors: 24 },
  { month: "Feb", vendors: 31 },
  { month: "Mar", vendors: 38 },
  { month: "Apr", vendors: 42 },
  { month: "May", vendors: 49 },
  { month: "Jun", vendors: 57 },
  { month: "Jul", vendors: 63 },
  { month: "Aug", vendors: 71 },
  { month: "Sep", vendors: 78 },
  { month: "Oct", vendors: 86 },
  { month: "Nov", vendors: 92 },
  { month: "Dec", vendors: 104 },
];

const categoryData = [
  { name: "STEM & Robotics", value: 28, color: "#FFC107" },
  { name: "Sports", value: 22, color: "#14213D" },
  { name: "Music", value: 15, color: "#10B981" },
  { name: "Dance", value: 13, color: "#3B82F6" },
  { name: "Arts & Crafts", value: 12, color: "#8B5CF6" },
  { name: "Others", value: 10, color: "#F59E0B" },
];

const recentActivities = [
  { id: 1, action: "New vendor approved", detail: "Little Einsteins STEM Lab", time: "5 min ago", type: "success" },
  { id: 2, action: "New parent registered", detail: "Sarah Johnson — Plano, TX", time: "12 min ago", type: "info" },
  { id: 3, action: "Booking confirmed", detail: "#BK-2847 — Music Mastery Camp", time: "28 min ago", type: "success" },
  { id: 4, action: "Refund requested", detail: "#PAY-1923 — $89.00", time: "45 min ago", type: "warning" },
  { id: 5, action: "Review flagged", detail: "3-star review on Dallas Dance Academy", time: "1 hr ago", type: "warning" },
  { id: 6, action: "New activity listed", detail: "Robotics for Kids — TechKids Dallas", time: "2 hr ago", type: "info" },
];

const pendingApprovals = [
  { id: 1, type: "Vendor", name: "Creative Minds Art Studio", submitted: "Today, 9:30 AM" },
  { id: 2, type: "Activity", name: "Advanced Chess Club — Weekends", submitted: "Today, 8:15 AM" },
  { id: 3, type: "Vendor", name: "Dallas Junior Robotics", submitted: "Yesterday, 4:20 PM" },
  { id: 4, type: "Review", name: "Review flagged for moderation", submitted: "Yesterday, 2:10 PM" },
];

interface SADashboardProps {
  onNavigate?: (page: string) => void;
}

export function SADashboard({ onNavigate }: SADashboardProps) {
  const nav = (page: string) => onNavigate?.(page);

  return (
    <div className="p-6 space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatsCard title="Total Parents"    value="5"    change="+5"   changeType="up" icon={Users}        iconColor="#14213D" iconBg="#E8EAEF" subtitle="Registered families"  onClick={() => nav("sa-parents")} />
        <StatsCard title="Total Children"   value="5"    change="+5"   changeType="up" icon={Baby}         iconColor="#3B82F6" iconBg="#EFF6FF" subtitle="Enrolled profiles"    onClick={() => nav("sa-children")} />
        <StatsCard title="Total Vendors"    value="5"    change="+5"   changeType="up" icon={Store}        iconColor="#10B981" iconBg="#ECFDF5" subtitle="Verified partners"    onClick={() => nav("sa-vendors")} />
        <StatsCard title="Total Activities" value="6"    change="+6"   changeType="up" icon={Shield}       iconColor="#8B5CF6" iconBg="#EDE9FE" subtitle="Active listings"      onClick={() => nav("sa-activities")} />
        <StatsCard title="Total Bookings"   value="12"   change="+12"  changeType="up" icon={CalendarCheck} iconColor="#F59E0B" iconBg="#FFFBEB" subtitle="All bookings"       onClick={() => nav("sa-bookings")} />
        <StatsCard title="Total Revenue"    value="$505" change="+22%" changeType="up" icon={DollarSign}   iconColor="#FFC107" iconBg="#FFF3CD" subtitle="Collected revenue"   onClick={() => nav("sa-payments")} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Overview */}
        <div className="xl:col-span-2 bg-white rounded-2xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Revenue Overview</h3>
              <p className="text-gray-400 mt-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Monthly revenue & booking trends — 2024</p>
            </div>
            <span className="px-3 py-1 bg-[#FFF3CD] text-[#856404] rounded-full" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}>
              +22% YoY
            </span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFC107" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#FFC107" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
              <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", fontFamily: "Inter" }} />
              <Area type="monotone" dataKey="revenue" stroke="#FFC107" strokeWidth={2.5} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h3 className="text-[#14213D] mb-1" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Top Categories</h3>
          <p className="text-gray-400 mb-5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>By booking volume</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", fontFamily: "Inter", fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {categoryData.slice(0, 4).map((cat) => (
              <div key={cat.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                  <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{cat.name}</span>
                </div>
                <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vendor growth + Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Vendor Growth */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 cursor-pointer hover:border-[#FFC107]/40 transition-colors" onClick={() => nav("sa-vendors")}>
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Vendor Growth</h3>
            <ArrowRight size={14} className="text-[#FFC107]" />
          </div>
          <p className="text-gray-400 mb-5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>New vendors onboarded monthly</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={vendorGrowthData} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", fontFamily: "Inter", fontSize: "12px" }} />
              <Bar dataKey="vendors" fill="#14213D" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Recent Activities</h3>
            <button onClick={() => nav("sa-activities")} className="text-[#FFC107] flex items-center gap-1 hover:text-[#F7B500] transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-3">
            {recentActivities.map((item) => (
              <div key={item.id} className="flex items-start gap-3 cursor-pointer hover:bg-gray-50 rounded-lg p-1 -mx-1 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                  item.type === "success" ? "bg-emerald-500" :
                  item.type === "warning" ? "bg-amber-500" : "bg-blue-500"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{item.action}</p>
                  <p className="text-gray-400 truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{item.detail}</p>
                </div>
                <span className="text-gray-400 flex-shrink-0" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Pending Approvals</h3>
            <Badge variant="warning">{pendingApprovals.length} pending</Badge>
          </div>
          <div className="space-y-3">
            {pendingApprovals.map((item) => (
              <button
                key={item.id}
                onClick={() => nav(item.type === "Vendor" ? "sa-vendors" : item.type === "Activity" ? "sa-activities" : "sa-reviews")}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FA] hover:bg-amber-50 transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-[#FFF3CD] flex items-center justify-center flex-shrink-0">
                  <AlertTriangle size={14} className="text-[#FFC107]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#14213D] truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{item.name}</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>{item.type} · {item.submitted}</p>
                </div>
                <ArrowRight size={14} className="text-[#FFC107] flex-shrink-0" />
              </button>
            ))}
          </div>
          <button
            onClick={() => nav("sa-bookings")}
            className="w-full mt-3 py-2.5 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: 600 }}>
            Review All Pending
          </button>
        </div>
      </div>
    </div>
  );
}
