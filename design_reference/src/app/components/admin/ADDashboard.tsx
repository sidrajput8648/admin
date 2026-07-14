import { Store, AlertTriangle, CalendarCheck, DollarSign, Activity, ArrowRight, CheckCircle, Clock } from "lucide-react";
import { StatsCard } from "../shared/StatsCard";
import { Badge } from "../shared/Badge";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const bookingTrends = [
  { day: "Mon", bookings: 18 },
  { day: "Tue", bookings: 24 },
  { day: "Wed", bookings: 21 },
  { day: "Thu", bookings: 29 },
  { day: "Fri", bookings: 32 },
  { day: "Sat", bookings: 45 },
  { day: "Sun", bookings: 38 },
];

const pendingVendors = [
  { name: "Creative Minds Art Studio", category: "Arts & Crafts", submitted: "Today, 9:30 AM", docs: false },
  { name: "Dallas Junior Robotics", category: "STEM & Robotics", submitted: "Yesterday, 4:20 PM", docs: true },
  { name: "Kiddie Yoga Flow", category: "Sports", submitted: "Jun 13, 2024", docs: true },
];

const recentActivities = [
  { title: "Junior Robotics Camp", vendor: "Little Einsteins STEM Lab", bookings: 10, capacity: 12 },
  { title: "Ballet Fundamentals", vendor: "Dallas Dance Academy", bookings: 15, capacity: 15 },
  { title: "Young Coders Python", vendor: "TechKids Dallas", bookings: 5, capacity: 8 },
  { title: "Junior Soccer League", vendor: "Lone Star Soccer Academy", bookings: 18, capacity: 20 },
];

const pendingTasks = [
  { task: "Review Creative Minds Art Studio application", priority: "High", due: "Today" },
  { task: "Approve 2 pending activity listings", priority: "Medium", due: "Today" },
  { task: "Moderate 3 flagged reviews", priority: "Medium", due: "Tomorrow" },
  { task: "Send weekly vendor report", priority: "Low", due: "Jun 17" },
];

export function ADDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatsCard title="Assigned Vendors" value="34" change="+3" changeType="up" icon={Store} iconColor="#14213D" iconBg="#E8EAEF" subtitle="Active in my area" />
        <StatsCard title="Pending Verification" value="3" change="Action needed" changeType="neutral" icon={AlertTriangle} iconColor="#F59E0B" iconBg="#FFFBEB" subtitle="Vendors awaiting" />
        <StatsCard title="Today's Bookings" value="47" change="+12%" changeType="up" icon={CalendarCheck} iconColor="#8B5CF6" iconBg="#EDE9FE" subtitle="Confirmed today" />
        <StatsCard title="Monthly Revenue" value="$29.4K" change="+8%" changeType="up" icon={DollarSign} iconColor="#FFC107" iconBg="#FFF3CD" subtitle="Jun 2024" />
        <StatsCard title="Active Activities" value="28" change="+2" changeType="up" icon={Activity} iconColor="#10B981" iconBg="#ECFDF5" subtitle="Published & live" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Booking trend */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-1" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Booking Trends — This Week</h3>
          <p className="text-gray-400 mb-5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Daily booking volume across all assigned vendors</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={bookingTrends}>
              <defs>
                <linearGradient id="bookGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFC107" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#FFC107" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", fontFamily: "Inter" }} />
              <Area type="monotone" dataKey="bookings" stroke="#FFC107" strokeWidth={2.5} fill="url(#bookGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pending tasks */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Pending Tasks</h3>
            <Badge variant="warning">{pendingTasks.length} tasks</Badge>
          </div>
          <div className="space-y-3">
            {pendingTasks.map((task, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F9FA] hover:bg-amber-50 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${task.priority === "High" ? "bg-red-500" : task.priority === "Medium" ? "bg-amber-500" : "bg-gray-400"}`} />
                <div className="flex-1">
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{task.task}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock size={10} className="text-gray-400" />
                    <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>Due: {task.due}</span>
                    <Badge variant={task.priority === "High" ? "danger" : task.priority === "Medium" ? "warning" : "neutral"}>{task.priority}</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Vendor verification status */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Vendor Verification Queue</h3>
            <Badge variant="warning">{pendingVendors.length} pending</Badge>
          </div>
          <div className="space-y-3">
            {pendingVendors.map((vendor, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-[#FFC107]/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3CD] flex items-center justify-center flex-shrink-0">
                  <AlertTriangle size={16} className="text-[#FFC107]" />
                </div>
                <div className="flex-1">
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{vendor.name}</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{vendor.category} · {vendor.submitted}</p>
                </div>
                <div className="flex items-center gap-2">
                  {vendor.docs ? <CheckCircle size={14} className="text-emerald-500" /> : <AlertTriangle size={14} className="text-red-400" />}
                  <button className="text-[#FFC107]"><ArrowRight size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top activities */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Top Performing Activities</h3>
          <div className="space-y-3">
            {recentActivities.map((act, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#14213D] flex items-center justify-center flex-shrink-0 text-[#FFC107]"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>{act.title}</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{act.vendor}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700 }}>{act.bookings}/{act.capacity}</p>
                  <div className="w-16 h-1.5 bg-gray-100 rounded-full mt-1">
                    <div className="h-full rounded-full" style={{ width: `${(act.bookings / act.capacity) * 100}%`, background: act.bookings === act.capacity ? "#EF4444" : "#FFC107" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
