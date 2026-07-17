import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Inbox, MessageSquare, Search, Star } from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/client")({
  component: ClientLayout,
});

function ClientLayout() {
  const { currentUser } = useStore();
  const navigate = useNavigate();
  useEffect(() => {
    if (!currentUser || currentUser.role !== "client") navigate({ to: "/login" });
  }, [currentUser, navigate]);

  return (
    <DashboardLayout
      title="Client"
      items={[
        { to: "/client", label: "Overview", icon: Search },
        { to: "/client/requests", label: "My Requests", icon: Inbox },
        { to: "/client/reviews", label: "Reviews", icon: Star },
        { to: "/client/messages", label: "Messages", icon: MessageSquare },
      ]}
    >
      <Outlet />
    </DashboardLayout>
  );
}