import { MapPin, Bell, Lock, Shield } from "lucide-react";

export function ADSettings() {
  return (
    <div className="p-6 space-y-6 max-w-2xl">
      {[
        {
          icon: MapPin,
          title: "Area / City Settings",
          color: "#14213D",
          bg: "#F0F2F8",
          fields: [
            { label: "Assigned City", value: "Dallas, Texas" },
            { label: "Coverage Area", value: "North Dallas, Plano, Frisco" },
            { label: "Radius (miles)", value: "15" },
          ],
        },
        {
          icon: Bell,
          title: "Notification Preferences",
          color: "#FFC107",
          bg: "#FFF3CD",
          fields: [
            { label: "New Vendor Applications", value: "Email + Push" },
            { label: "Booking Alerts", value: "Push Only" },
            { label: "Payment Alerts", value: "Email + Push" },
          ],
        },
        {
          icon: Lock,
          title: "Password Settings",
          color: "#EF4444",
          bg: "#FEF2F2",
          fields: [
            { label: "Current Password", value: "", type: "password", placeholder: "Enter current password" },
            { label: "New Password", value: "", type: "password", placeholder: "Enter new password" },
            { label: "Confirm Password", value: "", type: "password", placeholder: "Confirm new password" },
          ],
        },
        {
          icon: Shield,
          title: "Account Security",
          color: "#10B981",
          bg: "#ECFDF5",
          fields: [
            { label: "Two-Factor Authentication", value: "Enabled" },
            { label: "Session Timeout (min)", value: "30" },
          ],
        },
      ].map((section) => {
        const Icon = section.icon;
        return (
          <div key={section.title} className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: section.bg }}>
                <Icon size={18} style={{ color: section.color }} />
              </div>
              <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>{section.title}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {section.fields.map((field) => (
                <div key={field.label}>
                  <label className="block text-gray-400 mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{field.label}</label>
                  <input
                    type={(field as any).type || "text"}
                    defaultValue={field.value}
                    placeholder={(field as any).placeholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] text-[#14213D]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <button className="px-5 py-2 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: 600 }}>
                Save Changes
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
