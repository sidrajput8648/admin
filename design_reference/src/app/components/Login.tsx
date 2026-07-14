import { useState, type FormEvent } from "react";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";

interface LoginProps {
  onLogin: (role: "superadmin", email: string) => void;
}

const CREDENTIALS = {
  "superadmin@gigglegrove.com": { role: "superadmin" as const, password: "SuperAdmin@123" },
};

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const cred = CREDENTIALS[email as keyof typeof CREDENTIALS];
      if (cred && cred.password === password) {
        onLogin(cred.role, email);
      } else {
        setError("Invalid email or password. Please try again.");
      }
      setLoading(false);
    }, 800);
  };

  const handleDemoLogin = () => {
    setEmail("superadmin@gigglegrove.com");
    setPassword("SuperAdmin@123");
  };

  return (
    <div className="min-h-screen bg-[#14213D] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#FFC107] opacity-5" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-[#FFC107] opacity-5" />
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(rgba(255,193,7,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#FFC107] mb-4 shadow-2xl">
            <span className="text-3xl">🎪</span>
          </div>
          <h1 className="text-white" style={{ fontFamily: "Poppins, sans-serif", fontSize: "28px", fontWeight: 700 }}>
            Giggle Grove
          </h1>
          <p className="text-[#FFC107] mt-1" style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: 500, letterSpacing: "0.1em" }}>
            SUPER ADMIN DASHBOARD
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="mb-6">
            <h2 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "20px", fontWeight: 600 }}>
              Welcome Back
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <ShieldCheck size={14} className="text-[#FFC107]" />
              <p className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
                Secure Super Admin access — Giggle Grove Dallas
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[#14213D] mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F8F9FA] text-[#14213D] placeholder-gray-400 transition-all outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "14px" }}
              />
            </div>

            <div>
              <label className="block text-[#14213D] mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-[#F8F9FA] text-[#14213D] placeholder-gray-400 transition-all outline-none focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "14px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <span className="text-red-500" style={{ fontSize: "12px" }}>⚠️</span>
                <p className="text-red-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#FFC107] hover:bg-[#F7B500] text-[#14213D] transition-all duration-200 disabled:opacity-60 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", fontWeight: 600 }}
            >
              {loading ? "Signing in..." : "Sign In as Super Admin"}
            </button>
          </form>
        </div>

        {/* Demo credentials */}
        <div className="mt-4 rounded-xl p-4 bg-white/5 border border-white/10">
          <p className="text-white/60 mb-3" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
            🔑 DEMO CREDENTIALS
          </p>
          <button
            onClick={handleDemoLogin}
            className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
          >
            <span className="text-xl">👑</span>
            <div className="flex-1">
              <p className="text-[#FFC107]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "12px", fontWeight: 600 }}>Super Admin</p>
              <p className="text-white/50" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>superadmin@gigglegrove.com · SuperAdmin@123</p>
            </div>
            <span className="text-white/30 text-xs">Click to fill</span>
          </button>
        </div>
      </div>
    </div>
  );
}
