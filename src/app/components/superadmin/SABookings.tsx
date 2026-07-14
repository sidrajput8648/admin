import { useState } from "react";
import { Search, Eye, CalendarCheck, Users, DollarSign, ChevronDown, Tag } from "lucide-react";
import { Badge } from "../shared/Badge";
import { BOOKINGS } from "../../data/demoData";

interface Props {
  onView: (id: string) => void;
}

const ALL_CATEGORIES = [
  "All",
  "STEM & Robotics",
  "Sports",
  "Music",
  "Dance",
  "Arts & Crafts",
  "Camps",
  "Tutoring",
  "Language Learning",
  "Daycare",
  "Special Needs Programs",
];

const CATEGORY_ICONS: Record<string, string> = {
  "STEM & Robotics":       "🤖",
  "Sports":                "⚽",
  "Music":                 "🎵",
  "Dance":                 "💃",
  "Arts & Crafts":         "🎨",
  "Camps":                 "⛺",
  "Tutoring":              "📚",
  "Language Learning":     "🌍",
  "Daycare":               "🏡",
  "Special Needs Programs":"💛",
};

const CATEGORY_COLORS: Record<string, { bg: string; text: string; badge: string }> = {
  "STEM & Robotics":       { bg: "#FFF3CD", text: "#856404",  badge: "#FFC107" },
  "Sports":                { bg: "#E8EAEF", text: "#14213D",  badge: "#14213D" },
  "Music":                 { bg: "#ECFDF5", text: "#065F46",  badge: "#10B981" },
  "Dance":                 { bg: "#EFF6FF", text: "#1D4ED8",  badge: "#3B82F6" },
  "Arts & Crafts":         { bg: "#EDE9FE", text: "#5B21B6",  badge: "#8B5CF6" },
  "Camps":                 { bg: "#FFFBEB", text: "#92400E",  badge: "#F59E0B" },
  "Tutoring":              { bg: "#FEF2F2", text: "#991B1B",  badge: "#EF4444" },
  "Language Learning":     { bg: "#ECFEFF", text: "#155E75",  badge: "#06B6D4" },
  "Daycare":               { bg: "#F0FDF4", text: "#166534",  badge: "#84CC16" },
  "Special Needs Programs":{ bg: "#FFF7ED", text: "#9A3412",  badge: "#F97316" },
};

export function SABookings({ onView }: Props) {
  const [activeViewId, setActiveViewId] = useState<string | null>(null);
  const [search, setSearch]               = useState("");
  const [statusFilter, setStatusFilter]   = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showCatDropdown, setShowCatDropdown] = useState(false);
  const [viewMode, setViewMode]           = useState<"table" | "category">("table");

  const filtered = BOOKINGS.filter(b =>
    (statusFilter === "All" || b.status === statusFilter) &&
    (categoryFilter === "All" || b.category === categoryFilter) &&
    (b.parent.toLowerCase().includes(search.toLowerCase()) ||
     b.activity.toLowerCase().includes(search.toLowerCase()) ||
     b.id.toLowerCase().includes(search.toLowerCase()) ||
     b.category.toLowerCase().includes(search.toLowerCase()))
  );

  const totalValue = filtered.reduce((s, b) => s + b.amount, 0);

  // Group for category view
  const byCategory = ALL_CATEGORIES.filter(c => c !== "All").map(cat => ({
    cat,
    items: filtered.filter(b => b.category === cat),
  })).filter(g => g.items.length > 0);

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Bookings", value: BOOKINGS.length,                                       icon: CalendarCheck, color: "#3B82F6" },
          { label: "Confirmed",      value: BOOKINGS.filter(b => b.status === "Confirmed").length, icon: Users,         color: "#10B981" },
          { label: "Total Value",    value: `$${BOOKINGS.reduce((s, b) => s + b.amount, 0)}`,      icon: DollarSign,    color: "#FFC107" },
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

      {/* Category Pills Overview */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4">
        <p className="text-gray-400 mb-3" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Bookings by Category
        </p>
        <div className="flex flex-wrap gap-2">
          {ALL_CATEGORIES.filter(c => c !== "All").map(cat => {
            const count = BOOKINGS.filter(b => b.category === cat).length;
            const colr = CATEGORY_COLORS[cat] ?? { bg: "#F8F9FA", text: "#6B7280", badge: "#9CA3AF" };
            return (
              <button
                key={cat}
                onClick={() => { setCategoryFilter(cat); setViewMode("category"); }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all hover:-translate-y-0.5"
                style={{
                  background: categoryFilter === cat ? colr.badge : colr.bg,
                  borderColor: colr.badge + "50",
                  color: categoryFilter === cat ? "#fff" : colr.text,
                }}
              >
                <span style={{ fontSize: "13px" }}>{CATEGORY_ICONS[cat]}</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{cat}</span>
                {count > 0 && (
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: categoryFilter === cat ? "rgba(255,255,255,0.3)" : colr.badge + "30", color: categoryFilter === cat ? "#fff" : colr.text }}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
          {categoryFilter !== "All" && (
            <button onClick={() => { setCategoryFilter("All"); setViewMode("table"); }}
              className="px-3 py-1.5 rounded-full border border-gray-200 text-gray-500 hover:bg-gray-100 transition-colors"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
              ✕ Clear
            </button>
          )}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              placeholder="Search bookings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-56"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
            />
          </div>

          {/* Category Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowCatDropdown(!showCatDropdown)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
            >
              <Tag size={14} />
              {categoryFilter === "All" ? "Filter by Category" : categoryFilter}
              <ChevronDown size={14} className={`transition-transform ${showCatDropdown ? "rotate-180" : ""}`} />
            </button>
            {showCatDropdown && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl border border-gray-200 shadow-xl z-20 py-1 overflow-hidden">
                {ALL_CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setCategoryFilter(cat); setShowCatDropdown(false); setViewMode(cat === "All" ? "table" : "category"); }}
                    className={`w-full text-left flex items-center gap-3 px-4 py-2.5 hover:bg-[#F8F9FA] transition-colors ${categoryFilter === cat ? "bg-[#FFF3CD]" : ""}`}
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#14213D" }}
                  >
                    {cat !== "All" && <span>{CATEGORY_ICONS[cat]}</span>}
                    <span>{cat}</span>
                    {cat !== "All" && (
                      <span className="ml-auto text-gray-400" style={{ fontSize: "11px" }}>
                        {BOOKINGS.filter(b => b.category === cat).length} bookings
                      </span>
                    )}
                    {categoryFilter === cat && <span className="text-[#FFC107] ml-auto">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Status filter */}
          {["All", "Confirmed", "Pending", "Completed"].map(s => (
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

        <div className="flex items-center gap-3">
          <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{filtered.length} bookings · ${totalValue}</span>
          <div className="flex rounded-xl border border-gray-200 overflow-hidden">
            {(["table","category"] as const).map(mode => (
              <button key={mode} onClick={() => setViewMode(mode)}
                className={`px-3 py-2 text-xs font-medium transition-colors ${viewMode === mode ? "bg-[#FFC107] text-[#14213D]" : "bg-white text-gray-500 hover:bg-gray-50"}`}
                style={{ fontFamily: "Inter, sans-serif" }}>
                {mode === "table" ? "Table" : "Category"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CATEGORY VIEW */}
      {viewMode === "category" && (
        <div className="space-y-5">
          {byCategory.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
              <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "14px" }}>No bookings found for this filter.</p>
            </div>
          ) : byCategory.map(({ cat, items }) => {
            const colr = CATEGORY_COLORS[cat] ?? { bg: "#F8F9FA", text: "#6B7280", badge: "#9CA3AF" };
            return (
              <div key={cat} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                {/* Category Header */}
                <div className="px-5 py-3.5 flex items-center gap-3 border-b border-gray-100"
                  style={{ background: `linear-gradient(90deg, ${colr.bg}, white)` }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: colr.badge + "25" }}>
                    <span style={{ fontSize: "18px" }}>{CATEGORY_ICONS[cat]}</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 700, color: "#14213D" }}>{cat}</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: colr.text }}>{items.length} booking{items.length !== 1 ? "s" : ""}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <span style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 700, color: "#14213D" }}>
                      ${items.reduce((s, b) => s + b.amount, 0)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold" style={{ background: colr.badge, color: colr.bg }}>
                      total
                    </span>
                  </div>
                </div>

                {/* Bookings table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#F8F9FA]">
                        {["ID", "Parent", "Child", "Activity", "Vendor", "Amount", "Date", "Status", "Actions"].map(h => (
                          <th key={h} className="px-4 py-2.5 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {items.map(b => (
                        <tr key={b.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                          <td className="px-4 py-3.5"><span className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700 }}>{b.id}</span></td>
                          <td className="px-4 py-3.5"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{b.parent}</span></td>
                          <td className="px-4 py-3.5"><span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.child}</span></td>
                          <td className="px-4 py-3.5"><span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.activity}</span></td>
                          <td className="px-4 py-3.5"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{b.vendor}</span></td>
                          <td className="px-4 py-3.5"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700 }}>${b.amount}</span></td>
                          <td className="px-4 py-3.5"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{b.date}</span></td>
                          <td className="px-4 py-3.5">
                            <Badge variant={b.status === "Confirmed" ? "success" : b.status === "Pending" ? "warning" : "info"}>{b.status}</Badge>
                          </td>
                           <td className="px-4 py-3.5">
                            <button onClick={() => {
                              setActiveViewId(b.id);
                              onView(b.id);
                            }}
                              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-colors ${
                                activeViewId === b.id
                                  ? "bg-[#B8860B] text-white"
                                  : "bg-[#FFF3CD] text-[#856404] hover:bg-[#FFE082]"
                              }`}
                              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}>
                              <Eye size={12} /> View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TABLE VIEW */}
      {viewMode === "table" && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F8F9FA]">
                  {["Booking ID", "Parent", "Child", "Activity", "Category", "Vendor", "Amount", "Date", "Status", "Actions"].map(h => (
                    <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(b => {
                  const colr = CATEGORY_COLORS[b.category] ?? { bg: "#F8F9FA", text: "#6B7280", badge: "#9CA3AF" };
                  return (
                    <tr key={b.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                      <td className="px-5 py-4">
                        <span className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700 }}>{b.id}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>{b.parent}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.child}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.activity}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full w-fit" style={{ background: colr.bg, fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500, color: colr.text }}>
                          <span>{CATEGORY_ICONS[b.category]}</span>{b.category}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.vendor}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700 }}>${b.amount}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.date}</span>
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={b.status === "Confirmed" ? "success" : b.status === "Pending" ? "warning" : "info"}>{b.status}</Badge>
                      </td>
                       <td className="px-5 py-4">
                        <button
                          onClick={() => {
                            setActiveViewId(b.id);
                            onView(b.id);
                          }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                            activeViewId === b.id
                              ? "bg-[#B8860B] text-white"
                              : "bg-[#FFF3CD] text-[#856404] hover:bg-[#FFE082]"
                          }`}
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
                        >
                          <Eye size={13} /> View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
