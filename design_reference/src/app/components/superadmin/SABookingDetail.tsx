import { ArrowLeft, CalendarCheck, User, Baby, Store, CreditCard, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Badge } from "../shared/Badge";
import { BOOKINGS, PAYMENTS } from "../../data/demoData";

interface Props {
  bookingId: string;
  onBack: () => void;
}

export function SABookingDetail({ bookingId, onBack }: Props) {
  const booking = BOOKINGS.find(b => b.id === bookingId);
  if (!booking) return null;

  const payment = PAYMENTS.find(p => p.booking === booking.id);

  const statusColor = booking.status === "Confirmed" ? { bg: "#ECFDF5", text: "#065F46", icon: CheckCircle }
    : booking.status === "Pending" ? { bg: "#FFFBEB", text: "#92400E", icon: Clock }
    : { bg: "#EFF6FF", text: "#1D4ED8", icon: CheckCircle };

  const StatusIcon = statusColor.icon;

  return (
    <div className="p-6 space-y-6">
      {/* Back */}
      <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
        <ArrowLeft size={15} /> Back to Bookings
      </button>

      {/* Booking Summary */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "24px", fontWeight: 800, color: "#FFC107" }}>{booking.id}</h2>
              <Badge variant={booking.status === "Confirmed" ? "success" : booking.status === "Pending" ? "warning" : "info"}>
                {booking.status}
              </Badge>
            </div>
            <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>Booking Date: {booking.date}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Total Amount</p>
            <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "32px", fontWeight: 800, color: "#14213D" }}>${booking.amount}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Parent",   value: booking.parent,   icon: User,         color: "#3B82F6" },
          { label: "Child",    value: booking.child,    icon: Baby,         color: "#8B5CF6" },
          { label: "Vendor",   value: booking.vendor,   icon: Store,        color: "#10B981" },
          { label: "Activity", value: booking.activity, icon: CalendarCheck,color: "#FFC107" },
        ].map(item => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: item.color + "20" }}>
                <Icon size={20} style={{ color: item.color }} />
              </div>
              <div>
                <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{item.label}</p>
                <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{item.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Status Timeline */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Booking Timeline</h3>
        <div className="space-y-4">
          {[
            { step: "Booking Created",  time: booking.date,           done: true  },
            { step: "Payment Received", time: payment?.date ?? "—",   done: payment?.status === "Paid" },
            { step: "Booking Confirmed",time: booking.status === "Confirmed" || booking.status === "Completed" ? booking.date : "Pending", done: booking.status === "Confirmed" || booking.status === "Completed" },
            { step: "Activity Completed",time: booking.status === "Completed" ? booking.date : "Scheduled", done: booking.status === "Completed" },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? "bg-[#ECFDF5]" : "bg-gray-100"}`}>
                <CheckCircle size={16} className={step.done ? "text-[#10B981]" : "text-gray-300"} />
              </div>
              <div className="flex-1">
                <p className={`${step.done ? "text-[#14213D]" : "text-gray-400"}`} style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: step.done ? 600 : 400 }}>{step.step}</p>
                <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{step.time}</p>
              </div>
              {step.done && (
                <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#065F46]" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}>Done</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Payment Details */}
      {payment && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard size={16} className="text-[#3B82F6]" />
            <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Payment Details</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Payment ID",  value: payment.id      },
              { label: "Amount",      value: `$${payment.amount}` },
              { label: "Method",      value: payment.method  },
              { label: "Status",      value: payment.status  },
            ].map(item => (
              <div key={item.label} className="p-3 rounded-xl bg-[#F8F9FA]">
                <p className="text-gray-400 mb-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{item.label}</p>
                <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 600 }}>
                  {item.label === "Status" ? (
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${payment.status === "Paid" ? "bg-[#ECFDF5] text-[#065F46]" : "bg-[#FFFBEB] text-[#92400E]"}`}>
                      {item.value}
                    </span>
                  ) : item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Actions</h3>
        <div className="flex flex-wrap gap-3">
          {booking.status === "Pending" && (
            <button className="px-5 py-2.5 rounded-xl bg-[#ECFDF5] hover:bg-green-100 text-[#065F46] transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
              ✓ Confirm Booking
            </button>
          )}
          <button className="px-5 py-2.5 rounded-xl bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            📧 Send Confirmation Email
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-[#FFF3CD] hover:bg-yellow-100 text-[#856404] transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            📋 Download Receipt
          </button>
          {booking.status !== "Completed" && (
            <button className="px-5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
              ✕ Cancel Booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
