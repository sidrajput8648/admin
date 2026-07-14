import { useState } from "react";
import { Send, Bell, Store, CalendarCheck, DollarSign } from "lucide-react";
import { Badge } from "../shared/Badge";

const alerts = [
  { type: "Vendor", title: "New vendor application received", detail: "Creative Minds Art Studio — Arts & Crafts", time: "Today, 9:30 AM", icon: Store, variant: "warning" as const },
  { type: "Booking", title: "Booking cancellation", detail: "BK-2844 cancelled by Aisha Patel", time: "Jun 14, 2024 · 3:10 PM", icon: CalendarCheck, variant: "danger" as const },
  { type: "Payment", title: "Refund request submitted", detail: "TXN-9819 · $125.00 — Aisha Patel", time: "Jun 14, 2024 · 3:12 PM", icon: DollarSign, variant: "warning" as const },
  { type: "Vendor", title: "Vendor documents updated", detail: "Dallas Junior Robotics submitted license", time: "Jun 13, 2024 · 2:45 PM", icon: Store, variant: "info" as const },
];

export function ADNotifications() {
  const [msg, setMsg] = useState("");
  const [target, setTarget] = useState("All Vendors");

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Send notification */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-5" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Send Notification</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-[#14213D] mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>Send To</label>
              <div className="flex gap-2">
                {["All Vendors", "Vendors in My Area", "Specific Vendor"].map((t) => (
                  <button key={t} onClick={() => setTarget(t)}
                    className={`px-3 py-2 rounded-xl border text-xs transition-colors ${target === t ? "bg-[#FFC107] border-[#FFC107] text-[#14213D]" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                    style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[#14213D] mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>Message</label>
              <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} placeholder="Write your message..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] resize-none"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
            </div>
            <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}>
              <Send size={15} /> Send Notification
            </button>
          </div>
        </div>

        {/* Recent alerts */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-5" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Recent Alerts</h3>
          <div className="space-y-3">
            {alerts.map((alert, i) => {
              const Icon = alert.icon;
              return (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#F8F9FA]">
                  <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Icon size={15} className="text-[#FFC107]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{alert.title}</p>
                      <Badge variant={alert.variant}>{alert.type}</Badge>
                    </div>
                    <p className="text-gray-500 mt-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{alert.detail}</p>
                    <p className="text-gray-400 mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{alert.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
