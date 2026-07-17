import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { CATEGORIES } from "@/lib/mock-data";

type SearchParams = { search?: string; category?: string };

export const Route = createFileRoute("/services")({
  validateSearch: (s: Record<string, unknown>): SearchParams => ({
    search: typeof s.search === "string" ? s.search : undefined,
    category: typeof s.category === "string" ? s.category : undefined,
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { services } = useStore();
  const initial = Route.useSearch();
  const [query, setQuery] = useState(initial.search ?? "");
  const [selectedCats, setSelectedCats] = useState<string[]>(initial.category ? [initial.category] : []);
  const [maxPrice, setMaxPrice] = useState(500);
  const [minRating, setMinRating] = useState(0);

  const filtered = useMemo(() => {
    return services
      .filter((s) => s.status === "published")
      .filter((s) => (query ? (s.title + s.description + s.providerName).toLowerCase().includes(query.toLowerCase()) : true))
      .filter((s) => (selectedCats.length ? selectedCats.includes(s.category) : true))
      .filter((s) => s.price <= maxPrice)
      .filter((s) => s.rating >= minRating);
  }, [services, query, selectedCats, maxPrice, minRating]);

  const toggleCat = (c: string) =>
    setSelectedCats((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Browse services</h1>
          <p className="mt-1 text-muted-foreground">{filtered.length} services available</p>
        </div>

        <div className="relative mb-6">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services..."
            className="h-12 rounded-xl pl-11"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="space-y-6 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-sm)] lg:sticky lg:top-20 lg:self-start">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <SlidersHorizontal size={16} /> Filters
            </div>

            <div>
              <Label className="mb-3 block text-sm font-semibold">Category</Label>
              <div className="space-y-2">
                {CATEGORIES.map((c) => (
                  <label key={c} className="flex cursor-pointer items-center gap-2 text-sm">
                    <Checkbox checked={selectedCats.includes(c)} onCheckedChange={() => toggleCat(c)} />
                    {c}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label className="mb-3 block text-sm font-semibold">
                Max Price: <span className="text-primary">${maxPrice}</span>
              </Label>
              <Slider value={[maxPrice]} max={500} step={10} onValueChange={(v) => setMaxPrice(v[0])} />
            </div>

            <div>
              <Label className="mb-3 block text-sm font-semibold">Minimum Rating</Label>
              <div className="flex gap-1">
                {[0, 3, 4, 4.5].map((r) => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`rounded-md border px-3 py-1 text-xs ${
                      minRating === r ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"
                    }`}
                  >
                    {r === 0 ? "Any" : `${r}+`}
                  </button>
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                setQuery("");
                setSelectedCats([]);
                setMaxPrice(500);
                setMinRating(0);
              }}
            >
              Reset filters
            </Button>
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center text-muted-foreground">
                No services match your filters.{" "}
                <Link to="/services" className="text-primary underline">Clear all</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}