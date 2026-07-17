import { createFileRoute } from "@tanstack/react-router";
import { ChatPanel } from "@/components/ChatPanel";

export const Route = createFileRoute("/provider/messages")({
  component: () => (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Messages</h1>
      <ChatPanel />
    </div>
  ),
});