import { useState } from "react";
import { Search, Eye, Filter } from "lucide-react";
import { Badge } from "../shared/Badge";

const bookings = [
  { id: "BK-2847", parent: "Sarah Johnson", child: "Emma Johnson", activity: "Junior Robotics Camp", vendor: "Little Einsteins STEM Lab", date: "Jun 15, 2024", time: "3:00 PM", status: "Confirmed" },
  { id: "BK-2846", parent: "Michael Chen", child: "Noah Chen", activity: "Young Coders Python", vendor: "TechKids Dallas", date: "Jun 15, 2024", time: "9:00 AM", status: "Confirmed" },
  { id: "BK-2845", parent: "Emily Rodriguez", child: "Sofia Rodriguez", activity: "Ballet Fundamentals", vendor: "Dallas Dance Academy", date: "Jun 14, 2024", time: "4:30 PM", status: "Completed" },
  { id: "BK-2844", parent: "Aisha Patel", child: "Aiden Patel", activity: "Junior Soccer League", vendor: "Lone Star Soccer Academy", date: "Jun 14, 2024", time: "8:00 AM", status: "Cancelled" },
  { id: "BK-2843", parent: "Sarah Johnson", child: "Lucas Johnson", activity: "Watercolor Workshop", vendor: "Creative Minds Art Studio", date: "Jun 13, 2024", time: "10:00 AM", status: "Pending" },
];

export function ADBookings() {
  const [activeViewId, setActiveViewId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = bookings.filter(b =>
    b.id.toLowerCase().includes(search.toLowerCase()) ||
    b.parent.toLowerCase().includes(search.toLowerCase()) ||
    b.activity.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input placeholder="Search bookings..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#FFC107] w-72"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
          <Filter size={14} /> Filter
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["Booking ID", "Parent", "Child", "Activity", "Vendor", "Date", "Time", "Status", ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-4 py-3.5">
                    <span className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700 }}>{b.id}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{b.parent}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.child}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{b.activity}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.vendor}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.date}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.time}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge variant={b.status === "Confirmed" || b.status === "Completed" ? "success" : b.status === "Pending" ? "warning" : "danger"}>
                      {b.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5">
                    <button 
                      onClick={() => setActiveViewId(b.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        activeViewId === b.id
                          ? "bg-[#B8860B] text-white"
                          : "bg-[#FFF3CD] text-[#856404] hover:bg-[#FFE082]"
                      }`}
                    >
                      <Eye size={14} />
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
