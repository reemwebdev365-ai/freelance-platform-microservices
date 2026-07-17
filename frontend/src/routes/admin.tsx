import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { LayoutDashboard, ShieldCheck, FileCheck } from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { currentUser } = useStore();
  const navigate = useNavigate();
  useEffect(() => {
    if (!currentUser || currentUser.role !== "admin") navigate({ to: "/login" });
  }, [currentUser, navigate]);

  return (
    <DashboardLayout
      title="Admin"
      items={[
        { to: "/admin", label: "Overview", icon: LayoutDashboard },
        { to: "/admin/providers", label: "Pending Providers", icon: ShieldCheck },
        { to: "/admin/services", label: "Pending Services", icon: FileCheck },
      ]}
    >
      <Outlet />
    </DashboardLayout>
  );
}