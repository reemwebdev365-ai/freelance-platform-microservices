import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Navbar } from "@/components/Navbar";
import { RatingStars } from "@/components/RatingStars";
import { useStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/reviews")({
  component: ReviewsPage,
  head: () => ({
    meta: [
      { title: "Reviews & Ratings | SkillBridge" },
      { name: "description", content: "Read authentic client reviews and ratings for SkillBridge service providers." },
    ],
  }),
});

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function ReviewsPage() {
  const { reviews, services, currentUser, addReview } = useStore();
  const [query, setQuery] = useState("");
  const [minRating, setMinRating] = useState("0");
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [newServiceId, setNewServiceId] = useState<string>("");

  const publishedServices = useMemo(
    () => services.filter((s) => s.status === "published"),
    [services],
  );

  const canSubmit = currentUser?.role === "client";

  const handleSubmit = () => {
    if (!canSubmit) {
      toast.error("Please log in as a client to post a review.");
      return;
    }
    if (!newServiceId) {
      toast.error("Select a service to review.");
      return;
    }
    if (!newComment.trim()) {
      toast.error("Please write a short comment.");
      return;
    }
    addReview({ serviceId: newServiceId, rating: newRating, comment: newComment.trim() });
    toast.success("Thanks! Your review has been posted.");
    setNewComment("");
    setNewRating(5);
    setNewServiceId("");
  };

  const enriched = useMemo(
    () =>
      reviews.map((r) => {
        const s = services.find((x) => x.id === r.serviceId);
        return { ...r, serviceTitle: s?.title ?? "Service", providerName: s?.providerName ?? "" };
      }),
    [reviews, services],
  );

  const filtered = enriched.filter((r) => {
    const q = query.toLowerCase();
    const matchQ =
      !q ||
      r.comment.toLowerCase().includes(q) ||
      r.clientName.toLowerCase().includes(q) ||
      r.serviceTitle.toLowerCase().includes(q);
    return matchQ && r.rating >= Number(minRating);
  });

  const avg = enriched.length
    ? enriched.reduce((s, r) => s + r.rating, 0) / enriched.length
    : 0;

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">Reviews & Ratings</h1>
          <p className="mt-2 text-muted-foreground">
            Real feedback from clients after completed services.
          </p>
          <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-border bg-card px-5 py-2 shadow-[var(--shadow-sm)]">
            <span className="text-2xl font-bold text-foreground">{avg.toFixed(1)}</span>
            <RatingStars rating={avg} size={18} />
            <span className="text-sm text-muted-foreground">{enriched.length} reviews</span>
          </div>
        </header>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <Input
            placeholder="Search reviews, clients, services..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1"
          />
          <Select value={minRating} onValueChange={setMinRating}>
            <SelectTrigger className="sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">All ratings</SelectItem>
              <SelectItem value="5">5 stars only</SelectItem>
              <SelectItem value="4">4 stars & up</SelectItem>
              <SelectItem value="3">3 stars & up</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed bg-card p-12 text-center text-muted-foreground">
            No reviews match your filters.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((r) => (
              <article
                key={r.id}
                className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-sm)]"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[var(--primary-glow)] text-sm font-semibold text-primary-foreground"
                    aria-hidden
                  >
                    {initials(r.clientName)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="truncate font-semibold text-foreground">{r.clientName}</div>
                      <RatingStars rating={r.rating} size={14} />
                    </div>
                    <div className="text-xs text-muted-foreground">{r.createdAt}</div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-foreground/90">{r.comment}</p>
                <div className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">
                  on{" "}
                  <Link
                    to="/services/$serviceId"
                    params={{ serviceId: r.serviceId }}
                    className="font-medium text-primary hover:underline"
                  >
                    {r.serviceTitle}
                  </Link>
                  {r.providerName && <> · by {r.providerName}</>}
                </div>
              </article>
            ))}
          </div>
        )}

        <section className="mt-12 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]">
          <div className="mb-4">
            <h2 className="text-xl font-bold">Share your experience</h2>
            <p className="text-sm text-muted-foreground">
              {canSubmit
                ? "Rate a service you've used and post a public review."
                : "Log in as a client to add your rating and post a review."}
            </p>
          </div>

          {canSubmit ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[var(--primary-glow)] text-sm font-semibold text-primary-foreground"
                  aria-hidden
                >
                  {initials(currentUser!.name)}
                </div>
                <div className="text-sm font-medium">{currentUser!.name}</div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Service</label>
                  <Select value={newServiceId} onValueChange={setNewServiceId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {publishedServices.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Your rating</label>
                  <div className="flex h-10 items-center">
                    <RatingStars rating={newRating} interactive onChange={setNewRating} size={26} />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Your review</label>
                <Textarea
                  rows={4}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="What did you like? How was the communication and delivery?"
                  maxLength={1000}
                />
                <div className="mt-1 text-right text-xs text-muted-foreground">
                  {newComment.length}/1000
                </div>
              </div>

              <div className="flex justify-end">
                {/* POST /api/reviews */}
                <Button onClick={handleSubmit}>Post review</Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Only signed-in clients can submit reviews.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Log in to review
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}