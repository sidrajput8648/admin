import { useState } from "react";
import { Key, ShieldAlert } from "lucide-react";
import { toast } from "../shared/Toast";

export function SAChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast("error", "Please fill in all fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast("error", "New passwords do not match.");
      return;
    }
    toast("success", "Password updated successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="p-6 space-y-6 max-w-xl mx-auto">
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#FFF3CD] flex items-center justify-center text-[#856404]">
            <Key size={20} />
          </div>
          <div>
            <h2 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "18px", fontWeight: 700 }}>
              Change Password
            </h2>
            <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
              Update your account credentials to keep it secure
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-500 mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F8F9FA] focus:border-[#FFC107] outline-none text-[#14213D] transition-colors"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-gray-500 mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F8F9FA] focus:border-[#FFC107] outline-none text-[#14213D] transition-colors"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-gray-500 mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F8F9FA] focus:border-[#FFC107] outline-none text-[#14213D] transition-colors"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
              placeholder="••••••••"
            />
          </div>

          <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-2.5">
            <ShieldAlert size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
            <p className="text-blue-700" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", lineHeight: "1.4" }}>
              Make sure your password is at least 8 characters long and contains a mix of letters, numbers, and symbols.
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] shadow-sm transition-colors cursor-pointer"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", fontWeight: 700 }}
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
