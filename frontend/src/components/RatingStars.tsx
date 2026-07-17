import { Star } from "lucide-react";

export function RatingStars({
  rating,
  size = 16,
  interactive,
  onChange,
}: {
  rating: number;
  size?: number;
  interactive?: boolean;
  onChange?: (r: number) => void;
}) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = i <= Math.round(rating);
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => onChange?.(i)}
            className={interactive ? "cursor-pointer" : "cursor-default"}
            aria-label={`${i} star`}
          >
            <Star
              size={size}
              className={filled ? "fill-warning text-warning" : "text-muted-foreground/40"}
            />
          </button>
        );
      })}
    </div>
  );
}