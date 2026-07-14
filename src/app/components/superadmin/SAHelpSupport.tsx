import { HelpCircle, Mail, Phone, BookOpen, ChevronRight } from "lucide-react";
import { toast } from "../shared/Toast";

export function SAHelpSupport() {
  const faqs = [
    { q: "How do I approve a new vendor?", a: "Go to Vendor Management, click on the pending vendor, review their details and uploaded documents, then click 'Approve Vendor'." },
    { q: "How do I process refunds?", a: "In Payment Management, find the specific transaction, click on the transaction details, and click the 'Refund' button." },
    { q: "Can I manage categories?", a: "Yes, Category Management allows you to add, edit, or disable activity categories and configure general age-group restrictions." },
  ];

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header Info */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <HelpCircle size={20} />
          </div>
          <div>
            <h2 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 700 }}>
              Help & Support Center
            </h2>
            <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
              Find resources, FAQs, or contact our operations team
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact options */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-[#14213D] mb-3" style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 600 }}>
              Direct Support
            </h3>
            
            <div className="space-y-3">
              <button
                onClick={() => toast("info", "Opening mail client...")}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FA] hover:bg-gray-100 transition-colors text-left"
              >
                <Mail size={16} className="text-[#FFC107] flex-shrink-0" />
                <div>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>Email Support</p>
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>ops@gigglegrove.com</p>
                </div>
              </button>

              <button
                onClick={() => toast("info", "Opening dialer...")}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FA] hover:bg-gray-100 transition-colors text-left"
              >
                <Phone size={16} className="text-emerald-500 flex-shrink-0" />
                <div>
                  <p className="text-gray-400" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px" }}>Hotline</p>
                  <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>+1 (800) 555-0199</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 600 }}>
              Frequently Asked Questions
            </h3>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="p-3.5 rounded-xl border border-gray-100 hover:border-gray-200 transition-all">
                  <div className="flex items-start gap-2.5">
                    <BookOpen size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>
                        {faq.q}
                      </h4>
                      <p className="text-gray-500 mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", lineHeight: "1.5" }}>
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
