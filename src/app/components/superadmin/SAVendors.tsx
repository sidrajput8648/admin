import { useState } from "react";
import { Search, Star, MapPin, CheckCircle, Eye } from "lucide-react";
import { Badge } from "../shared/Badge";
import { VENDORS } from "../../data/demoData";

interface Props {
  onView: (id: number) => void;
}

export function SAVendors({ onView }: Props) {
  const [activeViewId, setActiveViewId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = VENDORS.filter(v =>
    (statusFilter === "All" || v.status === statusFilter) &&
    (v.name.toLowerCase().includes(search.toLowerCase()) || v.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Vendors",  value: VENDORS.length,                                  color: "#10B981" },
          { label: "Verified",       value: VENDORS.filter(v => v.status === "Verified").length, color: "#3B82F6" },
          { label: "Total Revenue",  value: "$116K",                                          color: "#FFC107" },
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
              placeholder="Search vendors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-64"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
            />
          </div>
          {["All", "Verified", "Pending"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-xl border transition-colors ${statusFilter === s ? "bg-[#FFC107] border-[#FFC107] text-[#14213D]" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"}`}
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
            >
              {s}
            </button>
          ))}
        </div>
        <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{filtered.length} vendors</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["Vendor", "Category", "Location", "Rating", "Revenue", "Bookings", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((vendor) => (
                <tr key={vendor.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#14213D] flex items-center justify-center flex-shrink-0">
                        <span style={{ fontSize: "12px", fontWeight: 700, color: "#FFC107" }}>{vendor.avatar}</span>
                      </div>
                      <div>
                        <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{vendor.name}</p>
                        <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{vendor.owner}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#FFF3CD] text-[#856404]" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}>{vendor.category}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-gray-400" />
                      <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{vendor.location}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <Star size={13} className="text-[#FFC107] fill-[#FFC107]" />
                      <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{vendor.rating}</span>
                      <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>({vendor.reviews})</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-[#10B981]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{vendor.revenue}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{vendor.bookings}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle size={13} className="text-[#10B981]" />
                      <Badge variant="success">{vendor.status}</Badge>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => {
                        setActiveViewId(vendor.id);
                        onView(vendor.id);
                      }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                        activeViewId === vendor.id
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
