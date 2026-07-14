import { useState } from "react";
import { FileText, Download, FileSpreadsheet, Users, Store, CalendarCheck, DollarSign, Activity, CheckCircle } from "lucide-react";
import { toast } from "../shared/Toast";

const reports = [
  { title: "Parent Report", description: "Complete list of registered parents with booking history, locations, and activity preferences.", icon: Users, color: "#3B82F6", bg: "#EFF6FF", rows: "3,847 records" },
  { title: "Vendor Report", description: "Vendor profiles, verification status, ratings, revenue breakdown, and activity listings.", icon: Store, color: "#10B981", bg: "#ECFDF5", rows: "104 records" },
  { title: "Booking Report", description: "All bookings with status, payment info, cancellations, and attendance tracking.", icon: CalendarCheck, color: "#8B5CF6", bg: "#EDE9FE", rows: "12,483 records" },
  { title: "Revenue Report", description: "Monthly and yearly revenue breakdown by category, vendor, and location.", icon: DollarSign, color: "#FFC107", bg: "#FFF3CD", rows: "YTD: $842,340" },
  { title: "Activity Performance Report", description: "Top performing activities by enrollment, ratings, and revenue generation.", icon: Activity, color: "#F59E0B", bg: "#FFFBEB", rows: "148 activities" },
];

const scheduledReports = [
  { name: "Weekly Revenue Summary", frequency: "Every Monday · 8:00 AM", nextRun: "Jun 17, 2024", format: "PDF" },
  { name: "Monthly Parent Activity Report", frequency: "1st of Month · 9:00 AM", nextRun: "Jul 1, 2024", format: "Excel" },
  { name: "Vendor Performance Digest", frequency: "Every Friday · 6:00 PM", nextRun: "Jun 21, 2024", format: "PDF" },
];

export function SAReports() {
  const [downloaded, setDownloaded] = useState<Record<string, string>>({});

  const handleDownload = (title: string, format: "PDF" | "Excel") => {
    const key = `${title}-${format}`;
    setDownloaded(d => ({ ...d, [key]: "loading" }));
    setTimeout(() => {
      setDownloaded(d => ({ ...d, [key]: "done" }));
      toast("success", `${title} (${format}) downloaded successfully!`);
      setTimeout(() => setDownloaded(d => { const n = { ...d }; delete n[key]; return n; }), 2500);
    }, 1200);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((report) => {
          const Icon = report.icon;
          const pdfKey = `${report.title}-PDF`;
          const xlKey = `${report.title}-Excel`;
          return (
            <div key={report.title} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-all">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: report.bg }}>
                  <Icon size={22} style={{ color: report.color }} />
                </div>
                <div>
                  <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 700 }}>{report.title}</h3>
                  <span className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{report.rows}</span>
                </div>
              </div>
              <p className="text-gray-500 mb-5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.6 }}>{report.description}</p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleDownload(report.title, "PDF")}
                  disabled={!!downloaded[pdfKey]}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#14213D] hover:bg-[#1a2a4a] text-white transition-colors disabled:opacity-70"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: 600 }}
                >
                  {downloaded[pdfKey] === "loading" ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : downloaded[pdfKey] === "done" ? (
                    <CheckCircle size={14} />
                  ) : (
                    <Download size={14} />
                  )}
                  {downloaded[pdfKey] === "loading" ? "Generating…" : downloaded[pdfKey] === "done" ? "Downloaded!" : "Download PDF"}
                </button>
                <button
                  onClick={() => handleDownload(report.title, "Excel")}
                  disabled={!!downloaded[xlKey]}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FFF3CD] hover:bg-[#FFF0B3] text-[#856404] transition-colors disabled:opacity-70"
                  style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: 600 }}
                >
                  {downloaded[xlKey] === "loading" ? (
                    <span className="w-4 h-4 border-2 border-[#856404]/30 border-t-[#856404] rounded-full animate-spin" />
                  ) : downloaded[xlKey] === "done" ? (
                    <CheckCircle size={14} />
                  ) : (
                    <FileSpreadsheet size={14} />
                  )}
                  {downloaded[xlKey] === "loading" ? "Exporting…" : downloaded[xlKey] === "done" ? "Exported!" : "Export Excel"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scheduled reports */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Scheduled Reports</h3>
        <div className="space-y-3">
          {scheduledReports.map((report, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-[#F8F9FA] hover:bg-[#FFF3CD]/40 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FFF3CD] flex items-center justify-center">
                  <FileText size={14} className="text-[#FFC107]" />
                </div>
                <div>
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{report.name}</p>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{report.frequency}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>Next: {report.nextRun}</p>
                  <span className="px-2 py-0.5 rounded-full bg-[#FFF3CD] text-[#856404]" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600 }}>{report.format}</span>
                </div>
                <button
                  onClick={() => handleDownload(report.name, report.format as "PDF" | "Excel")}
                  className="p-2 rounded-lg hover:bg-[#14213D] hover:text-white text-gray-400 transition-colors"
                  title="Download now"
                >
                  <Download size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
