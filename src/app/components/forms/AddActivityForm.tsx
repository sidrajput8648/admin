import { useState } from "react";
import { Activity, DollarSign, Clock, Users, MapPin, Tag, CheckCircle, Calendar } from "lucide-react";

const categories = [
  { label: "STEM & Robotics", icon: "🤖" },
  { label: "Sports", icon: "⚽" },
  { label: "Music", icon: "🎵" },
  { label: "Dance", icon: "💃" },
  { label: "Arts & Crafts", icon: "🎨" },
  { label: "Camps", icon: "🏕️" },
  { label: "Tutoring", icon: "📚" },
  { label: "Language Learning", icon: "🌍" },
  { label: "Daycare", icon: "🧸" },
  { label: "Special Needs Programs", icon: "💛" },
];

const vendors = [
  "Little Einsteins STEM Lab",
  "Dallas Dance Academy",
  "TechKids Dallas",
  "Creative Minds Art Studio",
  "Lone Star Soccer Academy",
  "Harmony Music School",
  "Dallas Language Center",
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface AddActivityFormProps {
  onBack: () => void;
}

export function AddActivityForm({ onBack }: AddActivityFormProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", vendor: "", category: "",
    price: "", capacity: "", ageMin: "", ageMax: "",
    days: [] as string[], timeStart: "", timeEnd: "",
    address: "", city: "Dallas", state: "TX", zip: "",
    description: "",
  });

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const toggleDay = (d: string) =>
    setForm(f => ({
      ...f,
      days: f.days.includes(d) ? f.days.filter(x => x !== d) : [...f.days, d],
    }));

  const step1Valid = form.name && form.vendor && form.category;
  const step2Valid = form.price && form.capacity && form.ageMin && form.ageMax;
  const step3Valid = form.days.length > 0 && form.timeStart && form.timeEnd;
  const step4Valid = form.address && form.zip;

  if (submitted) {
    return (
      <div className="p-6 flex items-center justify-center min-h-96">
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center max-w-md w-full shadow-sm">
          <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={36} className="text-emerald-500" />
          </div>
          <h2 className="text-[#14213D] mb-2" style={{ fontFamily: "Poppins, sans-serif", fontSize: "22px", fontWeight: 700 }}>
            Activity Created!
          </h2>
          <p className="text-gray-500 mb-6" style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.6 }}>
            <strong>{form.name}</strong> has been listed under <strong>{form.vendor}</strong> in the <strong>{form.category}</strong> category.
          </p>
          <div className="flex gap-3">
            <button onClick={onBack} className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
              Back to Activities
            </button>
            <button
              onClick={() => { setSubmitted(false); setStep(1); setForm({ name:"",vendor:"",category:"",price:"",capacity:"",ageMin:"",ageMax:"",days:[],timeStart:"",timeEnd:"",address:"",city:"Dallas",state:"TX",zip:"",description:"" }); }}
              className="flex-1 py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
              Add Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  const stepDefs = [
    { n: 1, label: "Details" },
    { n: 2, label: "Pricing" },
    { n: 3, label: "Schedule" },
    { n: 4, label: "Location" },
  ];

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        {/* Step progress */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-6">
          <div className="flex items-center gap-1">
            {stepDefs.map((s, i) => (
              <div key={s.n} className="flex items-center gap-1 flex-1">
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    step > s.n ? "bg-emerald-500" : step === s.n ? "bg-[#FFC107]" : "bg-gray-100"
                  }`}>
                    {step > s.n
                      ? <CheckCircle size={16} className="text-white" />
                      : <span style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: 700,
                          color: step === s.n ? "#14213D" : "#9CA3AF" }}>{s.n}</span>}
                  </div>
                  <span className="hidden sm:block" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px",
                    fontWeight: step === s.n ? 600 : 400, color: step === s.n ? "#14213D" : "#9CA3AF" }}>
                    {s.label}
                  </span>
                </div>
                {i < 3 && <div className="flex-1 h-px mx-2" style={{ background: step > s.n ? "#10B981" : "#E5E7EB" }} />}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">

          {/* ── Step 1: Details ── */}
          {step === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3CD] flex items-center justify-center">
                  <Activity size={18} className="text-[#FFC107]" />
                </div>
                <div>
                  <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px", fontWeight: 700, color: "#14213D" }}>Activity Details</h2>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#9CA3AF" }}>Name, vendor and category</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                    Activity Name <span className="text-red-400">*</span>
                  </label>
                  <input value={form.name} onChange={e => set("name", e.target.value)}
                    placeholder="e.g. Junior Robotics Camp"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                </div>

                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                    Vendor <span className="text-red-400">*</span>
                  </label>
                  <select value={form.vendor} onChange={e => set("vendor", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all appearance-none"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
                    <option value="">Select a vendor</option>
                    {vendors.map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block mb-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                    Category <span className="text-red-400">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map(cat => (
                      <button key={cat.label} onClick={() => set("category", cat.label)}
                        className={`flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all ${
                          form.category === cat.label ? "border-[#FFC107] bg-[#FFF3CD]" : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}>
                        <span>{cat.icon}</span>
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: form.category === cat.label ? 600 : 400,
                          color: form.category === cat.label ? "#14213D" : "#4B5563" }}>
                          {cat.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                    Description
                  </label>
                  <textarea value={form.description} onChange={e => set("description", e.target.value)}
                    placeholder="Describe the activity, what kids will learn, materials needed..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all resize-none"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={onBack} className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>Cancel</button>
                <button onClick={() => setStep(2)} disabled={!step1Valid}
                  className="flex-1 py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}>
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* ── Step 2: Pricing & Capacity ── */}
          {step === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] flex items-center justify-center">
                  <DollarSign size={18} className="text-[#10B981]" />
                </div>
                <div>
                  <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px", fontWeight: 700, color: "#14213D" }}>Pricing & Capacity</h2>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#9CA3AF" }}>Set price, spots and age range</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                    Monthly Price ($) <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <DollarSign size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input value={form.price} onChange={e => set("price", e.target.value)} type="number" placeholder="e.g. 149"
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                  </div>
                </div>
                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                    Max Capacity <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Users size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input value={form.capacity} onChange={e => set("capacity", e.target.value)} type="number" placeholder="e.g. 12"
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block mb-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                  Age Range (years) <span className="text-red-400">*</span>
                </label>
                <div className="flex items-center gap-3">
                  <input value={form.ageMin} onChange={e => set("ageMin", e.target.value)} type="number" placeholder="Min (e.g. 5)"
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                  <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>to</span>
                  <input value={form.ageMax} onChange={e => set("ageMax", e.target.value)} type="number" placeholder="Max (e.g. 12)"
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                </div>
              </div>

              {form.price && form.capacity && (
                <div className="p-4 rounded-xl bg-[#FFF3CD] border border-[#FFC107]/30 mb-6">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { label: "Price / mo", value: `$${form.price}` },
                      { label: "Max Spots", value: form.capacity },
                      { label: "Age Range", value: form.ageMin && form.ageMax ? `${form.ageMin}–${form.ageMax} yrs` : "—" },
                    ].map(item => (
                      <div key={item.label}>
                        <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 700, color: "#14213D" }}>{item.value}</p>
                        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#856404" }}>{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>← Back</button>
                <button onClick={() => setStep(3)} disabled={!step2Valid}
                  className="flex-1 py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}>Continue →</button>
              </div>
            </div>
          )}

          {/* ── Step 3: Schedule ── */}
          {step === 3 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] flex items-center justify-center">
                  <Calendar size={18} className="text-[#8B5CF6]" />
                </div>
                <div>
                  <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px", fontWeight: 700, color: "#14213D" }}>Schedule</h2>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#9CA3AF" }}>Choose days and time slot</p>
                </div>
              </div>

              <div className="mb-5">
                <label className="block mb-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                  Days of the Week <span className="text-red-400">*</span>
                </label>
                <div className="flex gap-2 flex-wrap">
                  {days.map(d => {
                    const active = form.days.includes(d);
                    return (
                      <button key={d} onClick={() => toggleDay(d)}
                        className={`w-12 h-12 rounded-xl border-2 transition-all ${
                          active ? "border-[#FFC107] bg-[#FFC107] text-[#14213D]" : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
                        }`}
                        style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: active ? 700 : 500 }}>
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                    Start Time <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Clock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input value={form.timeStart} onChange={e => set("timeStart", e.target.value)} type="time"
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                  </div>
                </div>
                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                    End Time <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Clock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input value={form.timeEnd} onChange={e => set("timeEnd", e.target.value)} type="time"
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                  </div>
                </div>
              </div>

              {form.days.length > 0 && form.timeStart && form.timeEnd && (
                <div className="p-3 rounded-xl bg-[#FFF3CD] border border-[#FFC107]/30 mb-6 flex items-center gap-2">
                  <Clock size={14} className="text-[#FFC107] flex-shrink-0" />
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#14213D" }}>
                    <strong>{form.days.join(", ")}</strong> · {form.timeStart} – {form.timeEnd}
                  </span>
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>← Back</button>
                <button onClick={() => setStep(4)} disabled={!step3Valid}
                  className="flex-1 py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}>Continue →</button>
              </div>
            </div>
          )}

          {/* ── Step 4: Location ── */}
          {step === 4 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center">
                  <MapPin size={18} className="text-[#3B82F6]" />
                </div>
                <div>
                  <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px", fontWeight: 700, color: "#14213D" }}>Location</h2>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#9CA3AF" }}>Where the activity takes place</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                    Street Address <span className="text-red-400">*</span>
                  </label>
                  <input value={form.address} onChange={e => set("address", e.target.value)} placeholder="e.g. 1200 Preston Rd"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>City</label>
                    <input value={form.city} onChange={e => set("city", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] transition-all"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                  </div>
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>State</label>
                    <input value={form.state} onChange={e => set("state", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] transition-all"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                  </div>
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500, color: "#14213D" }}>
                      ZIP <span className="text-red-400">*</span>
                    </label>
                    <input value={form.zip} onChange={e => set("zip", e.target.value)} placeholder="75024"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] transition-all"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
                  </div>
                </div>
              </div>

              {/* Final summary */}
              <div className="p-4 rounded-xl bg-[#F8F9FA] border border-gray-200 mb-6 space-y-2">
                <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Final Summary
                </p>
                {[
                  { label: "Activity", value: form.name },
                  { label: "Vendor", value: form.vendor },
                  { label: "Category", value: form.category },
                  { label: "Price", value: form.price ? `$${form.price}/month` : "—" },
                  { label: "Capacity", value: form.capacity ? `${form.capacity} students` : "—" },
                  { label: "Schedule", value: form.days.length ? `${form.days.join(", ")} · ${form.timeStart}–${form.timeEnd}` : "—" },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#6B7280" }}>{item.label}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600, color: "#14213D" }}>{item.value || "—"}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(3)} className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>← Back</button>
                <button onClick={() => setSubmitted(true)} disabled={!step4Valid}
                  className="flex-1 py-3 rounded-xl bg-[#14213D] hover:bg-[#1a2a4a] text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}>
                  ✓ Create Activity
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
