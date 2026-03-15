"use client";

import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/store";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/analytics": "Analytics",
  "/users": "User Management",
  "/settings": "Settings",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "Dashboard";

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <Header title={title} />
      <main
        className={cn(
          "pt-16 transition-all duration-300 pl-0 lg:pl-60"
        )}
      >
        <div className="p-3 sm:p-6">{children}</div>
      </main>
    </div>
  );
}
