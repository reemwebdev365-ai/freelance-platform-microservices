import { useEffect, useMemo, useRef, useState } from "react";
import { Send } from "lucide-react";
import { useStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ChatPanel() {
  const { currentUser, users, messages, sendMessage } = useStore();
  const partners = useMemo(() => {
    if (!currentUser) return [];
    const ids = new Set<string>();
    messages.forEach((m) => {
      if (m.fromId === currentUser.id) ids.add(m.toId);
      if (m.toId === currentUser.id) ids.add(m.fromId);
    });
    // Add a few default contacts based on role
    if (currentUser.role === "client") users.filter((u) => u.role === "provider" && u.status === "active").forEach((u) => ids.add(u.id));
    if (currentUser.role === "provider") users.filter((u) => u.role === "client").forEach((u) => ids.add(u.id));
    return Array.from(ids).map((id) => users.find((u) => u.id === id)).filter(Boolean) as typeof users;
  }, [currentUser, users, messages]);

  const [activeId, setActiveId] = useState<string | null>(partners[0]?.id ?? null);
  useEffect(() => {
    if (!activeId && partners[0]) setActiveId(partners[0].id);
  }, [activeId, partners]);

  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const thread = useMemo(
    () =>
      messages
        .filter(
          (m) =>
            (m.fromId === currentUser?.id && m.toId === activeId) ||
            (m.toId === currentUser?.id && m.fromId === activeId),
        )
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    [messages, currentUser, activeId],
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [thread.length]);

  if (!currentUser) return null;

  return (
    <div className="grid h-[600px] grid-cols-1 overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-sm)] md:grid-cols-[260px_1fr]">
      <div className="border-b border-border md:border-b-0 md:border-r">
        <div className="border-b border-border p-3 font-semibold">Messages</div>
        <div className="max-h-[540px] overflow-y-auto">
          {partners.length === 0 && (
            <div className="p-4 text-sm text-muted-foreground">No conversations yet.</div>
          )}
          {partners.map((p) => (
            <button
              key={p.id}
              onClick={() => setActiveId(p.id)}
              className={`flex w-full items-center gap-3 border-b border-border/50 p-3 text-left text-sm hover:bg-accent ${
                activeId === p.id ? "bg-accent" : ""
              }`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[var(--primary-glow)] text-sm font-semibold text-primary-foreground">
                {p.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-medium">{p.name}</div>
                <div className="truncate text-xs text-muted-foreground capitalize">{p.role}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col">
        <div className="border-b border-border p-3 font-semibold">
          {partners.find((p) => p.id === activeId)?.name ?? "Select a conversation"}
        </div>
        <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto bg-muted/30 p-4">
          {thread.map((m) => {
            const mine = m.fromId === currentUser.id;
            return (
              <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm shadow-[var(--shadow-sm)] ${
                    mine
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-bl-sm bg-card text-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            );
          })}
          {thread.length === 0 && activeId && (
            <div className="py-12 text-center text-sm text-muted-foreground">
              Start the conversation 👋
            </div>
          )}
        </div>
        {activeId && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!text.trim()) return;
              sendMessage(activeId, text.trim());
              setText("");
            }}
            className="flex gap-2 border-t border-border bg-card p-3"
          >
            <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message..." />
            <Button type="submit" size="icon">
              <Send size={16} />
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}