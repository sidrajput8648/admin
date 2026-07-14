import { useState } from "react";
import { Send, Bell, Mail, Smartphone, CheckCircle } from "lucide-react";
import { toast } from "../shared/Toast";

const channels = ["Parents", "Vendors", "Admins", "All Users"];
const types = ["Push Notification", "Email", "Both"];

const initialNotifs = [
  { title: "Summer Camp Registration Open!", sent: "Jun 14, 2024 · 10:00 AM", recipients: "All Parents", type: "Email + Push", reach: 3847 },
  { title: "New Vendor Onboarded: Dallas Language Center", sent: "Jun 13, 2024 · 2:30 PM", recipients: "All Users", type: "Push", reach: 5102 },
  { title: "Platform Maintenance - Jun 16 12:00 AM", sent: "Jun 12, 2024 · 11:00 AM", recipients: "All Users", type: "Email + Push", reach: 5102 },
  { title: "Admin: Weekly performance report available", sent: "Jun 10, 2024 · 9:00 AM", recipients: "Admins", type: "Email", reach: 2 },
];

export function SANotifications() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [channel, setChannel] = useState("All Users");
  const [notifType, setNotifType] = useState("Both");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [notifs, setNotifs] = useState(initialNotifs);

  const handleSend = () => {
    if (!title.trim()) { toast("error", "Please enter a notification title."); return; }
    if (!message.trim()) { toast("error", "Please write a message before sending."); return; }
    setSending(true);
    setTimeout(() => {
      const now = new Date();
      const timeStr = `${now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · ${now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
      setNotifs(n => [{
        title,
        sent: timeStr,
        recipients: channel,
        type: notifType === "Both" ? "Email + Push" : notifType,
        reach: channel === "All Users" ? 5102 : channel === "Parents" ? 3847 : channel === "Vendors" ? 104 : 2,
      }, ...n]);
      setSending(false);
      setSent(true);
      toast("success", `Notification sent to ${channel}!`);
      setTitle("");
      setMessage("");
      setTimeout(() => setSent(false), 2000);
    }, 1400);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Send notification form */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-5" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Send Notification</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-[#14213D] mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>Notification Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter notification title..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
            </div>
            <div>
              <label className="block text-[#14213D] mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>Message</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your announcement message..."
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F8F9FA] outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 resize-none"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }} />
            </div>
            <div>
              <label className="block text-[#14213D] mb-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>Send To</label>
              <div className="grid grid-cols-2 gap-2">
                {channels.map((c) => (
                  <button key={c} onClick={() => setChannel(c)}
                    className={`py-2.5 rounded-xl border transition-colors ${channel === c ? "bg-[#FFC107] border-[#FFC107] text-[#14213D]" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[#14213D] mb-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>Notification Type</label>
              <div className="grid grid-cols-3 gap-2">
                {types.map((t) => (
                  <button key={t} onClick={() => setNotifType(t)}
                    className={`py-2.5 rounded-xl border transition-colors flex items-center justify-center gap-1.5 ${notifType === t ? "bg-[#14213D] border-[#14213D] text-white" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}>
                    {t === "Email" ? <Mail size={12} /> : t === "Push Notification" ? <Smartphone size={12} /> : <Bell size={12} />}
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={handleSend}
              disabled={sending || sent}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-colors shadow-sm disabled:opacity-70"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}
            >
              {sending ? (
                <span className="w-4 h-4 border-2 border-[#14213D]/30 border-t-[#14213D] rounded-full animate-spin" />
              ) : sent ? (
                <CheckCircle size={15} />
              ) : (
                <Send size={15} />
              )}
              {sending ? "Sending…" : sent ? "Sent!" : "Send Notification"}
            </button>
          </div>
        </div>

        {/* Recent notifications */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-5" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Recent Notifications</h3>
          <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1">
            {notifs.map((notif, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#F8F9FA] hover:bg-[#FFF3CD]/50 transition-colors">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF3CD] flex items-center justify-center flex-shrink-0">
                    <Bell size={14} className="text-[#FFC107]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{notif.title}</p>
                    <p className="text-gray-400 mt-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{notif.sent}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="px-2 py-0.5 bg-[#14213D] text-white rounded-full" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 500 }}>{notif.recipients}</span>
                  <span className="px-2 py-0.5 bg-[#FFF3CD] text-[#856404] rounded-full" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 500 }}>{notif.type}</span>
                  <span className="text-gray-400 ml-auto" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>{notif.reach.toLocaleString()} reached</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
