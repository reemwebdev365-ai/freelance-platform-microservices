import { createFileRoute } from "@tanstack/react-router";
import { RatingStars } from "@/components/RatingStars";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/client/reviews")({
  component: ClientReviews,
});

function ClientReviews() {
  const { reviews, currentUser, services } = useStore();
  const mine = reviews.filter((r) => r.clientName === currentUser?.name);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My Reviews</h1>
      {mine.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card p-12 text-center text-muted-foreground">
          You haven't left any reviews yet.
        </div>
      ) : (
        <div className="space-y-3">
          {mine.map((r) => {
            const s = services.find((x) => x.id === r.serviceId);
            return (
              <div key={r.id} className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">{s?.title ?? "Service"}</div>
                  <RatingStars rating={r.rating} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
                <div className="mt-1 text-xs text-muted-foreground">{r.createdAt}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}