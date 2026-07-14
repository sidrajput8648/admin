import { FileText, Download, FileSpreadsheet, Store, CalendarCheck, DollarSign } from "lucide-react";

const reports = [
  { title: "Vendor Report", description: "All assigned vendors with verification status, ratings, and activity listings for your area.", icon: Store, color: "#10B981", bg: "#ECFDF5", rows: "34 vendors" },
  { title: "Booking Report", description: "Complete booking history across all assigned vendors with status and payment details.", icon: CalendarCheck, color: "#8B5CF6", bg: "#EDE9FE", rows: "2,847 bookings" },
  { title: "Revenue Report", description: "Monthly revenue breakdown by vendor and activity category in your assigned area.", icon: DollarSign, color: "#FFC107", bg: "#FFF3CD", rows: "$29,400 this month" },
];

export function ADReports() {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <div key={report.title} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: report.bg }}>
                  <Icon size={22} style={{ color: report.color }} />
                </div>
                <div>
                  <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 700 }}>{report.title}</h3>
                  <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{report.rows}</span>
                </div>
              </div>
              <p className="text-gray-500 mb-5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.6 }}>{report.description}</p>
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#14213D] hover:bg-[#1a2a4a] text-white transition-colors"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: 600 }}>
                  <Download size={13} /> PDF
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#FFF3CD] hover:bg-[#FFF0B3] text-[#856404] transition-colors"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: 600 }}>
                  <FileSpreadsheet size={13} /> Excel
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
