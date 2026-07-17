import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import type { Service } from "@/lib/mock-data";
import { RatingStars } from "./RatingStars";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      to="/services/$serviceId"
      params={{ serviceId: service.id }}
      className="group block overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={service.images[0]}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[var(--primary-glow)] text-xs font-semibold text-primary-foreground">
            {service.providerName.charAt(0)}
          </div>
          <span className="text-sm text-muted-foreground">{service.providerName}</span>
        </div>
        <h3 className="line-clamp-2 min-h-[2.75rem] font-semibold text-foreground group-hover:text-primary">
          {service.title}
        </h3>
        <div className="flex items-center gap-2 text-sm">
          <RatingStars rating={service.rating} size={14} />
          <span className="font-medium text-foreground">{service.rating.toFixed(1)}</span>
          <span className="text-muted-foreground">({service.reviewCount})</span>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock size={12} /> {service.deliveryDays}d delivery
          </span>
          <div className="text-right">
            <div className="text-xs text-muted-foreground">From</div>
            <div className="text-lg font-bold text-foreground">${service.price}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}