import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { RatingStars } from "@/components/RatingStars";
import { useStore } from "@/lib/store";
import type { ServiceRequest } from "@/lib/mock-data";

export const Route = createFileRoute("/client/requests")({
  component: ClientRequests,
});

const statusStyles: Record<ServiceRequest["status"], string> = {
  pending: "bg-warning/15 text-warning",
  accepted: "bg-primary/15 text-primary",
  rejected: "bg-destructive/15 text-destructive",
  completed: "bg-success/15 text-success",
};

function ClientRequests() {
  const { requests, currentUser, setRequestStatus, addReview } = useStore();
  const mine = requests.filter((r) => r.clientId === currentUser?.id);
  const [reviewing, setReviewing] = useState<ServiceRequest | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My Requests</h1>
      {mine.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card p-12 text-center text-muted-foreground">
          You haven't sent any requests yet. <Link to="/services" className="text-primary underline">Browse services</Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-sm)]">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mine.map((r) => (
                <tr key={r.id} className="border-t border-border">
                  <td className="px-4 py-3 font-medium">{r.serviceTitle}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.createdAt}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${statusStyles[r.status]}`}>{r.status}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {r.status === "accepted" && (
                      <Button size="sm" variant="outline" onClick={() => setRequestStatus(r.id, "completed")}>
                        Mark complete
                      </Button>
                    )}
                    {r.status === "completed" && (
                      <Button size="sm" variant="outline" onClick={() => { setReviewing(r); setRating(5); setComment(""); }}>
                        Leave review
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={!!reviewing} onOpenChange={(o) => !o && setReviewing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review: {reviewing?.serviceTitle}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <RatingStars rating={rating} interactive onChange={setRating} size={28} />
            <Textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share your experience..." rows={4} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setReviewing(null)}>Cancel</Button>
            <Button onClick={() => {
              if (!reviewing) return;
              addReview({ serviceId: reviewing.serviceId, rating, comment });
              toast.success("Review submitted!");
              setReviewing(null);
            }}>Submit review</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}