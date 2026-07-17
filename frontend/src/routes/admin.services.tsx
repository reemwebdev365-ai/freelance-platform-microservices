import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/services")({
  component: AdminServices,
});

function AdminServices() {
  const { services, approveService, rejectService } = useStore();
  const pending = services.filter((s) => s.status === "pending");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Pending Service Posts</h1>
      {pending.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card p-12 text-center text-muted-foreground">
          No pending services 🎉
        </div>
      ) : (
        <div className="space-y-3">
          {pending.map((s) => (
            <div key={s.id} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-sm)]">
              <img src={s.images[0]} alt={s.title} className="h-20 w-28 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{s.title}</div>
                <div className="text-sm text-muted-foreground">{s.providerName} · {s.category} · ${s.price}</div>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{s.description}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button size="sm" variant="outline" onClick={() => { rejectService(s.id); toast.success("Rejected"); }}>Reject</Button>
                <Button size="sm" onClick={() => { approveService(s.id); toast.success("Approved"); }}>Approve</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}