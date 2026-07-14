import { useState } from "react";
import { Users, Baby } from "lucide-react";
import { SAParents } from "./SAParents";
import { SAChildren } from "./SAChildren";

interface Props {
  onViewParent: (id: number) => void;
  onViewChild: (id: number) => void;
  initialTab?: "parents" | "children";
}

export function SAUsers({ onViewParent, onViewChild, initialTab }: Props) {
  const [activeTab, setActiveTab] = useState<"parents" | "children">(initialTab ?? "parents");

  return (
    <div className="p-6 space-y-6">
      {/* Tab bar header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-2">
        <div className="flex gap-2 bg-gray-100 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab("parents")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-150 ${
              activeTab === "parents"
                ? "bg-white text-[#14213D] shadow-sm font-semibold"
                : "text-gray-500 hover:text-gray-700"
            }`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          >
            <Users size={16} />
            Parents Directory
          </button>
          <button
            onClick={() => setActiveTab("children")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-150 ${
              activeTab === "children"
                ? "bg-white text-[#14213D] shadow-sm font-semibold"
                : "text-gray-500 hover:text-gray-700"
            }`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          >
            <Baby size={16} />
            Children Directory
          </button>
        </div>
        <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
          User Management
        </span>
      </div>

      {/* Main active sub-component */}
      <div>
        {activeTab === "parents" ? (
          <SAParents onView={onViewParent} />
        ) : (
          <SAChildren onView={onViewChild} />
        )}
      </div>
    </div>
  );
}
