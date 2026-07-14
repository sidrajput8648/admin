import { useState } from "react";
import { Search, Star, Activity, Brain, Eye } from "lucide-react";
import { CHILDREN } from "../../data/demoData";

interface Props {
  onView: (id: number) => void;
}

function ScoreBar({ score }: { score: number }) {
  const color = score >= 90 ? "#10B981" : score >= 75 ? "#FFC107" : "#F59E0B";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${score}%`, background: color }} />
      </div>
      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600, color }}>{score}</span>
    </div>
  );
}

export function SAChildren({ onView }: Props) {
  const [activeViewId, setActiveViewId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const filtered = CHILDREN.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.parent.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Children",    value: CHILDREN.length,                                                   color: "#8B5CF6" },
          { label: "Avg Overall Score", value: Math.round(CHILDREN.reduce((s, c) => s + c.overallScore, 0) / CHILDREN.length), color: "#FFC107" },
          { label: "Interests Tracked", value: [...new Set(CHILDREN.flatMap(c => c.interests))].length,           color: "#10B981" },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
            <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "24px", fontWeight: 800, color: stat.color }}>{stat.value}</p>
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search children or parents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-72"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          />
        </div>
        <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{filtered.length} profiles</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((child) => (
          <div key={child.id} onClick={() => onView(child.id)} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFC107] to-[#F7B500] flex items-center justify-center">
                  <span style={{ fontSize: "14px", fontWeight: 700, color: "#14213D" }}>{child.avatar}</span>
                </div>
                <div>
                  <p className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 700 }}>{child.name}</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Age {child.age} · {child.grade}</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{child.parent}</p>
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#F8F9FA] flex flex-col items-center justify-center">
                <Star size={12} className="text-[#FFC107]" />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, color: "#14213D" }}>{child.overallScore}</span>
              </div>
            </div>

            <div className="mb-3">
              <p className="text-gray-400 mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Interests
              </p>
              <div className="flex flex-wrap gap-1.5">
                {child.interests.map((interest) => (
                  <span key={interest} className="px-2.5 py-0.5 rounded-full bg-[#FFF3CD] text-[#856404] border border-[#FFC107]/20"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}>
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-start gap-2">
                <Brain size={12} className="text-[#8B5CF6] mt-0.5 flex-shrink-0" />
                <p className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{child.goals}</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}>Growth Score</span>
              </div>
              <ScoreBar score={child.overallScore} />
            </div>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Activity size={12} className="text-[#FFC107]" />
                <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
                  <strong className="text-[#14213D]">{child.activities}</strong> activities
                </span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveViewId(child.id);
                  onView(child.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                  activeViewId === child.id
                    ? "bg-[#B8860B] text-white"
                    : "bg-[#FFF3CD] text-[#856404] hover:bg-[#FFE082]"
                }`}
                style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
              >
                <Eye size={13} /> View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
