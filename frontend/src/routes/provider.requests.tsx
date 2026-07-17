import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import type { ServiceRequest } from "@/lib/mock-data";

export const Route = createFileRoute("/provider/requests")({
  component: ProviderRequests,
});

const statusStyles: Record<ServiceRequest["status"], string> = {
  pending: "bg-warning/15 text-warning",
  accepted: "bg-primary/15 text-primary",
  rejected: "bg-destructive/15 text-destructive",
  completed: "bg-success/15 text-success",
};

function ProviderRequests() {
  const { requests, currentUser, setRequestStatus } = useStore();
  const mine = requests.filter((r) => r.providerId === currentUser?.id);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Incoming Requests</h1>
      {mine.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card p-12 text-center text-muted-foreground">
          No incoming requests yet.
        </div>
      ) : (
        <div className="space-y-3">
          {mine.map((r) => (
            <div key={r.id} className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{r.serviceTitle}</h3>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${statusStyles[r.status]}`}>{r.status}</span>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    From <span className="font-medium text-foreground">{r.clientName}</span> · {r.createdAt}
                  </div>
                  <p className="mt-2 text-sm">{r.message}</p>
                </div>
                {r.status === "pending" && (
                  <div className="flex shrink-0 gap-2">
                    <Button size="sm" variant="outline" onClick={() => { setRequestStatus(r.id, "rejected"); toast.success("Request rejected"); }}>
                      Reject
                    </Button>
                    <Button size="sm" onClick={() => { setRequestStatus(r.id, "accepted"); toast.success("Request accepted"); }}>
                      Accept
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}