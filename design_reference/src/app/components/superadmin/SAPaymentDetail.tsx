import { ArrowLeft, CreditCard, User, CalendarCheck, CheckCircle, Clock, DollarSign, FileText } from "lucide-react";
import { PAYMENTS, BOOKINGS } from "../../data/demoData";

interface Props {
  paymentId: string;
  onBack: () => void;
}

export function SAPaymentDetail({ paymentId, onBack }: Props) {
  const payment = PAYMENTS.find(p => p.id === paymentId);
  if (!payment) return null;

  const booking = BOOKINGS.find(b => b.id === payment.booking);

  return (
    <div className="p-6 space-y-6">
      {/* Back */}
      <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
        <ArrowLeft size={15} /> Back to Payments
      </button>

      {/* Payment Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "24px", fontWeight: 800, color: "#FFC107" }}>{payment.id}</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${payment.status === "Paid" ? "bg-[#ECFDF5] text-[#065F46]" : "bg-[#FFFBEB] text-[#92400E]"}`}>
                {payment.status}
              </span>
            </div>
            <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>Transaction Date: {payment.date}</p>
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Linked Booking: {payment.booking}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Transaction Amount</p>
            <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "40px", fontWeight: 900, color: "#14213D" }}>${payment.amount}</p>
            <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>via {payment.method}</p>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Payment Info */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard size={16} className="text-[#3B82F6]" />
            <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Payment Information</h3>
          </div>
          <div className="space-y-3">
            {[
              { label: "Payment ID",      value: payment.id       },
              { label: "Parent",          value: payment.parent   },
              { label: "Activity",        value: payment.activity },
              { label: "Amount",          value: `$${payment.amount}` },
              { label: "Payment Method",  value: payment.method   },
              { label: "Transaction Date",value: payment.date     },
              { label: "Status",          value: payment.status   },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{item.label}</span>
                <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
                  {item.label === "Status" ? (
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${payment.status === "Paid" ? "bg-[#ECFDF5] text-[#065F46]" : "bg-[#FFFBEB] text-[#92400E]"}`}>
                      {item.value}
                    </span>
                  ) : item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Info */}
        {booking && (
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <CalendarCheck size={16} className="text-[#8B5CF6]" />
              <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Linked Booking</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: "Booking ID", value: booking.id       },
                { label: "Parent",     value: booking.parent   },
                { label: "Child",      value: booking.child    },
                { label: "Activity",   value: booking.activity },
                { label: "Vendor",     value: booking.vendor   },
                { label: "Date",       value: booking.date     },
                { label: "Status",     value: booking.status   },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{item.label}</span>
                  <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Transaction Receipt */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <FileText size={16} className="text-[#FFC107]" />
          <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Transaction Receipt</h3>
        </div>
        <div className="border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎪</span>
              <div>
                <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "16px", fontWeight: 700, color: "#14213D" }}>Giggle Grove</p>
                <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>Dallas, Texas · gigglegrove.com</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>Receipt #</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, color: "#14213D" }}>{payment.id}</p>
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{payment.activity}</span>
              <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>${payment.amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>Processing Fee</span>
              <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>$0.00</span>
            </div>
          </div>
          <div className="flex justify-between pt-4 border-t border-gray-100">
            <span style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 700, color: "#14213D" }}>Total Paid</span>
            <span style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 800, color: "#10B981" }}>${payment.amount}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button className="px-5 py-2.5 rounded-xl bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            📧 Email Receipt
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-[#FFF3CD] hover:bg-yellow-100 text-[#856404] transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
            📥 Download PDF
          </button>
          {payment.status === "Paid" && (
            <button className="px-5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
              ↩ Process Refund
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
