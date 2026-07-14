import { ArrowLeft, Mail, Phone, MapPin, Baby, CalendarCheck, CreditCard, Star, Heart } from "lucide-react";
import { Badge } from "../shared/Badge";
import { PARENTS, CHILDREN, BOOKINGS, PAYMENTS, REVIEWS, ACTIVITIES } from "../../data/demoData";

interface Props {
  parentId: number;
  onBack: () => void;
}

export function SAParentDetail({ parentId, onBack }: Props) {
  const parent = PARENTS.find(p => p.id === parentId);
  if (!parent) return null;

  const children = CHILDREN.filter(c => c.parent === parent.name);
  const bookings = BOOKINGS.filter(b => b.parent === parent.name);
  const payments = PAYMENTS.filter(p => p.parent === parent.name);
  const reviews = REVIEWS.filter(r => r.parent === parent.name);
  const totalSpent = payments.filter(p => p.status === "Paid").reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition-colors"
        style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
      >
        <ArrowLeft size={15} /> Back to Parents
      </button>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-[#14213D] flex items-center justify-center flex-shrink-0">
            <span style={{ fontSize: "24px", fontWeight: 700, color: "#FFC107" }}>{parent.avatar}</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "22px", fontWeight: 700, color: "#14213D" }}>{parent.name}</h2>
              <Badge variant="success">{parent.status}</Badge>
            </div>
            <p className="text-gray-500 mb-4" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
              Parent / Guardian — Giggle Grove Member since {parent.joined}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Spent", value: `$${totalSpent}`,     icon: CreditCard,    color: "#10B981" },
                { label: "Bookings",    value: `${bookings.length}`, icon: CalendarCheck, color: "#3B82F6" },
                { label: "Children",    value: `${children.length}`, icon: Baby,          color: "#8B5CF6" },
                { label: "Reviews",     value: `${reviews.length}`,  icon: Star,          color: "#FFC107" },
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

      {/* Contact + Children — 2 col */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Contact Info */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Contact Information</h3>
          <div className="space-y-3">
            {[
              { icon: Mail,   label: "Email",    value: parent.email    },
              { icon: Phone,  label: "Phone",    value: parent.phone    },
              { icon: MapPin, label: "Location", value: parent.location },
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
          </div>
          <div className="mt-4">
            <p className="text-gray-400 mb-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Joined
            </p>
            <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{parent.joined}</p>
          </div>
        </div>

        {/* Children Connected */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Children Connected</h3>
          {children.length === 0 ? (
            <p className="text-gray-400 text-sm">No children linked.</p>
          ) : (
            <div className="space-y-3">
              {children.map(child => (
                <div key={child.id} className="p-4 rounded-xl bg-[#F8F9FA] flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFC107] to-[#F7B500] flex items-center justify-center flex-shrink-0">
                    <span style={{ fontSize: "14px", fontWeight: 700, color: "#14213D" }}>{child.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 600 }}>{child.name}</p>
                    <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{child.grade} · Age {child.age}</p>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {child.interests.map(i => (
                        <span key={i} className="px-2 py-0.5 rounded-full bg-[#E8EAEF] text-[#14213D]"
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 500 }}>
                          {i}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[#FFC107]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 800 }}>{child.overallScore}</p>
                    <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>score</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Favorite Activities */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Heart size={16} className="text-[#EF4444]" />
          <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Favorite Activities</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {parent.favoriteCategories.map((cat, i) => {
            const relatedActivity = ACTIVITIES.find(a => a.category === cat || a.category.includes(cat.split(" ")[0]));
            return (
              <div key={cat} className="p-4 rounded-xl border border-gray-100 bg-[#F8F9FA] hover:bg-[#FFF3CD] hover:border-[#FFC107]/30 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-[#FFC107]/20 flex items-center justify-center">
                    <span>{["🤖","⚽","🎵","💃","🎨","📚"][i % 6]}</span>
                  </div>
                  <div>
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{cat}</p>
                    {relatedActivity && (
                      <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>${relatedActivity.price} · {relatedActivity.duration}</p>
                    )}
                  </div>
                </div>
                <div className="h-1 rounded-full bg-gray-200">
                  <div className="h-full rounded-full bg-[#FFC107]" style={{ width: `${70 + i * 8}%` }} />
                </div>
                <p className="text-gray-400 mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>{70 + i * 8}% interest match</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Booking History */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Booking History</h3>
          <span className="px-3 py-1 rounded-full bg-[#E8EAEF] text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>{bookings.length} bookings</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["Booking ID", "Child", "Activity", "Vendor", "Amount", "Date", "Status"].map(h => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-8 text-center text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>No bookings yet</td></tr>
              ) : bookings.map(b => (
                <tr key={b.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-5 py-4"><span className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{b.id}</span></td>
                  <td className="px-5 py-4"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{b.child}</span></td>
                  <td className="px-5 py-4"><span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{b.activity}</span></td>
                  <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.vendor}</span></td>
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

      {/* Payment History */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Payment History</h3>
          <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#065F46]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>
            Total: ${totalSpent} paid
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["Payment ID", "Activity", "Amount", "Method", "Date", "Status"].map(h => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-8 text-center text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>No payments yet</td></tr>
              ) : payments.map(p => (
                <tr key={p.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-5 py-4"><span className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{p.id}</span></td>
                  <td className="px-5 py-4"><span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{p.activity}</span></td>
                  <td className="px-5 py-4"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700 }}>${p.amount}</span></td>
                  <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{p.method}</span></td>
                  <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{p.date}</span></td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${p.status === "Paid" ? "bg-[#ECFDF5] text-[#065F46]" : "bg-[#FFFBEB] text-[#92400E]"}`}
                      style={{ fontFamily: "Inter, sans-serif" }}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reviews Given */}
      {reviews.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Reviews Given</h3>
          <div className="space-y-4">
            {reviews.map(r => (
              <div key={r.id} className="p-4 rounded-xl bg-[#F8F9FA]">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{r.vendor}</p>
                  <div className="flex items-center gap-1">
                    <Star size={13} className="text-[#FFC107] fill-[#FFC107]" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, color: "#14213D" }}>{r.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", lineHeight: "1.6" }}>{r.comment}</p>
                <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{r.activity} · {r.date}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
