import { useState } from "react";
import { Star, CheckCircle, EyeOff, Eye } from "lucide-react";
import { Badge } from "../shared/Badge";

const reviews = [
  { id: 1, parent: "Sarah Johnson", activity: "Junior Robotics Camp", vendor: "Little Einsteins STEM Lab", rating: 5, comment: "Emma absolutely loves it! The instructors are amazing and so patient with the kids.", date: "Jun 14, 2024", status: "Approved" },
  { id: 2, parent: "Anonymous", activity: "Ballet Fundamentals", vendor: "Dallas Dance Academy", rating: 3, comment: "The class is okay but could be better organized. Timing issues on several occasions.", date: "Jun 12, 2024", status: "Pending" },
  { id: 3, parent: "James Wilson", activity: "Piano for Beginners", vendor: "Harmony Music School", rating: 2, comment: "Very disappointed. The teacher was often late and materials were outdated.", date: "Jun 10, 2024", status: "Pending" },
  { id: 4, parent: "Emily Rodriguez", activity: "Junior Soccer League", vendor: "Lone Star Soccer Academy", rating: 4, comment: "Great experience overall. Sofia loves her teammates and the coach is very encouraging.", date: "Jun 11, 2024", status: "Approved" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex">
      {[1,2,3,4,5].map(s => (
        <Star key={s} size={12} className={s <= rating ? "text-[#FFC107] fill-[#FFC107]" : "text-gray-200 fill-gray-200"} />
      ))}
    </div>
  );
}

export function ADReviews() {
  const [filter, setFilter] = useState("All");

  const filtered = reviews.filter(r => filter === "All" || r.status === filter);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        {["All", "Approved", "Pending", "Hidden"].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl border transition-colors ${filter === s ? "bg-[#FFC107] border-[#FFC107] text-[#14213D]" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"}`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
            {s}
          </button>
        ))}
        <span className="ml-auto text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
          {reviews.filter(r => r.status === "Pending").length} pending moderation
        </span>
      </div>

      <div className="space-y-4">
        {filtered.map((review) => (
          <div key={review.id} className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#14213D] flex items-center justify-center">
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#FFC107" }}>{review.parent[0]}</span>
                  </div>
                  <div>
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{review.parent}</p>
                    <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{review.date}</p>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
                <p className="text-gray-500 mb-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
                  {review.activity} · <span className="text-[#FFC107]">{review.vendor}</span>
                </p>
                <p className="text-gray-700" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{review.comment}</p>
              </div>
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <Badge variant={review.status === "Approved" ? "success" : review.status === "Pending" ? "warning" : "neutral"}>
                  {review.status}
                </Badge>
                <div className="flex gap-1">
                  {review.status === "Pending" && (
                    <button className="p-2 rounded-lg hover:bg-emerald-50 text-gray-400 hover:text-emerald-600 transition-colors">
                      <CheckCircle size={14} />
                    </button>
                  )}
                  <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                    {review.status === "Hidden" ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
