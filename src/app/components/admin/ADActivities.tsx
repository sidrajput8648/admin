import { useState } from "react";
import { CheckCircle, XCircle, Edit2, Clock, Users, DollarSign, MapPin } from "lucide-react";
import { Badge } from "../shared/Badge";

const activities = [
  { id: 1, name: "Junior Robotics Camp", vendor: "Little Einsteins STEM Lab", price: 149, schedule: "Mon, Wed, Fri · 3:00 PM", capacity: 12, location: "Plano, TX", status: "Approved" },
  { id: 2, name: "Advanced Watercolor Techniques", vendor: "Creative Minds Art Studio", price: 79, schedule: "Sat · 10:00 AM", capacity: 8, location: "McKinney, TX", status: "Pending" },
  { id: 3, name: "Intro to Programming - Python", vendor: "Dallas Junior Robotics", price: 169, schedule: "Tue, Thu · 4:00 PM", capacity: 10, location: "Richardson, TX", status: "Pending" },
  { id: 4, name: "Junior Soccer League", vendor: "Lone Star Soccer Academy", price: 125, schedule: "Sat, Sun · 8:00 AM", capacity: 20, location: "Allen, TX", status: "Approved" },
  { id: 5, name: "Contemporary Dance", vendor: "Dallas Dance Academy", price: 99, schedule: "Wed, Fri · 5:00 PM", capacity: 14, location: "Dallas, TX", status: "Rejected" },
];

export function ADActivities() {
  const [selected, setSelected] = useState<typeof activities[0] | null>(null);

  return (
    <div className="p-6 space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Activity Approval Queue</h3>
          <p className="text-gray-400 mt-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
            {activities.filter(a => a.status === "Pending").length} activities pending your review
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["Activity", "Vendor", "Price", "Schedule", "Capacity", "Location", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activities.map((act) => (
                <tr key={act.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-5 py-4">
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{act.name}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{act.vendor}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <DollarSign size={11} className="text-emerald-500" />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600, color: "#14213D" }}>{act.price}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <Clock size={11} className="text-gray-400" />
                      <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{act.schedule}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <Users size={11} className="text-gray-400" />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500, color: "#14213D" }}>{act.capacity}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={11} className="text-gray-400" />
                      <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{act.location}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={act.status === "Approved" ? "success" : act.status === "Pending" ? "warning" : "danger"}>
                      {act.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    {act.status === "Pending" ? (
                      <div className="flex items-center gap-1.5">
                        <button className="p-2 rounded-lg hover:bg-emerald-50 text-gray-400 hover:text-emerald-600 transition-colors" title="Approve">
                          <CheckCircle size={14} />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-amber-50 text-gray-400 hover:text-amber-500 transition-colors" title="Request Edit">
                          <Edit2 size={14} />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors" title="Reject">
                          <XCircle size={14} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>—</span>
                    )}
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
