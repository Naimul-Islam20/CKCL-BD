import DashboardSidebar from "@/components/layout/sidebar/dashboard-sidebar";

export const metadata = {
  title: "Dashboard | CKCL",
  description: "Manage your CKCL member account",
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
