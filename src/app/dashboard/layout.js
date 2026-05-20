import DashboardSidebar from "@/components/layout/sidebar/dashboard-sidebar";

export const metadata = {
  title: "Dashboard | Kingpin",
  description: "Manage your bookings and membership at Kingpin",
};

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#F9FAFB] font-sans">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
