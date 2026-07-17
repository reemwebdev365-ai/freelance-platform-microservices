import { Link, useNavigate } from "@tanstack/react-router";
import { Briefcase, LogOut, User as UserIcon } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { NotificationBell } from "./NotificationBell";

export function Navbar() {
  const { currentUser, logout } = useStore();
  const navigate = useNavigate();

  const dashHref =
    currentUser?.role === "admin"
      ? "/admin"
      : currentUser?.role === "provider"
        ? "/provider"
        : "/client";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[var(--primary-glow)] text-primary-foreground shadow-[var(--shadow-md)]">
            <Briefcase size={18} />
          </div>
          <span className="text-lg font-bold text-foreground">SkillBridge</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground" activeOptions={{ exact: true }} activeProps={{ className: "text-foreground" }}>
            Home
          </Link>
          <Link to="/services" className="text-sm font-medium text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }}>
            Browse Services
          </Link>
          <Link to="/reviews" className="text-sm font-medium text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }}>
            Reviews
          </Link>
          {currentUser && (
            <Link to={dashHref} className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Dashboard
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {currentUser ? (
            <>
              <NotificationBell />
              <Link to="/profile" className="hidden items-center gap-2 rounded-lg px-2 py-1 hover:bg-accent sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <UserIcon size={14} />
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-medium text-foreground">{currentUser.name}</div>
                  <div className="text-xs capitalize text-muted-foreground">{currentUser.role}</div>
                </div>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  logout();
                  navigate({ to: "/" });
                }}
              >
                <LogOut size={16} />
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">Sign in</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/register">Get started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}