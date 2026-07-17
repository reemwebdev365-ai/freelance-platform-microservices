import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, FileCheck, Inbox, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/")({
  component: AdminOverview,
});

function AdminOverview() {
  const { users, services, requests } = useStore();
  const stats = [
    { label: "Total Users", value: users.length, icon: Users, color: "from-blue-500 to-blue-600" },
    { label: "Total Services", value: services.length, icon: Briefcase, color: "from-indigo-500 to-indigo-600" },
    { label: "Total Requests", value: requests.length, icon: Inbox, color: "from-sky-500 to-sky-600" },
    { label: "Pending Reviews", value: services.filter((s) => s.status === "pending").length + users.filter((u) => u.status === "pending").length, icon: FileCheck, color: "from-amber-500 to-amber-600" },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Overview</h1>
        <p className="text-muted-foreground">Platform stats at a glance</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => <Stat key={s.label} {...s} />)}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]">
        <h2 className="mb-3 text-lg font-semibold">Recent Activity</h2>
        <div className="space-y-2 text-sm">
          {requests.slice(0, 5).map((r) => (
            <div key={r.id} className="flex items-center justify-between border-b border-border/50 pb-2 last:border-0">
              <span><span className="font-medium">{r.clientName}</span> requested {r.serviceTitle}</span>
              <span className="text-xs text-muted-foreground">{r.createdAt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon: Icon, color }: { label: string; value: number; icon: LucideIcon; color: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
      <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${color} text-white`}>
        <Icon size={18} />
      </div>
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}