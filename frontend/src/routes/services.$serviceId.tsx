import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Clock, MessageSquare, Tag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Navbar } from "@/components/Navbar";
import { RatingStars } from "@/components/RatingStars";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/services/$serviceId")({
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { serviceId } = Route.useParams();
  const { services, reviews, currentUser, sendRequest } = useStore();
  const navigate = useNavigate();
  const service = services.find((s) => s.id === serviceId);
  const [activeImg, setActiveImg] = useState(0);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <h1 className="text-2xl font-bold">Service not found</h1>
          <Button asChild className="mt-4">
            <Link to="/services">Back to services</Link>
          </Button>
        </div>
      </div>
    );
  }

  const serviceReviews = reviews.filter((r) => r.serviceId === service.id);

  const handleRequest = () => {
    if (!currentUser) {
      toast.info("Please sign in to send a request");
      navigate({ to: "/login" });
      return;
    }
    if (currentUser.role !== "client") {
      toast.error("Only clients can send service requests");
      return;
    }
    sendRequest({
      serviceId: service.id,
      serviceTitle: service.title,
      providerId: service.providerId,
      message,
    });
    setMessage("");
    setOpen(false);
    toast.success("Request sent!");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground">
          ← Back to services
        </Link>

        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <div>
              <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                <Tag size={12} /> {service.category}
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{service.title}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[var(--primary-glow)] font-semibold text-primary-foreground">
                    {service.providerName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium">{service.providerName}</div>
                    <div className="text-xs text-muted-foreground">Service Provider</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <RatingStars rating={service.rating} />
                  <span className="text-sm font-medium">{service.rating.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">({service.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-sm)]">
              <div className="aspect-video bg-muted">
                <img src={service.images[activeImg]} alt={service.title} className="h-full w-full object-cover" />
              </div>
              {service.images.length > 1 && (
                <div className="flex gap-2 p-3">
                  {service.images.map((img, i) => (
                    <button
                      key={img}
                      onClick={() => setActiveImg(i)}
                      className={`h-16 w-20 overflow-hidden rounded-md border-2 ${
                        activeImg === i ? "border-primary" : "border-transparent opacity-70"
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]">
              <h2 className="mb-3 text-xl font-semibold">About this service</h2>
              <p className="leading-relaxed text-muted-foreground">{service.description}</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]">
              <h2 className="mb-4 text-xl font-semibold">Reviews ({serviceReviews.length})</h2>
              {serviceReviews.length === 0 ? (
                <p className="text-muted-foreground">No reviews yet.</p>
              ) : (
                <div className="space-y-4">
                  {serviceReviews.map((r) => (
                    <div key={r.id} className="border-b border-border pb-4 last:border-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-semibold">
                            {r.clientName.charAt(0)}
                          </div>
                          <span className="font-medium">{r.clientName}</span>
                        </div>
                        <RatingStars rating={r.rating} size={14} />
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
                      <div className="mt-1 text-xs text-muted-foreground">{r.createdAt}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-md)]">
              <div className="mb-4">
                <div className="text-sm text-muted-foreground">Starting at</div>
                <div className="text-3xl font-bold">${service.price}</div>
              </div>
              <div className="mb-4 flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm">
                <Clock size={16} className="text-primary" />
                Delivered in {service.deliveryDays} days
              </div>

              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full" size="lg" onClick={(e) => {
                    if (!currentUser) {
                      e.preventDefault();
                      toast.info("Please sign in to request");
                      navigate({ to: "/login" });
                    }
                  }}>
                    <MessageSquare size={16} /> Request service
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Send request to {service.providerName}</DialogTitle>
                  </DialogHeader>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your project and requirements..."
                    rows={5}
                  />
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleRequest}>Send request</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}