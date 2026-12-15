import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { CartDrawer } from "@/features/products/components/CartDrawer";
import { CommandPalette } from "@/components/layout/CommandPalette";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex h-dvh w-full overflow-hidden bg-[#09090B] text-white">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
          <Header />
          <main className="flex-1 w-full overflow-y-auto overflow-x-hidden pb-20 lg:pb-0 relative">
            <div className="mx-auto w-full max-w-[1240px] min-h-full">
              {children}
            </div>
          </main>
        </div>
        <RightSidebar />
        <MobileNav />
        <CartDrawer />
        <CommandPalette />
      </div>
    </AuthGuard>
  );
}
