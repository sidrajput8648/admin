import { DollarSign, TrendingUp, RefreshCw, AlertCircle, Download } from "lucide-react";
import { Badge } from "../shared/Badge";

const transactions = [
  { id: "TXN-9821", parent: "Sarah Johnson", activity: "Junior Robotics Camp", amount: 149, date: "Jun 15, 2024", status: "Completed" },
  { id: "TXN-9820", parent: "Michael Chen", activity: "Young Coders Python", amount: 179, date: "Jun 15, 2024", status: "Completed" },
  { id: "TXN-9819", parent: "Aisha Patel", activity: "Junior Soccer League", amount: 125, date: "Jun 14, 2024", status: "Refunded" },
  { id: "TXN-9818", parent: "Emily Rodriguez", activity: "Ballet Fundamentals", amount: 89, date: "Jun 14, 2024", status: "Completed" },
  { id: "TXN-9817", parent: "James Wilson", activity: "Piano for Beginners", amount: 95, date: "Jun 13, 2024", status: "Pending" },
];

const refundRequests = [
  { id: "REF-023", parent: "Aisha Patel", activity: "Junior Soccer League", amount: 125, reason: "Activity cancelled by vendor", status: "Approved" },
  { id: "REF-022", parent: "David Kim", activity: "Watercolor Workshop", amount: 69, reason: "Child illness — missed 3 sessions", status: "Pending" },
];

export function ADPayments() {
  return (
    <div className="p-6 space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Monthly Revenue", value: "$29,400", icon: DollarSign, color: "#FFC107", bg: "#FFF3CD" },
          { label: "This Week", value: "$6,840", icon: TrendingUp, color: "#10B981", bg: "#ECFDF5" },
          { label: "Pending", value: "$1,240", icon: AlertCircle, color: "#F59E0B", bg: "#FFFBEB" },
          { label: "Refunds", value: "$445", icon: RefreshCw, color: "#EF4444", bg: "#FEF2F2" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-white rounded-2xl p-5 border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: item.bg }}>
                  <Icon size={18} style={{ color: item.color }} />
                </div>
              </div>
              <p className="text-gray-500 mb-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{item.label}</p>
              <p className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "20px", fontWeight: 700 }}>{item.value}</p>
            </div>
          );
        })}
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Transactions</h3>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FFF3CD] text-[#856404]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
            <Download size={13} /> Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F8F9FA]">
                {["ID", "Parent", "Activity", "Amount", "Date", "Status"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} className="border-t border-gray-50 hover:bg-[#F8F9FA] transition-colors">
                  <td className="px-5 py-3.5"><span className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 700 }}>{txn.id}</span></td>
                  <td className="px-5 py-3.5"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>{txn.parent}</span></td>
                  <td className="px-5 py-3.5"><span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{txn.activity}</span></td>
                  <td className="px-5 py-3.5"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700 }}>${txn.amount}</span></td>
                  <td className="px-5 py-3.5"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{txn.date}</span></td>
                  <td className="px-5 py-3.5"><Badge variant={txn.status === "Completed" ? "success" : txn.status === "Pending" ? "warning" : "danger"}>{txn.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Refund requests */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Refund Requests</h3>
        <div className="space-y-3">
          {refundRequests.map((req) => (
            <div key={req.id} className="flex items-center justify-between p-4 rounded-xl bg-[#F8F9FA]">
              <div>
                <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{req.id} · {req.parent}</p>
                <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{req.activity} · {req.reason}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 700 }}>${req.amount}</span>
                <Badge variant={req.status === "Approved" ? "success" : "warning"}>{req.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
