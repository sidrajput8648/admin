import { useState } from "react";
import { User, Mail, Lock, MapPin, Shield, Eye, EyeOff, CheckCircle } from "lucide-react";

const permOptions = [
  { key: "vendors",       label: "Vendor Management",   desc: "Approve / reject vendors" },
  { key: "bookings",      label: "Booking Management",  desc: "View and update bookings" },
  { key: "reviews",       label: "Review Moderation",   desc: "Approve / hide reviews" },
  { key: "activities",    label: "Activity Approval",   desc: "Manage activity listings" },
  { key: "payments",      label: "Payments",            desc: "View transaction records" },
  { key: "reports",       label: "Reports",             desc: "Download reports" },
  { key: "notifications", label: "Notifications",       desc: "Send notifications" },
];

const areas = [
  "North Dallas & Plano",
  "Frisco & McKinney",
  "South Dallas & Oak Cliff",
  "East Dallas & Garland",
  "Allen & Richardson",
  "Irving & Carrollton",
];

interface AddAdminFormProps {
  onBack: () => void;
}

export function AddAdminForm({ onBack }: AddAdminFormProps) {
  const [step, setStep]           = useState(1);
  const [showPass, setShowPass]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", password: "",
    phone: "", area: "", permissions: [] as string[],
  });

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const togglePerm = (k: string) =>
    setForm(f => ({
      ...f,
      permissions: f.permissions.includes(k)
        ? f.permissions.filter(p => p !== k)
        : [...f.permissions, k],
    }));

  const step1Valid = !!(form.firstName && form.lastName && form.email && form.password);
  const step2Valid = !!form.area;
  const step3Valid = form.permissions.length > 0;

  const steps = [
    { n: 1, label: "Basic Info" },
    { n: 2, label: "Area & City" },
    { n: 3, label: "Permissions" },
  ];

  /* ── Success screen ── */
  if (submitted) {
    return (
      <div className="p-6 flex items-center justify-center min-h-96">
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center max-w-md w-full shadow-sm">
          <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={36} className="text-emerald-500" />
          </div>
          <h2 className="text-[#14213D] mb-2" style={{ fontFamily: "Poppins, sans-serif", fontSize: "22px", fontWeight: 700 }}>
            Admin Added!
          </h2>
          <p className="text-gray-500 mb-6" style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.6 }}>
            <strong>{form.firstName} {form.lastName}</strong> has been added as Admin for{" "}
            <strong>{form.area}</strong>. Login credentials sent to{" "}
            <strong>{form.email}</strong>.
          </p>
          <div className="flex gap-3">
            <button
              onClick={onBack}
              className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}
            >
              Back to Admins
            </button>
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setForm({ firstName:"",lastName:"",email:"",password:"",phone:"",area:"",permissions:[] });
              }}
              className="flex-1 py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}
            >
              Add Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">

        {/* ── Step progress ── */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6">
          <div className="flex items-center gap-2">
            {steps.map((s, i) => (
              <div key={s.n} className="flex items-center gap-2 flex-1">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    step > s.n ? "bg-emerald-500" : step === s.n ? "bg-[#FFC107]" : "bg-gray-100"
                  }`}>
                    {step > s.n
                      ? <CheckCircle size={16} className="text-white" />
                      : <span style={{ fontFamily:"Poppins,sans-serif", fontSize:"12px", fontWeight:700,
                          color: step === s.n ? "#14213D" : "#9CA3AF" }}>{s.n}</span>
                    }
                  </div>
                  <span style={{ fontFamily:"Inter,sans-serif", fontSize:"12px",
                    fontWeight: step === s.n ? 600 : 400,
                    color: step === s.n ? "#14213D" : "#9CA3AF" }}>
                    {s.label}
                  </span>
                </div>
                {i < 2 && (
                  <div className="flex-1 h-px mx-2" style={{ background: step > s.n ? "#10B981" : "#E5E7EB" }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Form card ── */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">

          {/* Step 1 – Basic Info */}
          {step === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3CD] flex items-center justify-center">
                  <User size={18} className="text-[#FFC107]" />
                </div>
                <div>
                  <h2 style={{ fontFamily:"Poppins,sans-serif", fontSize:"16px", fontWeight:700, color:"#14213D" }}>
                    Basic Information
                  </h2>
                  <p style={{ fontFamily:"Inter,sans-serif", fontSize:"12px", color:"#9CA3AF" }}>
                    Personal details and login credentials
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                {[
                  { label: "First Name", key: "firstName", placeholder: "e.g. Marcus" },
                  { label: "Last Name",  key: "lastName",  placeholder: "e.g. Thompson" },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block mb-1.5" style={{ fontFamily:"Inter,sans-serif", fontSize:"13px", fontWeight:500, color:"#14213D" }}>
                      {f.label} <span className="text-red-400">*</span>
                    </label>
                    <input
                      value={form[f.key as keyof typeof form] as string}
                      onChange={e => set(f.key, e.target.value)}
                      placeholder={f.placeholder}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                      style={{ fontFamily:"Inter,sans-serif", fontSize:"13px" }}
                    />
                  </div>
                ))}
              </div>

              <div className="mb-4">
                <label className="block mb-1.5" style={{ fontFamily:"Inter,sans-serif", fontSize:"13px", fontWeight:500, color:"#14213D" }}>
                  Email Address <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => set("email", e.target.value)}
                    placeholder="admin@gigglegrove.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                    style={{ fontFamily:"Inter,sans-serif", fontSize:"13px" }}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block mb-1.5" style={{ fontFamily:"Inter,sans-serif", fontSize:"13px", fontWeight:500, color:"#14213D" }}>
                  Password <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPass ? "text" : "password"}
                    value={form.password}
                    onChange={e => set("password", e.target.value)}
                    placeholder="Min 10 characters"
                    className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                    style={{ fontFamily:"Inter,sans-serif", fontSize:"13px" }}
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <label className="block mb-1.5" style={{ fontFamily:"Inter,sans-serif", fontSize:"13px", fontWeight:500, color:"#14213D" }}>
                  Phone Number
                </label>
                <input
                  value={form.phone}
                  onChange={e => set("phone", e.target.value)}
                  placeholder="(214) 555-0000"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                  style={{ fontFamily:"Inter,sans-serif", fontSize:"13px" }}
                />
              </div>

              <div className="flex gap-3">
                <button onClick={onBack}
                  className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ fontFamily:"Poppins,sans-serif", fontSize:"13px", fontWeight:600 }}>
                  Cancel
                </button>
                <button onClick={() => setStep(2)} disabled={!step1Valid}
                  className="flex-1 py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                  style={{ fontFamily:"Poppins,sans-serif", fontSize:"13px", fontWeight:700 }}>
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* Step 2 – Area */}
          {step === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center">
                  <MapPin size={18} className="text-[#3B82F6]" />
                </div>
                <div>
                  <h2 style={{ fontFamily:"Poppins,sans-serif", fontSize:"16px", fontWeight:700, color:"#14213D" }}>
                    Assign Area / City
                  </h2>
                  <p style={{ fontFamily:"Inter,sans-serif", fontSize:"12px", color:"#9CA3AF" }}>
                    Choose the Dallas area this admin will manage
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {areas.map(area => (
                  <button key={area} onClick={() => set("area", area)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      form.area === area
                        ? "border-[#FFC107] bg-[#FFF3CD]"
                        : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                    }`}>
                    <div className="flex items-start gap-2">
                      <MapPin size={14} className={`mt-0.5 flex-shrink-0 ${form.area === area ? "text-[#FFC107]" : "text-gray-400"}`} />
                      <span style={{ fontFamily:"Inter,sans-serif", fontSize:"13px",
                        fontWeight: form.area === area ? 600 : 400,
                        color: form.area === area ? "#14213D" : "#4B5563" }}>
                        {area}
                      </span>
                    </div>
                    {form.area === area && (
                      <div className="mt-2 flex items-center gap-1">
                        <CheckCircle size={11} className="text-[#FFC107]" />
                        <span style={{ fontFamily:"Inter,sans-serif", fontSize:"11px", color:"#856404" }}>Selected</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {form.area && (
                <div className="p-3 rounded-xl bg-[#FFF3CD] border border-[#FFC107]/30 mb-6 flex items-center gap-2">
                  <MapPin size={14} className="text-[#FFC107] flex-shrink-0" />
                  <span style={{ fontFamily:"Inter,sans-serif", fontSize:"13px", color:"#14213D" }}>
                    Assigned area: <strong>{form.area}</strong>
                  </span>
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(1)}
                  className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ fontFamily:"Poppins,sans-serif", fontSize:"13px", fontWeight:600 }}>
                  ← Back
                </button>
                <button onClick={() => setStep(3)} disabled={!step2Valid}
                  className="flex-1 py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                  style={{ fontFamily:"Poppins,sans-serif", fontSize:"13px", fontWeight:700 }}>
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* Step 3 – Permissions */}
          {step === 3 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] flex items-center justify-center">
                  <Shield size={18} className="text-[#8B5CF6]" />
                </div>
                <div>
                  <h2 style={{ fontFamily:"Poppins,sans-serif", fontSize:"16px", fontWeight:700, color:"#14213D" }}>
                    Assign Permissions
                  </h2>
                  <p style={{ fontFamily:"Inter,sans-serif", fontSize:"12px", color:"#9CA3AF" }}>
                    Select what this admin can access and manage
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {permOptions.map(perm => {
                  const active = form.permissions.includes(perm.key);
                  return (
                    <button key={perm.key} onClick={() => togglePerm(perm.key)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                        active ? "border-[#FFC107] bg-[#FFF3CD]" : "border-gray-200 bg-white hover:border-gray-300"
                      }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                          active ? "bg-[#FFC107] border-[#FFC107]" : "border-gray-300 bg-white"
                        }`}>
                          {active && <CheckCircle size={11} className="text-[#14213D]" />}
                        </div>
                        <div className="text-left">
                          <p style={{ fontFamily:"Inter,sans-serif", fontSize:"13px", fontWeight:600,
                            color: active ? "#14213D" : "#374151" }}>
                            {perm.label}
                          </p>
                          <p style={{ fontFamily:"Inter,sans-serif", fontSize:"11px", color:"#9CA3AF" }}>
                            {perm.desc}
                          </p>
                        </div>
                      </div>
                      {active && (
                        <span className="px-2 py-0.5 rounded-full bg-[#14213D] text-[#FFC107]"
                          style={{ fontFamily:"Inter,sans-serif", fontSize:"10px", fontWeight:600 }}>
                          ON
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {form.permissions.length > 0 && (
                <div className="p-3 rounded-xl bg-[#F8F9FA] border border-gray-200 mb-6">
                  <p style={{ fontFamily:"Inter,sans-serif", fontSize:"12px", color:"#6B7280" }}>
                    {form.permissions.length} permission{form.permissions.length !== 1 ? "s" : ""} selected
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(2)}
                  className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ fontFamily:"Poppins,sans-serif", fontSize:"13px", fontWeight:600 }}>
                  ← Back
                </button>
                <button onClick={() => setSubmitted(true)} disabled={!step3Valid}
                  className="flex-1 py-3 rounded-xl bg-[#14213D] hover:bg-[#1a2a4a] text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                  style={{ fontFamily:"Poppins,sans-serif", fontSize:"13px", fontWeight:700 }}>
                  ✓ Create Admin
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Live summary shown on step 3 */}
        {step === 3 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mt-4 shadow-sm">
            <p className="text-gray-400 mb-3"
              style={{ fontFamily:"Inter,sans-serif", fontSize:"11px", fontWeight:600,
                textTransform:"uppercase", letterSpacing:"0.05em" }}>
              Summary
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FFC107] flex items-center justify-center">
                <span style={{ fontSize:"14px", fontWeight:800, color:"#14213D" }}>
                  {(form.firstName[0] || "?").toUpperCase()}{(form.lastName[0] || "").toUpperCase()}
                </span>
              </div>
              <div>
                <p style={{ fontFamily:"Poppins,sans-serif", fontSize:"14px", fontWeight:700, color:"#14213D" }}>
                  {form.firstName} {form.lastName}
                </p>
                <p style={{ fontFamily:"Inter,sans-serif", fontSize:"12px", color:"#6B7280" }}>
                  {form.email} · {form.area}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
