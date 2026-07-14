import { useState } from "react";
import { Shield, Phone, Mail, MapPin, Clock, Edit2, Key, LogOut } from "lucide-react";
import { Badge } from "../shared/Badge";

const timeline = [
  { action: "Approved vendor: Little Einsteins STEM Lab", time: "Jun 15, 2024 · 9:02 AM" },
  { action: "Moderated 2 reviews for Dallas Dance Academy", time: "Jun 14, 2024 · 2:15 PM" },
  { action: "Updated booking BK-2844 status to Cancelled", time: "Jun 13, 2024 · 2:44 PM" },
  { action: "Sent vendor alert notification", time: "Jun 12, 2024 · 10:30 AM" },
];

interface ADProfileProps {
  userEmail: string;
  onLogout: () => void;
}

export function ADProfile({ userEmail, onLogout }: ADProfileProps) {
  const [editing, setEditing] = useState(false);
  const name = userEmail === "admin1@gigglegrove.com" ? "Marcus Thompson" : "Priya Patel";
  const area = userEmail === "admin1@gigglegrove.com" ? "North Dallas & Plano" : "Frisco & McKinney";

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="h-20 bg-[#14213D] relative">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(rgba(255,193,7,0.08) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        </div>
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-8 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-[#FFC107] border-4 border-white flex items-center justify-center shadow-lg">
              <span style={{ fontSize: "18px", fontWeight: 800, color: "#14213D" }}>{name.split(" ").map(n => n[0]).join("")}</span>
            </div>
            <button onClick={() => setEditing(!editing)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>
              <Edit2 size={13} /> {editing ? "Cancel" : "Edit Profile"}
            </button>
          </div>
          <h2 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "20px", fontWeight: 700 }}>{name}</h2>
          <div className="flex items-center gap-2 mt-1">
            <Shield size={13} className="text-[#FFC107]" />
            <Badge variant="primary">Admin</Badge>
            <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>· {area}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Personal Information</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Full Name", value: name },
                { label: "Email", value: userEmail },
                { label: "Phone", value: userEmail === "admin1@gigglegrove.com" ? "(214) 555-0201" : "(972) 555-0334" },
                { label: "Assigned Area", value: area },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-gray-400 mb-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{f.label}</label>
                  <input defaultValue={f.value} disabled={!editing}
                    className={`w-full px-4 py-2.5 rounded-xl border ${editing ? "border-gray-200 bg-[#F8F9FA] focus:border-[#FFC107]" : "border-transparent bg-[#F8F9FA]"} outline-none text-[#14213D]`}
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }} />
                </div>
              ))}
            </div>
            {editing && (
              <button onClick={() => setEditing(false)} className="mt-4 w-full py-2.5 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}>
                Save Changes
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Activity Timeline</h3>
            <div className="space-y-3">
              {timeline.map((item, i) => (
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
          <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-red-200 text-red-500 hover:bg-red-50 transition-colors"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
