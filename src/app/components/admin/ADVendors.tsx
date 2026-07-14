import { useState } from "react";
import { CheckCircle, XCircle, MessageSquare, FileText, MapPin, Star, Phone, Mail } from "lucide-react";
import { Badge } from "../shared/Badge";

const vendors = [
  {
    id: 1,
    name: "Creative Minds Art Studio",
    owner: "Lisa Brown",
    category: "Arts & Crafts",
    email: "studio@creativeminds.com",
    phone: "(972) 555-0291",
    location: "McKinney, TX, 75070",
    rating: 0,
    docs: { license: false, address: true, insurance: false },
    status: "Pending",
    submitted: "Today, 9:30 AM",
    avatar: "CM",
  },
  {
    id: 2,
    name: "Dallas Junior Robotics",
    owner: "Kevin Zhang",
    category: "STEM & Robotics",
    email: "info@dallasjr.com",
    phone: "(214) 555-0387",
    location: "Richardson, TX, 75080",
    rating: 0,
    docs: { license: true, address: true, insurance: true },
    status: "Pending",
    submitted: "Yesterday, 4:20 PM",
    avatar: "DJ",
  },
  {
    id: 3,
    name: "Little Einsteins STEM Lab",
    owner: "Dr. Rachel Kim",
    category: "STEM & Robotics",
    email: "info@littleeinsteins.com",
    phone: "(469) 555-0412",
    location: "Plano, TX, 75024",
    rating: 4.9,
    docs: { license: true, address: true, insurance: true },
    status: "Verified",
    submitted: "Mar 5, 2024",
    avatar: "LE",
  },
];

export function ADVendors() {
  const [selected, setSelected] = useState<typeof vendors[0] | null>(vendors[0]);

  return (
    <div className="p-6 flex gap-6 min-h-0">
      {/* Vendor list */}
      <div className="w-80 flex-shrink-0 space-y-3">
        {vendors.map((vendor) => (
          <button
            key={vendor.id}
            onClick={() => setSelected(vendor)}
            className={`w-full text-left p-4 rounded-2xl border transition-all ${selected?.id === vendor.id ? "border-[#FFC107] bg-[#FFF3CD]/50" : "border-gray-100 bg-white hover:border-gray-200"}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF3CD] flex items-center justify-center flex-shrink-0">
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#14213D" }}>{vendor.avatar}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[#14213D] truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{vendor.name}</p>
                <p className="text-gray-400 truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{vendor.category}</p>
              </div>
              <Badge variant={vendor.status === "Verified" ? "success" : vendor.status === "Pending" ? "warning" : "danger"}>
                {vendor.status}
              </Badge>
            </div>
          </button>
        ))}
      </div>

      {/* Vendor detail */}
      {selected && (
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-6 overflow-y-auto">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#FFF3CD] flex items-center justify-center border border-[#FFC107]/30">
                <span style={{ fontSize: "18px", fontWeight: 700, color: "#14213D" }}>{selected.avatar}</span>
              </div>
              <div>
                <h2 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 700 }}>{selected.name}</h2>
                <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{selected.owner} · {selected.category}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={selected.status === "Verified" ? "success" : "warning"}>{selected.status}</Badge>
                  <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>Submitted: {selected.submitted}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mb-5">
            <h3 className="text-[#14213D] mb-3" style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 600 }}>Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { label: "Email", value: selected.email, icon: Mail },
                { label: "Phone", value: selected.phone, icon: Phone },
                { label: "Location", value: selected.location, icon: MapPin },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-2 p-3 rounded-xl bg-[#F8F9FA]">
                    <Icon size={14} className="text-[#FFC107] flex-shrink-0" />
                    <div>
                      <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{item.label}</p>
                      <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Business Documents */}
          <div className="mb-5">
            <h3 className="text-[#14213D] mb-3" style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 600 }}>Business Documents</h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Business License", key: "license" },
                { label: "Address Proof", key: "address" },
                { label: "Insurance", key: "insurance" },
              ].map((doc) => {
                const submitted = selected.docs[doc.key as keyof typeof selected.docs];
                return (
                  <div key={doc.label} className={`p-4 rounded-xl border flex flex-col items-center gap-2 ${submitted ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"}`}>
                    <FileText size={20} className={submitted ? "text-emerald-500" : "text-red-400"} />
                    <p className="text-center" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500, color: submitted ? "#059669" : "#EF4444" }}>
                      {doc.label}
                    </p>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600, color: submitted ? "#059669" : "#EF4444" }}>
                      {submitted ? "✓ Submitted" : "✗ Missing"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action buttons */}
          {selected.status === "Pending" && (
            <div className="flex items-center gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
                <CheckCircle size={15} /> Approve Vendor
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition-colors"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
                <MessageSquare size={15} /> Request Changes
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white transition-colors"
                style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 600 }}>
                <XCircle size={15} /> Reject
              </button>
            </div>
          )}
          {selected.status === "Verified" && (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
              <p className="text-emerald-700" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>
                This vendor is verified and active on the platform.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
