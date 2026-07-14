import { useState, useCallback } from "react";
import "../styles/globals.css";
import { ToastContainer } from "./components/shared/Toast";
import { Login } from "./components/Login";
import { Sidebar } from "./components/Sidebar";
import { PageHeader } from "./components/shared/PageHeader";

// Super Admin screens
import { SADashboard }      from "./components/superadmin/SADashboard";
import { SAUsers }          from "./components/superadmin/SAUsers";
import { SAVendors }        from "./components/superadmin/SAVendors";
import { SAActivities }     from "./components/superadmin/SAActivities";
import { SABookings }       from "./components/superadmin/SABookings";
import { SAPayments }       from "./components/superadmin/SAPayments";
import { SAReviews }        from "./components/superadmin/SAReviews";
import { SAAnalytics }      from "./components/superadmin/SAAnalytics";
import { SASettings }       from "./components/superadmin/SASettings";
import { SAProfile }        from "./components/superadmin/SAProfile";
import { SAChangePassword } from "./components/superadmin/SAChangePassword";
import { SAHelpSupport }    from "./components/superadmin/SAHelpSupport";

// Detail pages
import { SAParentDetail }   from "./components/superadmin/SAParentDetail";
import { SAChildDetail }    from "./components/superadmin/SAChildDetail";
import { SAVendorDetail }   from "./components/superadmin/SAVendorDetail";
import { SABookingDetail }  from "./components/superadmin/SABookingDetail";
import { SAPaymentDetail }  from "./components/superadmin/SAPaymentDetail";
import { SAReviewDetail }   from "./components/superadmin/SAReviewDetail";

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  "sa-dashboard":      { title: "Super Admin Dashboard",  subtitle: "Complete platform overview" },
  "sa-parents":        { title: "Parent Management",      subtitle: "View and manage all registered parents" },
  "sa-children":       { title: "Child Management",       subtitle: "Child profiles, interests and growth tracking" },
  "sa-vendors":        { title: "Vendor Management",      subtitle: "All vendors, verification status and documents" },
  "sa-activities":     { title: "Activity Management",    subtitle: "All listed activities across all vendors" },
  "sa-categories":     { title: "Category Management",    subtitle: "Activity categories and availability settings" },
  "sa-bookings":       { title: "Booking Management",     subtitle: "All platform bookings and scheduling" },
  "sa-payments":       { title: "Payment Management",     subtitle: "Revenue, transactions and refunds" },
  "sa-reviews":        { title: "Reviews Management",     subtitle: "Parent reviews, ratings and moderation" },
  "sa-reports":        { title: "Reports",                subtitle: "Download and export platform reports" },
  "sa-analytics":      { title: "Analytics",              subtitle: "Deep insights into platform performance" },
  "sa-notifications":  { title: "Notifications",          subtitle: "Send announcements and alerts to users" },
  "sa-audit":          { title: "Audit Logs",             subtitle: "Login, action, and security activity logs" },
  "sa-settings":       { title: "Platform Settings",      subtitle: "Configure platform, payments, security and AI" },
  "sa-profile":        { title: "My Profile",             subtitle: "Personal info, security and activity history" },
  "sa-change-password":{ title: "Change Password",        subtitle: "Update your security credentials" },
  "sa-help-support":   { title: "Help & Support",         subtitle: "Find answers and contact support" },
  "sa-parent-detail":  { title: "Parent Details",         subtitle: "Full profile, bookings, payments and reviews" },
  "sa-child-detail":   { title: "Child Details",          subtitle: "Profile, growth scores, badges and AI insights" },
  "sa-vendor-detail":  { title: "Vendor Details",         subtitle: "Profile, activities, reviews and revenue" },
  "sa-booking-detail": { title: "Booking Details",        subtitle: "Full booking information and timeline" },
  "sa-payment-detail": { title: "Payment Details",        subtitle: "Transaction details and receipt" },
  "sa-review-detail":  { title: "Review Details",         subtitle: "Full review, sentiment analysis and moderation" },
};

const ROOT_PAGES = new Set([
  "sa-dashboard","sa-vendors","sa-users","sa-activities","sa-bookings",
  "sa-payments","sa-reviews","sa-analytics","sa-settings","sa-profile",
  "sa-change-password", "sa-help-support", "sa-parents","sa-children"
]);

interface DetailState {
  parentId?: number;
  childId?: number;
  vendorId?: number;
  bookingId?: string;
  paymentId?: string;
  reviewId?: number;
}

export default function App() {
  const [auth, setAuth] = useState<{ email: string } | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [detailState, setDetailState] = useState<DetailState>({});

  const currentPage = history[history.length - 1] ?? "";

  const navigate = useCallback((page: string) => {
    setHistory(h => ROOT_PAGES.has(page) ? [page] : [...h, page]);
  }, []);

  const goBack = useCallback(() => {
    setHistory(h => h.length > 1 ? h.slice(0, -1) : h);
  }, []);

  const handleLogin = (_role: "superadmin", email: string) => {
    setAuth({ email });
    setHistory(["sa-dashboard"]);
  };

  const handleLogout = () => { setAuth(null); setHistory([]); };

  // Navigation helpers for detail pages
  const viewParent = (id: number) => { setDetailState(s => ({ ...s, parentId: id })); navigate("sa-parent-detail"); };
  const viewChild  = (id: number) => { setDetailState(s => ({ ...s, childId: id }));  navigate("sa-child-detail");  };
  const viewVendor = (id: number) => { setDetailState(s => ({ ...s, vendorId: id })); navigate("sa-vendor-detail"); };
  const viewBooking= (id: string) => { setDetailState(s => ({ ...s, bookingId: id }));navigate("sa-booking-detail");};
  const viewPayment= (id: string) => { setDetailState(s => ({ ...s, paymentId: id }));navigate("sa-payment-detail");};
  const viewReview = (id: number) => { setDetailState(s => ({ ...s, reviewId: id })); navigate("sa-review-detail"); };

  if (!auth) return <Login onLogin={handleLogin} />;

  const meta = pageMeta[currentPage] ?? { title: "", subtitle: "" };
  const canGoBack = history.length > 1;

  const renderPage = () => {
    switch (currentPage) {
      case "sa-dashboard":     return <SADashboard onNavigate={navigate} />;
      case "sa-users":         return <SAUsers onViewParent={viewParent} onViewChild={viewChild} />;
      case "sa-parents":       return <SAUsers onViewParent={viewParent} onViewChild={viewChild} initialTab="parents" />;
      case "sa-children":      return <SAUsers onViewParent={viewParent} onViewChild={viewChild} initialTab="children" />;
      case "sa-vendors":       return <SAVendors onView={viewVendor} />;
      case "sa-activities":    return <SAActivities onAddActivity={() => {}} />;
      case "sa-bookings":      return <SABookings onView={viewBooking} />;
      case "sa-payments":      return <SAPayments onView={viewPayment} />;
      case "sa-reviews":       return <SAReviews onView={viewReview} />;
      case "sa-analytics":     return <SAAnalytics />;
      case "sa-settings":      return <SASettings />;
      case "sa-profile":       return <SAProfile onLogout={handleLogout} />;
      case "sa-change-password":return <SAChangePassword />;
      case "sa-help-support":   return <SAHelpSupport />;
      case "sa-parent-detail": return detailState.parentId  ? <SAParentDetail  parentId={detailState.parentId}   onBack={goBack} /> : null;
      case "sa-child-detail":  return detailState.childId   ? <SAChildDetail   childId={detailState.childId}     onBack={goBack} /> : null;
      case "sa-vendor-detail": return detailState.vendorId  ? <SAVendorDetail  vendorId={detailState.vendorId}   onBack={goBack} /> : null;
      case "sa-booking-detail":return detailState.bookingId ? <SABookingDetail bookingId={detailState.bookingId} onBack={goBack} /> : null;
      case "sa-payment-detail":return detailState.paymentId ? <SAPaymentDetail paymentId={detailState.paymentId} onBack={goBack} /> : null;
      case "sa-review-detail": return detailState.reviewId  ? <SAReviewDetail  reviewId={detailState.reviewId}   onBack={goBack} /> : null;
      default:                 return null;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#F8F9FA" }}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={navigate}
        onLogout={handleLogout}
        userEmail={auth.email}
        onCollapseChange={setSidebarCollapsed}
      />
      <div
        className="flex flex-col overflow-hidden transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? "64px" : "256px", flex: 1, minWidth: 0 }}
      >
        <PageHeader
          title={meta.title}
          subtitle={meta.subtitle}
          userEmail={auth.email}
          role="superadmin"
          canGoBack={canGoBack}
          onBack={goBack}
          onNavigate={navigate}
          onLogout={handleLogout}
        />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
