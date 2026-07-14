import { useState } from "react";
import { Search, Eye, Mail, Phone, MapPin, Baby, CalendarCheck, Filter, X } from "lucide-react";
import { Badge } from "../shared/Badge";
import { PARENTS } from "../../data/demoData";

interface Props {
  onView: (id: number) => void;
}

export function SAParents({ onView }: Props) {
  const [activeViewId, setActiveViewId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilter, setShowFilter] = useState(false);

  const filtered = PARENTS.filter(p =>
    (statusFilter === "All" || p.status === statusFilter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) ||
     p.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Parents", value: PARENTS.length,                              color: "#3B82F6" },
          { label: "Active",        value: PARENTS.filter(p => p.status === "Active").length, color: "#10B981" },
          { label: "Total Bookings",value: PARENTS.reduce((s, p) => s + p.bookings, 0), color: "#FFC107" },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
            <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "24px", fontWeight: 800, color: stat.color }}>{stat.value}</p>
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              placeholder="Search parents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-64"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
            />
          </div>

          {/* Status filter pills */}
          {["All", "Active", "Inactive"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-xl border transition-colors ${statusFilter === s ? "bg-[#FFC107] border-[#FFC107] text-[#14213D]" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"}`}
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
              {s}
            </button>
          ))}

          {/* Advanced filter dropdown */}
          <div className="relative">
            <button onClick={() => setShowFilter(!showFilter)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-colors ${showFilter ? "bg-[#14213D] text-white border-[#14213D]" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"}`}
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
              <Filter size={14} /> Filter
            </button>
            {showFilter && (
              <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl border border-gray-200 shadow-xl z-20 p-4"
                style={{ fontFamily: "Inter, sans-serif" }}>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[#14213D]" style={{ fontSize: "12px", fontWeight: 600 }}>Quick Filters</p>
                  <button onClick={() => setShowFilter(false)} className="text-gray-400 hover:text-gray-600"><X size={13} /></button>
                </div>
                <div className="space-y-2">
                  {[
                    { label: "With 2+ Children", action: () => { setSearch(""); setStatusFilter("All"); setShowFilter(false); } },
                    { label: "High Engagement (5+ bookings)", action: () => { setSearch(""); setStatusFilter("Active"); setShowFilter(false); } },
                    { label: "Recently Joined", action: () => { setSearch(""); setStatusFilter("All"); setShowFilter(false); } },
                  ].map(opt => (
                    <button key={opt.label} onClick={opt.action}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#FFF3CD] text-gray-600 hover:text-[#14213D] transition-colors"
                      style={{ fontSize: "12px" }}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{filtered.length} parents found</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["Parent", "Contact", "Location", "Children", "Bookings", "Status", "Joined", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((parent) => (
                <tr key={parent.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors cursor-pointer" onClick={() => onView(parent.id)}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#14213D] flex items-center justify-center flex-shrink-0">
                        <span style={{ fontSize: "12px", fontWeight: 700, color: "#FFC107" }}>{parent.avatar}</span>
                      </div>
                      <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{parent.name}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <Mail size={11} className="text-gray-400" />
                        <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{parent.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone size={11} className="text-gray-400" />
                        <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{parent.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-gray-400" />
                      <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{parent.location}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <Baby size={12} className="text-[#3B82F6]" />
                      <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{parent.children}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <CalendarCheck size={12} className="text-[#FFC107]" />
                      <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{parent.bookings}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant="success">{parent.status}</Badge>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{parent.joined}</span>
                  </td>
                  <td className="px-5 py-4" onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => {
                        setActiveViewId(parent.id);
                        onView(parent.id);
                      }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                        activeViewId === parent.id
                          ? "bg-[#B8860B] text-white"
                          : "bg-[#FFF3CD] text-[#856404] hover:bg-[#FFE082]"
                      }`}
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
                    >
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
  );
}
