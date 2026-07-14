import { useState } from "react";
import { Search, Plus, Edit2, Clock, Users, DollarSign, MapPin } from "lucide-react";
import { Badge } from "../shared/Badge";

interface SAActivitiesProps {
  onAddActivity?: () => void;
}

const activities = [
  { id: 1, name: "Junior Robotics Camp", vendor: "Little Einsteins STEM Lab", category: "STEM & Robotics", price: 149, schedule: "Mon, Wed, Fri · 3:00 PM", capacity: 12, enrolled: 10, status: "Active" },
  { id: 2, name: "Ballet Fundamentals", vendor: "Dallas Dance Academy", category: "Dance", price: 89, schedule: "Tue, Thu · 4:30 PM", capacity: 15, enrolled: 15, status: "Full" },
  { id: 3, name: "Young Coders Python", vendor: "TechKids Dallas", category: "STEM & Robotics", price: 179, schedule: "Sat · 9:00 AM", capacity: 8, enrolled: 5, status: "Active" },
  { id: 4, name: "Watercolor Workshop", vendor: "Creative Minds Art Studio", category: "Arts & Crafts", price: 69, schedule: "Sun · 10:00 AM", capacity: 10, enrolled: 7, status: "Active" },
  { id: 5, name: "Junior Soccer League", vendor: "Lone Star Soccer Academy", category: "Sports", price: 125, schedule: "Sat, Sun · 8:00 AM", capacity: 20, enrolled: 18, status: "Active" },
  { id: 6, name: "Piano for Beginners", vendor: "Harmony Music School", category: "Music", price: 95, schedule: "Mon, Wed · 5:00 PM", capacity: 6, enrolled: 0, status: "Suspended" },
  { id: 7, name: "Spanish for Kids", vendor: "Dallas Language Center", category: "Language Learning", price: 79, schedule: "Tue, Thu · 3:30 PM", capacity: 10, enrolled: 8, status: "Active" },
];

export function SAActivities({ onAddActivity }: SAActivitiesProps) {
  const [search, setSearch] = useState("");

  const filtered = activities.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.vendor.toLowerCase().includes(search.toLowerCase()) ||
    a.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search activities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-72"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          />
        </div>
        <button onClick={() => onAddActivity?.()} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors shadow-sm"
          style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
          <Plus size={16} /> Add Activity
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["Activity", "Vendor", "Category", "Price", "Schedule", "Capacity", "Status", ""].map((h) => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((act) => (
                <tr key={act.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-5 py-4">
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{act.name}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{act.vendor}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 rounded-lg bg-[#FFF3CD] text-[#856404]"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}>
                      {act.category}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <DollarSign size={12} className="text-emerald-500" />
                      <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{act.price}</span>
                      <span className="text-gray-400" style={{ fontSize: "11px" }}>/mo</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <Clock size={11} className="text-gray-400" />
                      <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{act.schedule}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <Users size={11} className="text-gray-400" />
                        <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>
                          {act.enrolled}/{act.capacity}
                        </span>
                      </div>
                      <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{
                          width: `${(act.enrolled / act.capacity) * 100}%`,
                          background: act.enrolled === act.capacity ? "#EF4444" : "#FFC107"
                        }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={act.status === "Active" ? "success" : act.status === "Full" ? "info" : "danger"}>
                      {act.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <button className="p-2 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
                      <Edit2 size={14} />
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
