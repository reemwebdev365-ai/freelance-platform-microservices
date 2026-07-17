import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Inbox, LayoutGrid, MessageSquare } from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/provider")({
  component: ProviderLayout,
});

function ProviderLayout() {
  const { currentUser } = useStore();
  const navigate = useNavigate();
  useEffect(() => {
    if (!currentUser || currentUser.role !== "provider") navigate({ to: "/login" });
    else if (currentUser.status === "pending") navigate({ to: "/pending-approval" });
  }, [currentUser, navigate]);

  return (
    <DashboardLayout
      title="Provider"
      items={[
        { to: "/provider", label: "My Services", icon: LayoutGrid },
        { to: "/provider/requests", label: "Incoming Requests", icon: Inbox },
        { to: "/provider/messages", label: "Messages", icon: MessageSquare },
      ]}
    >
      <Outlet />
    </DashboardLayout>
  );
}