import { useState } from "react";
import { Star, MapPin, Mail, Phone, CheckCircle, Activity, CalendarCheck, DollarSign, TrendingUp, BarChart3 } from "lucide-react";
import { Badge } from "../shared/Badge";
import { toast } from "../shared/Toast";
import { VENDORS, ACTIVITIES, BOOKINGS, PAYMENTS, REVIEWS } from "../../data/demoData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from "recharts";

interface Props {
  vendorId: number;
  onBack: () => void;
}

export function SAVendorDetail({ vendorId, onBack }: Props) {
  const vendor = VENDORS.find(v => v.id === vendorId);
  if (!vendor) return null;

  const [status, setStatus] = useState(vendor.status);
  const [docs, setDocs] = useState([
    { id: 1, name: "Business Registration License", status: vendor.status === "Verified" ? "Verified" : "Pending Review" },
    { id: 2, name: "General Liability Insurance Policy", status: vendor.status === "Verified" ? "Verified" : "Pending Review" },
    { id: 3, name: "Instructor Background Clearances", status: vendor.status === "Verified" ? "Verified" : "Pending Review" },
    { id: 4, name: "IRS W-9 Tax Certification", status: vendor.status === "Verified" ? "Verified" : "Pending Review" },
  ]);

  const handleApprove = () => {
    setStatus("Verified");
    setDocs(docs.map(d => ({ ...d, status: "Verified" })));
    toast("success", `${vendor.name} has been approved!`);
  };

  const handleReject = () => {
    setStatus("Rejected");
    setDocs(docs.map(d => ({ ...d, status: "Rejected" })));
    toast("error", `${vendor.name} has been rejected.`);
  };

  const verifyDoc = (id: number) => {
    setDocs(docs.map(d => d.id === id ? { ...d, status: "Verified" } : d));
    toast("success", "Document verified!");
  };

  const activities = ACTIVITIES.filter(a => a.vendor === vendor.name);
  const vendorBookings = BOOKINGS.filter(b => b.vendor === vendor.name);
  const vendorPayments = PAYMENTS.filter(p => vendorBookings.some(b => b.id === p.booking));
  const vendorReviews = REVIEWS.filter(r => r.vendor === vendor.name);

  const monthlyRevenue = [
    { month: "Jan", revenue: 2400 }, { month: "Feb", revenue: 3100 }, { month: "Mar", revenue: 3800 },
    { month: "Apr", revenue: 3400 }, { month: "May", revenue: 4200 }, { month: "Jun", revenue: 4900 },
  ];

  return (
    <div className="p-6 space-y-6">

      {/* Vendor Profile */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-[#14213D] flex items-center justify-center flex-shrink-0">
            <span style={{ fontSize: "22px", fontWeight: 700, color: "#FFC107" }}>{vendor.avatar}</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "22px", fontWeight: 700, color: "#14213D" }}>{vendor.name}</h2>
              <Badge variant={status === "Verified" ? "success" : status === "Pending" ? "warning" : "danger"}>{status}</Badge>
              <span className="px-3 py-1 rounded-full bg-[#FFF3CD] text-[#856404]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{vendor.category}</span>
            </div>
            <p className="text-gray-500 mb-4" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>Owner: {vendor.owner}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Revenue",  value: vendor.revenue,          icon: DollarSign,    color: "#10B981" },
                { label: "Bookings",       value: `${vendor.bookings}`,    icon: CalendarCheck, color: "#3B82F6" },
                { label: "Activities",     value: `${vendor.activities}`,  icon: Activity,      color: "#8B5CF6" },
                { label: "Avg Rating",     value: `${vendor.rating} ★`,   icon: Star,          color: "#FFC107" },
              ].map(stat => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-[#F8F9FA] rounded-xl p-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: stat.color + "20" }}>
                      <Icon size={16} style={{ color: stat.color }} />
                    </div>
                    <div>
                      <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{stat.label}</p>
                      <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", fontWeight: 700 }}>{stat.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Contact Info */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Contact & Verification</h3>
          <div className="space-y-3">
            {[
              { icon: Mail,   label: "Email",    value: vendor.email    },
              { icon: Phone,  label: "Phone",    value: vendor.phone    },
              { icon: MapPin, label: "Location", value: vendor.location },
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FA]">
                  <Icon size={14} className="text-[#FFC107] flex-shrink-0" />
                  <div>
                    <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{item.label}</p>
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>{item.value}</p>
                  </div>
                </div>
              );
            })}
            {/* Verification Checklist */}
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <p className="text-[#14213D] font-semibold mb-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Documents Checklist</p>
              {docs.map(doc => (
                <div key={doc.id} className="flex items-center justify-between p-2.5 rounded-xl bg-[#F8F9FA] border border-gray-100">
                  <div className="min-w-0">
                    <p className="text-[#14213D] truncate text-xs font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>{doc.name}</p>
                    <span className={`text-[10px] ${doc.status === "Verified" ? "text-emerald-600 font-semibold" : doc.status === "Rejected" ? "text-red-500 font-semibold" : "text-amber-500"}`}>
                      {doc.status}
                    </span>
                  </div>
                  {doc.status === "Pending Review" && (
                    <button
                      onClick={() => verifyDoc(doc.id)}
                      className="px-2.5 py-1 rounded-lg bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] text-[10px] font-semibold transition-colors"
                    >
                      Verify
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Decision Callout */}
            {status === "Pending" ? (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-2 mt-4">
                <p className="text-amber-800 font-semibold" style={{ fontFamily: "Poppins, sans-serif", fontSize: "12.5px" }}>
                  ⚠️ Application Pending Decision
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handleApprove}
                    disabled={docs.some(d => d.status !== "Verified")}
                    className={`flex-1 py-1.5 rounded-lg text-white text-[11px] font-bold transition-all ${
                      docs.some(d => d.status !== "Verified")
                        ? "bg-gray-300 cursor-not-allowed text-gray-500"
                        : "bg-emerald-500 hover:bg-emerald-600 cursor-pointer"
                    }`}
                  >
                    Approve
                  </button>
                  <button
                    onClick={handleReject}
                    className="flex-1 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg text-[11px] font-bold transition-all"
                  >
                    Reject
                  </button>
                </div>
                {docs.some(d => d.status !== "Verified") && (
                  <p className="text-gray-400 text-[10px]" style={{ fontFamily: "Inter, sans-serif" }}>
                    Verify all documents above before approving.
                  </p>
                )}
              </div>
            ) : (
              <div className={`p-3 rounded-xl flex items-center gap-3 mt-4 ${status === "Verified" ? "bg-[#ECFDF5]" : "bg-red-50"}`}>
                <CheckCircle size={14} className={status === "Verified" ? "text-[#10B981]" : "text-red-500"} />
                <div>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>Verification Status</p>
                  <p className={status === "Verified" ? "text-[#065F46]" : "text-red-600"} style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
                    {status === "Verified" ? "Fully Verified ✓" : "Rejected Application ✗"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Activities Offered */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Activities Offered</h3>
          {activities.length === 0 ? (
            <p className="text-gray-400 text-sm">No activities listed.</p>
          ) : (
            <div className="space-y-3">
              {activities.map(a => (
                <div key={a.id} className="p-3 rounded-xl bg-[#F8F9FA]">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{a.name}</p>
                    <span className="text-[#10B981]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700 }}>${a.price}</span>
                  </div>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{a.duration} · {a.ageGroup}</p>
                  <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-[#FFC107]" style={{ width: `${(a.enrolled / a.spots) * 100}%` }} />
                  </div>
                  <p className="text-gray-400 mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>{a.enrolled}/{a.spots} spots filled</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Reviews Received</h3>
          <div className="flex items-center gap-4 mb-4 p-3 rounded-xl bg-[#FFF3CD]">
            <Star size={24} className="text-[#FFC107] fill-[#FFC107]" />
            <div>
              <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "24px", fontWeight: 800, color: "#14213D" }}>{vendor.rating}</p>
              <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{vendor.reviews} reviews</p>
            </div>
          </div>
          {vendorReviews.length === 0 ? (
            <p className="text-gray-400 text-sm">No reviews available for these demo bookings.</p>
          ) : (
            <div className="space-y-3">
              {vendorReviews.map(r => (
                <div key={r.id} className="p-3 rounded-xl bg-[#F8F9FA]">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>{r.parent}</p>
                    <div className="flex items-center gap-1">
                      <Star size={11} className="text-[#FFC107] fill-[#FFC107]" />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700, color: "#14213D" }}>{r.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", lineHeight: "1.5" }}>{r.comment.slice(0, 100)}...</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={16} className="text-[#10B981]" />
          <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Revenue Analytics (2024)</h3>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthlyRevenue} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
            <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", fontFamily: "Inter", fontSize: "12px" }} formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} />
            <Bar dataKey="revenue" fill="#FFC107" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Booking History */}
      {vendorBookings.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Booking Statistics</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F8F9FA]">
                  {["Booking ID", "Parent", "Child", "Activity", "Amount", "Date", "Status"].map(h => (
                    <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {vendorBookings.map(b => (
                  <tr key={b.id} className="border-t border-gray-50 hover:bg-[#F8F9FA]">
                    <td className="px-5 py-4"><span className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{b.id}</span></td>
                    <td className="px-5 py-4"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{b.parent}</span></td>
                    <td className="px-5 py-4"><span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{b.child}</span></td>
                    <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.activity}</span></td>
                    <td className="px-5 py-4"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>${b.amount}</span></td>
                    <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.date}</span></td>
                    <td className="px-5 py-4">
                      <Badge variant={b.status === "Confirmed" ? "success" : b.status === "Pending" ? "warning" : "info"}>{b.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
