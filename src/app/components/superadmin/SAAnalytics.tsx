import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const growthData = [
  { month: "Jan", revenue: 42000, bookings: 312, parents: 180 },
  { month: "Feb", revenue: 48500, bookings: 358, parents: 220 },
  { month: "Mar", revenue: 55200, bookings: 401, parents: 265 },
  { month: "Apr", revenue: 51800, bookings: 389, parents: 290 },
  { month: "May", revenue: 63400, bookings: 445, parents: 340 },
  { month: "Jun", revenue: 72100, bookings: 512, parents: 398 },
];

const categoryPerf = [
  { name: "STEM & Robotics", revenue: 187000, bookings: 445, rating: 4.9 },
  { name: "Sports", revenue: 152000, bookings: 612, rating: 4.7 },
  { name: "Tutoring", revenue: 143000, bookings: 523, rating: 4.8 },
  { name: "Music", revenue: 98000, bookings: 289, rating: 4.6 },
  { name: "Dance", revenue: 87000, bookings: 234, rating: 4.7 },
];

const vendorPerf = [
  { name: "Little Einsteins", revenue: 89000 },
  { name: "Lone Star Soccer", revenue: 74000 },
  { name: "TechKids Dallas", revenue: 67000 },
  { name: "Dallas Dance", revenue: 58000 },
  { name: "Harmony Music", revenue: 43000 },
];

const engagementData = [
  { name: "Repeat Bookings", value: 67, color: "#FFC107" },
  { name: "New Bookings", value: 33, color: "#14213D" },
];

const analyticsCards = [
  { label: "Revenue Growth (YoY)", value: "+22%", sub: "vs. $690K last year", color: "#FFC107", bg: "#FFF3CD" },
  { label: "Booking Growth (MoM)", value: "+15%", sub: "512 bookings in June", color: "#10B981", bg: "#ECFDF5" },
  { label: "Top Category", value: "STEM & Robotics", sub: "28% of all bookings", color: "#3B82F6", bg: "#EFF6FF" },
  { label: "Avg. Parent Engagement", value: "3.2×", sub: "bookings per parent", color: "#8B5CF6", bg: "#EDE9FE" },
  { label: "Child Growth Score Avg", value: "84/100", sub: "Across all programs", color: "#F59E0B", bg: "#FFFBEB" },
  { label: "Top Vendor Rating", value: "4.9 ★", sub: "Little Einsteins STEM Lab", color: "#EF4444", bg: "#FEF2F2" },
];

export function SAAnalytics() {
  return (
    <div className="p-6 space-y-6">
      {/* Analytics cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {analyticsCards.map((card) => (
          <div key={card.label} className="bg-white rounded-2xl p-4 border border-gray-100 hover:shadow-md transition-all">
            <p className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 700 }}>{card.value}</p>
            <p className="text-gray-500 mt-0.5 mb-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}>{card.label}</p>
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>{card.sub}</p>
            <div className="mt-2 h-1 rounded-full" style={{ background: card.bg }}>
              <div className="h-full w-2/3 rounded-full" style={{ background: card.color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Growth chart */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 className="text-[#14213D] mb-5" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Platform Growth Trends</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={growthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", fontFamily: "Inter", fontSize: "12px" }} />
            <Legend wrapperStyle={{ fontFamily: "Inter", fontSize: "12px" }} />
            <Line type="monotone" dataKey="bookings" stroke="#FFC107" strokeWidth={2.5} dot={false} name="Bookings" />
            <Line type="monotone" dataKey="parents" stroke="#14213D" strokeWidth={2.5} dot={false} name="New Parents" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Category Performance */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h3 className="text-[#14213D] mb-5" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Category Performance</h3>
          <div className="space-y-3">
            {categoryPerf.map((cat) => (
              <div key={cat.name} className="flex items-center gap-3">
                <div className="w-24 flex-shrink-0">
                  <p className="text-[#14213D] truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{cat.name}</p>
                </div>
                <div className="flex-1">
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-[#FFC107]" style={{ width: `${(cat.revenue / 187000) * 100}%` }} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0 w-24">
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>${(cat.revenue / 1000).toFixed(0)}K</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>{cat.rating} ★</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vendor Performance */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h3 className="text-[#14213D] mb-5" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Top Vendor Performance</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={vendorPerf} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} width={100} />
              <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", fontFamily: "Inter", fontSize: "12px" }} />
              <Bar dataKey="revenue" fill="#14213D" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Parent Engagement Donut */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 flex items-center gap-8">
        <div>
          <h3 className="text-[#14213D] mb-1" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Parent Engagement</h3>
          <p className="text-gray-400 mb-4" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Returning vs. new bookings</p>
          <div className="space-y-2">
            {engagementData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: item.color }} />
                <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{item.name}</span>
                <span className="ml-auto text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700 }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width={180} height={180}>
          <PieChart>
            <Pie data={engagementData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={4} dataKey="value">
              {engagementData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
