import { useState } from "react";
import { Settings, CreditCard, Mail, Shield, Users, Brain, ChevronRight } from "lucide-react";
import { toast } from "../shared/Toast";

const settingSections = [
  {
    id: "platform",
    icon: Settings,
    title: "Platform Settings",
    description: "Configure general platform behavior, timezone, language, and branding.",
    color: "#14213D",
    bg: "#F0F2F8",
    fields: [
      { label: "Platform Name", value: "", type: "text" },
      { label: "Support Email", value: "support@platform.com", type: "email" },
      { label: "Platform Timezone", value: "America/Chicago (CST)", type: "text" },
      { label: "Supported City", value: "Dallas, Texas, USA", type: "text" },
    ],
  },
  {
    id: "payment",
    icon: CreditCard,
    title: "Payment Gateway Settings",
    description: "Configure Stripe integration, fees, and payout schedules.",
    color: "#10B981",
    bg: "#ECFDF5",
    fields: [
      { label: "Payment Gateway", value: "Stripe", type: "text" },
      { label: "Platform Fee (%)", value: "8", type: "number" },
      { label: "Payout Schedule", value: "Every Monday", type: "text" },
      { label: "Currency", value: "USD ($)", type: "text" },
    ],
  },
  {
    id: "email",
    icon: Mail,
    title: "Email Settings",
    description: "Configure SMTP server, email templates, and notification settings.",
    color: "#3B82F6",
    bg: "#EFF6FF",
    fields: [
      { label: "SMTP Server", value: "smtp.platform.com", type: "text" },
      { label: "From Email", value: "noreply@platform.com", type: "email" },
      { label: "Welcome Email", value: "Enabled", type: "text" },
      { label: "Booking Confirmation", value: "Enabled", type: "text" },
    ],
  },
  {
    id: "security",
    icon: Shield,
    title: "Security Settings",
    description: "Configure 2FA requirements, session timeout, and password policies.",
    color: "#EF4444",
    bg: "#FEF2F2",
    fields: [
      { label: "Session Timeout (min)", value: "30", type: "number" },
      { label: "Max Login Attempts", value: "5", type: "number" },
      { label: "Password Min Length", value: "10", type: "number" },
      { label: "2FA Required for Admins", value: "Enabled", type: "text" },
    ],
  },
  {
    id: "roles",
    icon: Users,
    title: "Role Permissions",
    description: "Configure what each role can access and modify within the platform.",
    color: "#8B5CF6",
    bg: "#EDE9FE",
    fields: [],
    custom: true,
  },
  {
    id: "ai",
    icon: Brain,
    title: "AI Recommendation Settings",
    description: "Configure AI-powered activity matching and child development scoring.",
    color: "#F59E0B",
    bg: "#FFFBEB",
    fields: [
      { label: "AI Model", value: "Recommendation AI v2.1", type: "text" },
      { label: "Recommendation Engine", value: "Enabled", type: "text" },
      { label: "Growth Score Algorithm", value: "v3.0", type: "text" },
      { label: "Min Data Points", value: "3", type: "number" },
    ],
  },
];

import { SANotifications } from "./SANotifications";
import { SAAuditLogs } from "./SAAuditLogs";
import { Bell, Clipboard } from "lucide-react";

export function SASettings() {
  const [activeTab, setActiveTab] = useState<"config" | "notif" | "audit">("config");
  const [active, setActive] = useState("platform");

  const section = settingSections.find(s => s.id === active)!;
  const Icon = section.icon;

  const renderTabContent = () => {
    switch (activeTab) {
      case "notif":
        return <SANotifications />;
      case "audit":
        return <SAAuditLogs />;
      case "config":
      default:
        return (
          <div className="flex gap-6">
            {/* Sidebar nav */}
            <div className="w-64 flex-shrink-0 space-y-1">
              {settingSections.map((s) => {
                const SIcon = s.icon;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActive(s.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active === s.id ? "bg-[#FFC107] text-[#14213D] shadow-sm" : "text-gray-600 hover:bg-gray-100"}`}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: active === s.id ? "rgba(20,33,61,0.1)" : s.bg }}>
                      <SIcon size={15} style={{ color: active === s.id ? "#14213D" : s.color }} />
                    </div>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: active === s.id ? 600 : 400 }}>{s.title}</span>
                    {active === s.id && <ChevronRight size={14} className="ml-auto" />}
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center gap-4 mb-6 pb-5 border-b border-gray-100">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: section.bg }}>
                  <Icon size={22} style={{ color: section.color }} />
                </div>
                <div>
                  <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px", fontWeight: 700 }}>{section.title}</h3>
                  <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{section.description}</p>
                </div>
              </div>

              {section.custom && section.id === "roles" ? (
                <div className="space-y-3">
                  {[
                    { role: "Super Admin", perms: ["All Platform Access", "User Management", "Financial Controls", "System Settings"] },
                    { role: "Admin", perms: ["Vendor Management", "Booking Management", "Review Moderation", "Local Reports"] },
                  ].map((r) => (
                    <div key={r.role} className="p-4 rounded-xl border border-gray-200">
                      <p className="text-[#14213D] mb-3" style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 600 }}>{r.role}</p>
                      <div className="flex flex-wrap gap-2">
                        {r.perms.map((p) => (
                          <span key={p} className="px-3 py-1 rounded-full bg-[#FFF3CD] text-[#856404]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{p}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.fields.map((field) => (
                    <div key={field.label}>
                      <label className="block text-[#14213D] mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>{field.label}</label>
                      <input type={field.type} defaultValue={field.value}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                    </div>
                  ))}
                </div>
              )}

              {!section.custom && (
                <div className="mt-6 flex items-center justify-end gap-3">
                  <button
                    onClick={() => toast("info", `${section.title} reset to defaults.`)}
                    className="px-5 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                    style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
                    Reset
                  </button>
                  <button
                    onClick={() => toast("success", `${section.title} saved successfully!`)}
                    className="px-5 py-2.5 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors shadow-sm"
                    style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Top-level Tabs */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-2">
        <div className="flex gap-2 bg-gray-100 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab("config")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-150 ${
              activeTab === "config"
                ? "bg-white text-[#14213D] shadow-sm font-semibold"
                : "text-gray-500 hover:text-gray-700"
            }`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          >
            <Settings size={16} />
            Platform Configs
          </button>
          <button
            onClick={() => setActiveTab("notif")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-150 ${
              activeTab === "notif"
                ? "bg-white text-[#14213D] shadow-sm font-semibold"
                : "text-gray-500 hover:text-gray-700"
            }`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          >
            <Bell size={16} />
            Announcements & Alerts
          </button>
          <button
            onClick={() => setActiveTab("audit")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-150 ${
              activeTab === "audit"
                ? "bg-white text-[#14213D] shadow-sm font-semibold"
                : "text-gray-500 hover:text-gray-700"
            }`}
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
          >
            <Clipboard size={16} />
            System Audit Logs
          </button>
        </div>
        <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
          Settings
        </span>
      </div>

      <div>
        {renderTabContent()}
      </div>
    </div>
  );
}
