import { useState } from "react";
import { ShieldCheck, Phone, Mail, MapPin, Clock, Edit2, Key, Smartphone, LogOut } from "lucide-react";
import { Badge } from "../shared/Badge";
import { toast } from "../shared/Toast";

const activityTimeline = [
  { action: "Approved vendor: TechKids Dallas", time: "Jun 15, 2024 · 9:45 AM" },
  { action: "Sent platform notification to all users", time: "Jun 14, 2024 · 2:30 PM" },
  { action: "Updated payment gateway settings", time: "Jun 13, 2024 · 11:15 AM" },
  { action: "Added new admin: Priya Patel", time: "Jun 10, 2024 · 3:00 PM" },
  { action: "Generated monthly revenue report", time: "Jun 1, 2024 · 9:00 AM" },
];

interface SAProfileProps {
  onLogout: () => void;
}

export function SAProfile({ onLogout }: SAProfileProps) {
  const [editing, setEditing] = useState(false);

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {/* Profile card */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="h-24 bg-[#14213D] relative">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(rgba(255,193,7,0.1) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        </div>
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-8 mb-4">
            <div className="w-20 h-20 rounded-2xl bg-[#FFC107] border-4 border-white flex items-center justify-center shadow-lg">
              <span style={{ fontSize: "24px", fontWeight: 800, color: "#14213D" }}>SA</span>
            </div>
            <button onClick={() => setEditing(!editing)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>
              <Edit2 size={13} /> {editing ? "Cancel" : "Edit Profile"}
            </button>
          </div>
          <div className="flex items-start gap-3">
            <div>
              <h2 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "22px", fontWeight: 700 }}>Alex Morgan</h2>
              <div className="flex items-center gap-2 mt-1">
                <ShieldCheck size={14} className="text-[#FFC107]" />
                <Badge variant="primary">Super Admin</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Personal info */}
        <div className="xl:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Personal Information</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "First Name", value: "Alex" },
                { label: "Last Name", value: "Morgan" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-gray-400 mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{f.label}</label>
                  <input defaultValue={f.value} disabled={!editing}
                    className={`w-full px-4 py-2.5 rounded-xl border ${editing ? "border-gray-200 bg-[#F8F9FA] focus:border-[#FFC107]" : "border-transparent bg-[#F8F9FA]"} outline-none text-[#14213D]`}
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Contact Information</h3>
            <div className="space-y-3">
              {[
                { label: "Email Address", value: "superadmin@admin.com", icon: Mail },
                { label: "Phone Number", value: "(214) 555-0100", icon: Phone },
                { label: "Location", value: "Dallas, Texas, USA", icon: MapPin },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FA]">
                    <Icon size={14} className="text-[#FFC107] flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{item.label}</p>
                      <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Security</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#F8F9FA]">
                <div className="flex items-center gap-3">
                  <Key size={14} className="text-gray-400" />
                  <div>
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>Password</p>
                    <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>Last changed 30 days ago</p>
                  </div>
                </div>
                <button
                    onClick={() => toast("info", "Password change email sent to your inbox.")}
                    className="px-3 py-1.5 rounded-lg bg-[#FFF3CD] text-[#856404] hover:bg-[#FFF0B3] transition-colors"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>Change</button>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#F8F9FA]">
                <div className="flex items-center gap-3">
                  <Smartphone size={14} className="text-emerald-500" />
                  <div>
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>Two-Factor Authentication</p>
                    <p className="text-emerald-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>✓ Enabled</p>
                  </div>
                </div>
                <button
                    onClick={() => toast("success", "Two-Factor Authentication settings opened.")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>Manage</button>
              </div>
            </div>
          </div>

          {editing && (
            <button className="w-full py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] shadow-sm transition-colors"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}
              onClick={() => { setEditing(false); toast("success", "Profile updated successfully!"); }}>
              Save Changes
            </button>
          )}
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Activity timeline */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Activity Timeline</h3>
            <div className="space-y-3">
              {activityTimeline.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#FFC107] mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{item.action}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Clock size={10} className="text-gray-400" />
                      <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>{item.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Logout */}
          <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-red-200 text-red-500 hover:bg-red-50 transition-colors"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
