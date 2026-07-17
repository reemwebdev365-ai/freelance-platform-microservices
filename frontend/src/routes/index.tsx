import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Search, Shield, Sparkles, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import { CATEGORIES } from "@/lib/mock-data";
import heroBg from "@/assets/hero-bg.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const { services } = useStore();
  const featured = services.filter((s) => s.status === "published").slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

{/* Hero */}
<section className="relative overflow-hidden">
  <div
    className="absolute inset-0"
    style={{
      backgroundImage: `url(${heroBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  />
  <div className="absolute inset-0 bg-black/30" />
  <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
    <div className="max-w-3xl">
<div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white">  
 Trusted by 50,000+ businesses
      </div>
<h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
  Find the perfect freelance <span className="text-primary">talent</span> for your next project
</h1>
<p className="mt-5 max-w-2xl text-lg text-white/85">
        Connect with vetted service providers in development, design, writing, marketing and more — all in one professional marketplace.
      </p>

            <form
              className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl border border-border bg-white p-2 shadow-lg sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const q = String(data.get("q") || "");
                window.location.href = `/services?search=${encodeURIComponent(q)}`;
              }}
            >
              <div className="flex flex-1 items-center gap-2 px-3">
                <Search size={18} className="text-muted-foreground" />
                <Input
                  name="q"
                  placeholder='Try "logo design" or "React developer"'
                  className="border-0 bg-transparent shadow-none focus-visible:ring-0"
                />
              </div>
              <Button type="submit" size="lg" className="shrink-0">
                Search <ArrowRight size={16} />
              </Button>
            </form>

            <div className="mt-6 flex flex-wrap gap-2">
<span className="text-sm font-bold text-primary">Popular:</span>
              {CATEGORIES.slice(0, 4).map((c) => (
                <Link
                  key={c}
                  to="/services"
                  search={{ category: c }}
className="rounded-full border border-white/60 px-3 py-1 text-xs text-white hover:border-primary hover:bg-primary hover:text-white"                >
                  {c}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Browse by category</h2>
            <p className="mt-1 text-muted-foreground">Discover services across every discipline</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              to="/services"
              search={{ category: c }}
              className="rounded-xl border border-border bg-card p-4 text-center text-sm font-medium transition-all hover:-translate-y-1 hover:border-primary hover:text-primary hover:shadow-[var(--shadow-md)]"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Featured services</h2>
            <p className="mt-1 text-muted-foreground">Hand-picked work from top providers</p>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/services">View all <ArrowRight size={16} /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="bg-muted/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
            Why choose SkillBridge
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: Shield, title: "Vetted Providers", text: "Every provider is reviewed and approved by our team." },
              { icon: Zap, title: "Fast Delivery", text: "Most services delivered within days, not weeks." },
              { icon: CheckCircle2, title: "Quality Guarantee", text: "Money-back guarantee on every order." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <f.icon size={22} />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="overflow-hidden rounded-3xl p-10 text-center text-primary-foreground sm:p-16" style={{ background: "var(--gradient-primary)" }}>
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to start your project?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">
            Join SkillBridge as a client or become a provider and grow your freelance business.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/register">Become a provider</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white" asChild>
              <Link to="/services">Browse services</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © 2026 SkillBridge. All rights reserved.
      </footer>
    </div>
  );
}
