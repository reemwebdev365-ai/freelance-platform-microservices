import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/pending-approval")({
  component: PendingApprovalPage,
});

function PendingApprovalPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-10 text-center shadow-[var(--shadow-md)]">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-warning/15 text-warning">
          <Clock size={28} />
        </div>
        <h1 className="text-2xl font-bold">Account pending approval</h1>
        <p className="mt-2 text-muted-foreground">
          Thanks for registering as a Service Provider! Our admin team is reviewing your account. You'll receive an email when your account is approved.
        </p>
        <div className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
          <Mail size={16} /> Approval usually takes 24–48 hours
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild variant="outline">
            <Link to="/">Back to home</Link>
          </Button>
          <Button asChild>
            <Link to="/services">Browse services</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}