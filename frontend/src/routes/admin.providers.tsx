import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/providers")({
  component: AdminProviders,
});

function AdminProviders() {
  const { users, approveUser, rejectUser } = useStore();
  const pending = users.filter((u) => u.role === "provider" && u.status === "pending");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Pending Provider Accounts</h1>
      {pending.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card p-12 text-center text-muted-foreground">
          No pending providers 🎉
        </div>
      ) : (
        <div className="space-y-3">
          {pending.map((u) => (
            <div key={u.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-sm)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[var(--primary-glow)] font-semibold text-primary-foreground">
                  {u.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium">{u.name}</div>
                  <div className="text-sm text-muted-foreground">{u.email}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => { rejectUser(u.id); toast.success("Provider rejected"); }}>Reject</Button>
                <Button size="sm" onClick={() => { approveUser(u.id); toast.success("Provider approved"); }}>Approve</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}