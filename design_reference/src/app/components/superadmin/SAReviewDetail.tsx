import { ArrowLeft, Star, User, Store, Activity, Calendar, CheckCircle, Flag } from "lucide-react";
import { REVIEWS } from "../../data/demoData";

interface Props {
  reviewId: number;
  onBack: () => void;
}

export function SAReviewDetail({ reviewId, onBack }: Props) {
  const review = REVIEWS.find(r => r.id === reviewId);
  if (!review) return null;

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(review.rating));

  return (
    <div className="p-6 space-y-6">
      {/* Back */}
      <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
        <ArrowLeft size={15} /> Back to Reviews
      </button>

      {/* Review Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#FFF3CD] flex items-center justify-center flex-shrink-0">
            <Star size={28} className="text-[#FFC107] fill-[#FFC107]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "32px", fontWeight: 900, color: "#14213D" }}>{review.rating}</p>
              <div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} className={i < Math.floor(review.rating) ? "text-[#FFC107] fill-[#FFC107]" : "text-gray-200"} />
                  ))}
                </div>
                <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>out of 5.0</p>
              </div>
              <span className="ml-2 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#065F46]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>
                {review.status}
              </span>
            </div>
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Submitted on {review.date}</p>
          </div>
        </div>
      </div>

      {/* Review Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Reviewed By",     value: review.parent,   icon: User,     color: "#3B82F6" },
          { label: "Vendor Reviewed", value: review.vendor,   icon: Store,    color: "#10B981" },
          { label: "Activity",        value: review.activity, icon: Activity, color: "#8B5CF6" },
        ].map(item => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: item.color + "20" }}>
                <Icon size={20} style={{ color: item.color }} />
              </div>
              <div>
                <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{item.label}</p>
                <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{item.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Review */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Full Review</h3>
        <div className="p-5 rounded-xl bg-[#F8F9FA] relative">
          <span className="absolute top-4 left-5 text-4xl text-[#FFC107] opacity-30">"</span>
          <p className="text-gray-700 relative z-10 pl-6" style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: "1.8" }}>
            {review.comment}
          </p>
          <span className="absolute bottom-4 right-5 text-4xl text-[#FFC107] opacity-30">"</span>
        </div>
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
          <div className="w-8 h-8 rounded-full bg-[#14213D] flex items-center justify-center">
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#FFC107" }}>
              {review.parent.split(" ").map(n => n[0]).join("")}
            </span>
          </div>
          <div>
            <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{review.parent}</p>
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{review.date}</p>
          </div>
        </div>
      </div>

      {/* Sentiment Analysis */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>AI Sentiment Analysis</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Sentiment",      value: "Very Positive", color: "#10B981", bg: "#ECFDF5" },
            { label: "Tone",           value: "Enthusiastic",  color: "#3B82F6", bg: "#EFF6FF" },
            { label: "Helpfulness",    value: "High",          color: "#8B5CF6", bg: "#EDE9FE" },
            { label: "Recommendation", value: "Likely",        color: "#FFC107", bg: "#FFF3CD" },
          ].map(item => (
            <div key={item.label} className="p-4 rounded-xl text-center" style={{ background: item.bg }}>
              <p className="text-gray-500 mb-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{item.label}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 700, color: item.color }}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Moderation Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Moderation Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button className="px-5 py-2.5 rounded-xl bg-[#ECFDF5] hover:bg-green-100 text-[#065F46] transition-colors flex items-center gap-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            <CheckCircle size={15} /> Approve Review
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            📧 Reply to Reviewer
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-[#FFFBEB] hover:bg-yellow-100 text-[#92400E] transition-colors flex items-center gap-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            <Flag size={15} /> Flag for Review
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            🗑 Remove Review
          </button>
        </div>
      </div>
    </div>
  );
}
