import { useState } from "react";
import { Star, Eye, Search } from "lucide-react";
import { REVIEWS } from "../../data/demoData";

interface Props {
  onView: (id: number) => void;
}

export function SAReviews({ onView }: Props) {
  const [activeViewId, setActiveViewId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const filtered = REVIEWS.filter(r =>
    r.parent.toLowerCase().includes(search.toLowerCase()) ||
    r.vendor.toLowerCase().includes(search.toLowerCase()) ||
    r.activity.toLowerCase().includes(search.toLowerCase())
  );

  const avgRating = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1);

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Reviews",   value: REVIEWS.length,  color: "#FFC107" },
          { label: "Average Rating",  value: avgRating,       color: "#14213D" },
          { label: "Published",       value: REVIEWS.filter(r => r.status === "Published").length, color: "#10B981" },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
            <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "26px", fontWeight: 800, color: stat.color }}>{stat.value}</p>
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search reviews..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-72"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          />
        </div>
        <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{filtered.length} reviews</span>
      </div>

      {/* Reviews Cards */}
      <div className="space-y-4">
        {filtered.map((review) => (
          <div key={review.id} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-sm transition-all">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 rounded-2xl bg-[#14213D] flex items-center justify-center flex-shrink-0">
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "#FFC107" }}>
                    {review.parent.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 600 }}>{review.parent}</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={13} className={i < Math.floor(review.rating) ? "text-[#FFC107] fill-[#FFC107]" : "text-gray-200"} />
                      ))}
                      <span className="text-[#14213D] ml-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700 }}>{review.rating}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46]" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}>{review.status}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3CD] text-[#856404]" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}>{review.vendor}</span>
                    <span className="text-gray-300">·</span>
                    <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{review.activity}</span>
                  </div>
                  <p className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: "1.6" }}>
                    {review.comment}
                  </p>
                  <p className="text-gray-400 mt-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{review.date}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setActiveViewId(review.id);
                  onView(review.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors flex-shrink-0 ${
                  activeViewId === review.id
                    ? "bg-[#B8860B] text-white"
                    : "bg-[#FFF3CD] text-[#856404] hover:bg-[#FFE082]"
                }`}
                style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
              >
                <Eye size={13} /> View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
