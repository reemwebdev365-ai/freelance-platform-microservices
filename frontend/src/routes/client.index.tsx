import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { ServiceCard } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/client/")({
  component: ClientOverview,
});

function ClientOverview() {
  const { services, requests, currentUser } = useStore();
  const myRequests = requests.filter((r) => r.clientId === currentUser?.id);
  const recommended = services.filter((s) => s.status === "published").slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {currentUser?.name}!</h1>
        <p className="text-muted-foreground">Browse top services or check on your requests.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Active Requests" value={myRequests.filter((r) => r.status === "pending" || r.status === "accepted").length} />
        <StatCard label="Completed" value={myRequests.filter((r) => r.status === "completed").length} />
        <StatCard label="Total" value={myRequests.length} />
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recommended for you</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/services">Browse all</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recommended.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-1 text-3xl font-bold">{value}</div>
    </div>
  );
}