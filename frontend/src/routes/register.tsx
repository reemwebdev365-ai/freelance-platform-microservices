import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  const { register } = useStore();
  const navigate = useNavigate();
  const [role, setRole] = useState<"client" | "provider">("client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      toast.error("Please fill in all fields");
      return;
    }
    const u = register({ name, email, role });
    if (u.role === "provider") {
      navigate({ to: "/pending-approval" });
    } else {
      toast.success("Account created!");
      navigate({ to: "/client" });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-8">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[var(--primary-glow)] text-primary-foreground shadow-[var(--shadow-md)]">
            <Briefcase size={18} />
          </div>
          <span className="text-xl font-bold">SkillBridge</span>
        </Link>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-md)]">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Join the marketplace today</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <Label className="mb-2 block">I want to</Label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole("client")}
                  className={`rounded-lg border p-3 text-left text-sm transition-colors ${
                    role === "client" ? "border-primary bg-primary/5" : "border-border hover:bg-accent"
                  }`}
                >
                  <div className="font-semibold">Hire talent</div>
                  <div className="text-xs text-muted-foreground">Sign up as Client</div>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("provider")}
                  className={`rounded-lg border p-3 text-left text-sm transition-colors ${
                    role === "provider" ? "border-primary bg-primary/5" : "border-border hover:bg-accent"
                  }`}
                >
                  <div className="font-semibold">Offer services</div>
                  <div className="text-xs text-muted-foreground">Sign up as Provider</div>
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="name" className="mb-1.5 block">Full name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Smith" />
            </div>
            <div>
              <Label htmlFor="email" className="mb-1.5 block">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@example.com" />
            </div>
            <div>
              <Label htmlFor="password" className="mb-1.5 block">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>

            <Button type="submit" className="w-full" size="lg">Create account</Button>

            {role === "provider" && (
              <p className="text-center text-xs text-muted-foreground">
                Provider accounts require admin approval before going live.
              </p>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}