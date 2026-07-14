import { useState } from "react";
import { DollarSign, TrendingUp, Eye, CreditCard, Search, FileText } from "lucide-react";
import { PAYMENTS } from "../../data/demoData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { SAReports } from "./SAReports";

interface Props {
  onView: (id: string) => void;
}

const revenueByMonth = [
  { month: "Jan", revenue: 0   }, { month: "Feb", revenue: 0   }, { month: "Mar", revenue: 0   },
  { month: "Apr", revenue: 0   }, { month: "May", revenue: 60  }, { month: "Jun", revenue: 1415 },
];

export function SAPayments({ onView }: Props) {
  const [activeViewId, setActiveViewId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"list" | "reports">("list");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = PAYMENTS.filter(p =>
    (statusFilter === "All" || p.status === statusFilter) &&
    (p.parent.toLowerCase().includes(search.toLowerCase()) ||
     p.id.toLowerCase().includes(search.toLowerCase()) ||
     p.activity.toLowerCase().includes(search.toLowerCase()))
  );

  const totalRevenue = PAYMENTS.filter(p => p.status === "Paid").reduce((s, p) => s + p.amount, 0);
  const pendingAmount = PAYMENTS.filter(p => p.status === "Pending").reduce((s, p) => s + p.amount, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-2">
        <div className="flex gap-2 bg-gray-100 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab("list")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-150 ${
              activeTab === "list"
                ? "bg-white text-[#14213D] shadow-sm font-semibold"
                : "text-gray-500 hover:text-gray-700"
            }`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          >
            <CreditCard size={16} />
            Transaction History
          </button>
          <button
            onClick={() => setActiveTab("reports")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-150 ${
              activeTab === "reports"
                ? "bg-white text-[#14213D] shadow-sm font-semibold"
                : "text-gray-500 hover:text-gray-700"
            }`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          >
            <FileText size={16} />
            Report Generator
          </button>
        </div>
        <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
          Payment Reports
        </span>
      </div>

      {activeTab === "list" ? (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Total Revenue",  value: `$${totalRevenue}`,  icon: DollarSign,  color: "#10B981" },
              { label: "Pending Amount", value: `$${pendingAmount}`, icon: TrendingUp,  color: "#F59E0B" },
              { label: "Transactions",   value: PAYMENTS.length,      icon: CreditCard,  color: "#3B82F6" },
            ].map(stat => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: stat.color + "20" }}>
                    <Icon size={20} style={{ color: stat.color }} />
                  </div>
                  <div>
                    <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "22px", fontWeight: 800, color: "#14213D" }}>{stat.value}</p>
                    <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Revenue Chart */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Monthly Revenue (2024)</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={revenueByMonth} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", fontFamily: "Inter", fontSize: "12px" }} formatter={(v: number) => [`$${v}`, "Revenue"]} />
                <Bar dataKey="revenue" fill="#FFC107" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Filters */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  placeholder="Search payments..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-64"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
                />
              </div>
              {["All", "Paid", "Pending"].map(s => (
                <button key={s} onClick={() => setStatusFilter(s)}
                  className={`px-4 py-2 rounded-xl border transition-colors ${statusFilter === s ? "bg-[#FFC107] border-[#FFC107] text-[#14213D]" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"}`}
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{s}</button>
              ))}
            </div>
            <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{filtered.length} transactions</span>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F8F9FA]">
                    {["Payment ID", "Booking", "Parent", "Activity", "Amount", "Method", "Date", "Status", "Actions"].map(h => (
                      <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                      <td className="px-5 py-4"><span className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700 }}>{p.id}</span></td>
                      <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{p.booking}</span></td>
                      <td className="px-5 py-4"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>{p.parent}</span></td>
                      <td className="px-5 py-4"><span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{p.activity}</span></td>
                      <td className="px-5 py-4"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700 }}>${p.amount}</span></td>
                      <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{p.method}</span></td>
                      <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{p.date}</span></td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${p.status === "Paid" ? "bg-[#ECFDF5] text-[#065F46]" : "bg-[#FFFBEB] text-[#92400E]"}`} style={{ fontFamily: "Inter, sans-serif" }}>
                          {p.status}
                        </span>
                      </td>
                       <td className="px-5 py-4">
                        <button onClick={() => {
                          setActiveViewId(p.id);
                          onView(p.id);
                        }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                            activeViewId === p.id
                              ? "bg-[#B8860B] text-white"
                              : "bg-[#FFF3CD] text-[#856404] hover:bg-[#FFE082]"
                          }`}
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
                          <Eye size={13} /> View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <SAReports />
      )}
    </div>
  );
}
