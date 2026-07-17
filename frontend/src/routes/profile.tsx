import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Globe, Briefcase, Save, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — SkillBridge" },
      { name: "description", content: "View and manage your SkillBridge account profile." },
    ],
  }),
  component: ProfilePage,
});

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function ProfilePage() {
  const { currentUser, updateProfile, services, requests, reviews } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) navigate({ to: "/login" });
  }, [currentUser, navigate]);

  const [name, setName] = useState(currentUser?.name ?? "");
  const [email, setEmail] = useState(currentUser?.email ?? "");
  const [bio, setBio] = useState(currentUser?.bio ?? "");
  const [phone, setPhone] = useState(currentUser?.phone ?? "");
  const [location, setLocation] = useState(currentUser?.location ?? "");
  const [website, setWebsite] = useState(currentUser?.website ?? "");
  const [skills, setSkills] = useState((currentUser?.skills ?? []).join(", "));
  const [hourlyRate, setHourlyRate] = useState(currentUser?.hourlyRate?.toString() ?? "");

  useEffect(() => {
    if (!currentUser) return;
    setName(currentUser.name);
    setEmail(currentUser.email);
    setBio(currentUser.bio ?? "");
    setPhone(currentUser.phone ?? "");
    setLocation(currentUser.location ?? "");
    setWebsite(currentUser.website ?? "");
    setSkills((currentUser.skills ?? []).join(", "));
    setHourlyRate(currentUser.hourlyRate?.toString() ?? "");
  }, [currentUser]);

  if (!currentUser) return null;

  const isProvider = currentUser.role === "provider";
  const myServices = services.filter((s) => s.providerId === currentUser.id);
  const myRequests = requests.filter((r) => r.clientId === currentUser.id);
  const myReviews = reviews.filter((r) => r.clientName === currentUser.name);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error("Name and email are required");
      return;
    }
    updateProfile({
      name: name.trim(),
      email: email.trim(),
      bio: bio.trim(),
      phone: phone.trim(),
      location: location.trim(),
      website: website.trim(),
      skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
      hourlyRate: hourlyRate ? Number(hourlyRate) : undefined,
    });
    toast.success("Profile updated");
  };

  const statusColor =
    currentUser.status === "active"
      ? "bg-success/15 text-success"
      : currentUser.status === "pending"
        ? "bg-warning/15 text-warning"
        : "bg-destructive/15 text-destructive";

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)] sm:p-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[var(--primary-glow)] text-2xl font-bold text-primary-foreground shadow-[var(--shadow-md)]">
              {initials(currentUser.name || "U")}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold">{currentUser.name}</h1>
                <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium capitalize text-primary">
                  {currentUser.role}
                </span>
                <span className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${statusColor}`}>
                  <ShieldCheck size={12} className="mr-1 inline" />
                  {currentUser.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{currentUser.email}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {isProvider ? (
              <>
                <Stat label="My Services" value={myServices.length} />
                <Stat label="Published" value={myServices.filter((s) => s.status === "published").length} />
                <Stat label="Pending" value={myServices.filter((s) => s.status === "pending").length} />
              </>
            ) : currentUser.role === "client" ? (
              <>
                <Stat label="Requests" value={myRequests.length} />
                <Stat label="Completed" value={myRequests.filter((r) => r.status === "completed").length} />
                <Stat label="Reviews" value={myReviews.length} />
              </>
            ) : (
              <>
                <Stat label="Total Users" value={4} />
                <Stat label="Services" value={services.length} />
                <Stat label="Reviews" value={reviews.length} />
              </>
            )}
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)] sm:p-8">
          <h2 className="text-lg font-semibold">Profile Information</h2>
          <p className="text-sm text-muted-foreground">Update your personal details and contact information.</p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Full name" icon={null}>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
            </Field>
            <Field label="Email" icon={<Mail size={14} />}>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </Field>
            <Field label="Phone" icon={<Phone size={14} />}>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 555 555 5555" />
            </Field>
            <Field label="Location" icon={<MapPin size={14} />}>
              <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, Country" />
            </Field>
            <Field label="Website" icon={<Globe size={14} />}>
              <Input value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://..." />
            </Field>
            {isProvider && (
              <Field label="Hourly rate (USD)" icon={<Briefcase size={14} />}>
                <Input type="number" min="0" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} placeholder="50" />
              </Field>
            )}
          </div>

          <div className="mt-4">
            <Label className="mb-2 block text-sm">Bio</Label>
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              maxLength={500}
              placeholder={isProvider ? "Tell clients about your experience and expertise..." : "Tell us a little about yourself..."}
            />
            <div className="mt-1 text-right text-xs text-muted-foreground">{bio.length}/500</div>
          </div>

          {isProvider && (
            <div className="mt-4">
              <Label className="mb-2 block text-sm">Skills (comma separated)</Label>
              <Input
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="React, Node.js, UI Design"
              />
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <Button type="submit">
              <Save size={16} />
              Save changes
            </Button>
          </div>
        </form>

        <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)] sm:p-8">
          <h2 className="text-lg font-semibold">Account Security</h2>
          <p className="text-sm text-muted-foreground">Manage your password and account preferences.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => toast.info("Password reset email sent (demo)")}>
              {/* POST /api/auth/password-reset */}
              Change password
            </Button>
            <Button
              variant="outline"
              className="text-destructive hover:text-destructive"
              onClick={() => toast.warning("Account deletion is disabled in demo")}
            >
              {/* DELETE /api/users/me */}
              Delete account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-4">
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
    </div>
  );
}

function Field({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-2 flex items-center gap-1.5 text-sm">
        {icon}
        {label}
      </Label>
      {children}
    </div>
  );
}