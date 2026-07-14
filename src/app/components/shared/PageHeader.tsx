import { useState, useRef, useEffect, type ReactNode } from "react";
import { Bell, ArrowLeft, Check, User, Settings, Key, HelpCircle, LogOut } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  userEmail: string;
  role: "superadmin" | "admin";
  canGoBack?: boolean;
  onBack?: () => void;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
}

const DUMMY_NOTIFICATIONS = [
  { id: 1, title: "New Vendor Registration", description: "A new vendor 'Kids Playground' has registered.", time: "2 min ago", unread: true },
  { id: 2, title: "Payment Received", description: "Payment of $150 received from John Doe.", time: "1 hour ago", unread: true },
  { id: 3, title: "System Update", description: "Platform maintenance scheduled for tonight.", time: "5 hours ago", unread: false },
];

export function PageHeader({
  title, subtitle, actions, userEmail, role, canGoBack, onBack, onNavigate, onLogout,
}: PageHeaderProps) {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        {canGoBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 hover:bg-[#FFF3CD] hover:border-[#FFC107] text-gray-500 hover:text-[#14213D] transition-all flex-shrink-0 group"
            title="Go back"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>Back</span>
          </button>
        )}
        <div className="min-w-0">
          <h1
            className="text-[#14213D] truncate"
            style={{ fontFamily: "Poppins, sans-serif", fontSize: "20px", fontWeight: 700 }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-500 mt-0.5 truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        {actions}
        
        {/* Notification Container */}
        <div className="relative" ref={notificationRef}>
          <button 
            type="button"
            onClick={() => setIsNotificationOpen(prev => !prev)}
            className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FFC107]" />
          </button>
          
          {isNotificationOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 600 }}>Notifications</span>
                <button className="flex items-center gap-1 text-[#0066FF] hover:text-[#0052CC] transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
                  <Check size={14} /> Mark all as read
                </button>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {DUMMY_NOTIFICATIONS.map(notification => (
                  <div key={notification.id} className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${notification.unread ? 'bg-blue-50/20' : ''}`}>
                    <div className="flex justify-between items-start mb-1">
                      <h4 className={`text-[#14213D] ${notification.unread ? 'font-semibold' : 'font-medium'}`} style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
                        {notification.title}
                      </h4>
                      <span className="text-gray-400 whitespace-nowrap ml-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>
                        {notification.time}
                      </span>
                    </div>
                    <p className="text-gray-500 line-clamp-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
                      {notification.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-gray-100 bg-gray-50/50 text-center">
                <button className="text-[#14213D] hover:text-[#FFC107] transition-colors w-full" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Container */}
        <div className="relative" ref={profileRef}>
          <div 
            className="flex items-center gap-2 pl-3 border-l border-gray-100 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setIsProfileOpen(prev => !prev)}
          >
            <div className="w-8 h-8 rounded-full bg-[#FFC107] flex items-center justify-center flex-shrink-0">
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#14213D" }}>
                {userEmail[0]?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="hidden sm:block">
              <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>
                {role === "superadmin" ? "Super Admin" : "Admin"}
              </p>
              <p className="text-gray-400 truncate max-w-[120px]" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>
                {userEmail}
              </p>
            </div>
          </div>
          
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden z-50">
              <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                <p className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 600 }}>
                  Admin User
                </p>
                <p className="text-gray-500 mt-0.5 truncate" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>
                  {userEmail}
                </p>
                <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded text-[#14213D] bg-[#FFC107]/20" style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600 }}>
                  {role === "superadmin" ? "Super Admin" : "Admin"}
                </div>
              </div>
              <div className="py-2">
                <button 
                  onClick={() => { onNavigate?.("sa-profile"); setIsProfileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 active:bg-gray-100 text-gray-700 transition-colors cursor-pointer" 
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
                >
                  <User size={16} className="text-gray-400" /> My Profile
                </button>
                <button 
                  onClick={() => { onNavigate?.("sa-settings"); setIsProfileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 active:bg-gray-100 text-gray-700 transition-colors cursor-pointer" 
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
                >
                  <Settings size={16} className="text-gray-400" /> Account Settings
                </button>
                <button 
                  onClick={() => { onNavigate?.("sa-change-password"); setIsProfileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 active:bg-gray-100 text-gray-700 transition-colors cursor-pointer" 
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
                >
                  <Key size={16} className="text-gray-400" /> Change Password
                </button>
                <button 
                  onClick={() => { onNavigate?.("sa-help-support"); setIsProfileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 active:bg-gray-100 text-gray-700 transition-colors cursor-pointer" 
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
                >
                  <HelpCircle size={16} className="text-gray-400" /> Help & Support
                </button>
              </div>
              <div className="py-2 border-t border-gray-100">
                <button 
                  onClick={() => { onLogout?.(); setIsProfileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-red-50 active:bg-red-100 text-red-600 transition-colors cursor-pointer" 
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
