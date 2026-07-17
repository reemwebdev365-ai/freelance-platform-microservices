import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/mock-data";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

const roleOptions: { value: Role; label: string; sample: string }[] = [
  { value: "client", label: "Client", sample: "john@client.io" },
  { value: "provider", label: "Service Provider", sample: "sarah@dev.io" },
  { value: "admin", label: "Admin", sample: "admin@skillbridge.io" },
];

function LoginPage() {
  const { login, currentUser } = useStore();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (currentUser) {
    const dest = currentUser.role === "admin" ? "/admin" : currentUser.role === "provider" ? "/provider" : "/client";
    navigate({ to: dest });
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = login(email || roleOptions.find((r) => r.value === role)!.sample, role);
    if (!user) {
      toast.error("No matching account found");
      return;
    }
    if (user.status === "pending") {
      navigate({ to: "/pending-approval" });
      return;
    }
    toast.success(`Welcome back, ${user.name}!`);
    const dest = user.role === "admin" ? "/admin" : user.role === "provider" ? "/provider" : "/client";
    navigate({ to: dest });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[var(--primary-glow)] text-primary-foreground shadow-[var(--shadow-md)]">
            <Briefcase size={18} />
          </div>
          <span className="text-xl font-bold">SkillBridge</span>
        </Link>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-md)]">
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <Label className="mb-2 block">Sign in as</Label>
              <div className="grid grid-cols-3 gap-2">
                {roleOptions.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                      role === r.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card hover:bg-accent"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="mb-1.5 block">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={roleOptions.find((r) => r.value === role)!.sample}
              />
            </div>
            <div>
              <Label htmlFor="password" className="mb-1.5 block">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>

            <Button type="submit" className="w-full" size="lg">Sign in</Button>
          </form>

          <div className="mt-4 rounded-lg bg-accent/50 p-3 text-xs text-muted-foreground">
            <strong className="text-foreground">Demo:</strong> Leave email blank or use{" "}
            <code className="text-primary">{roleOptions.find((r) => r.value === role)!.sample}</code>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/register" className="font-medium text-primary hover:underline">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}