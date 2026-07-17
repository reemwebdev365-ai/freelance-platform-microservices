import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore } from "@/lib/store";
import { CATEGORIES, type Service } from "@/lib/mock-data";

export const Route = createFileRoute("/provider/")({
  component: ProviderServices,
});

type FormState = {
  title: string;
  description: string;
  category: string;
  price: string;
  deliveryDays: string;
  images: string;
};

const empty: FormState = {
  title: "",
  description: "",
  category: CATEGORIES[0],
  price: "100",
  deliveryDays: "3",
  images: "",
};

function ProviderServices() {
  const { services, currentUser, createService, updateService, deleteService } = useStore();
  const mine = services.filter((s) => s.providerId === currentUser?.id);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState<FormState>(empty);

  const openCreate = () => { setEditing(null); setForm(empty); setOpen(true); };
  const openEdit = (s: Service) => {
    setEditing(s);
    setForm({
      title: s.title, description: s.description, category: s.category,
      price: String(s.price), deliveryDays: String(s.deliveryDays), images: s.images.join(", "),
    });
    setOpen(true);
  };

  const submit = () => {
    const images = form.images.split(",").map((i) => i.trim()).filter(Boolean);
    const payload = {
      title: form.title, description: form.description, category: form.category,
      price: Number(form.price) || 0, deliveryDays: Number(form.deliveryDays) || 1,
      images: images.length ? images : ["https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=70"],
    };
    if (editing) {
      updateService(editing.id, payload);
      toast.success("Service updated");
    } else {
      createService(payload);
      toast.success("Service created — pending admin approval");
    }
    setOpen(false);
  };

  const statusBadge = (status: Service["status"]) => {
    const styles = {
      pending: "bg-warning/15 text-warning",
      published: "bg-success/15 text-success",
      rejected: "bg-destructive/15 text-destructive",
    };
    return <span className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${styles[status]}`}>{status}</span>;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Services</h1>
        <Button onClick={openCreate}><Plus size={16} /> New service</Button>
      </div>

      {mine.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card p-12 text-center text-muted-foreground">
          You haven't created any services yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mine.map((s) => (
            <div key={s.id} className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-sm)]">
              <div className="aspect-[4/3] bg-muted">
                <img src={s.images[0]} alt={s.title} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-2 p-4">
                <div className="flex items-center justify-between">
                  {statusBadge(s.status)}
                  <span className="text-sm font-bold">${s.price}</span>
                </div>
                <h3 className="line-clamp-2 font-semibold">{s.title}</h3>
                <div className="flex justify-end gap-2 pt-2">
                  <Button size="sm" variant="outline" onClick={() => openEdit(s)}><Pencil size={14} /></Button>
                  <Button size="sm" variant="outline" className="text-destructive hover:text-destructive" onClick={() => { deleteService(s.id); toast.success("Deleted"); }}>
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit service" : "Create new service"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="mb-1.5 block">Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div>
              <Label className="mb-1.5 block">Description</Label>
              <Textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="mb-1.5 block">Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="mb-1.5 block">Price ($)</Label>
                <Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              </div>
              <div>
                <Label className="mb-1.5 block">Delivery (days)</Label>
                <Input type="number" value={form.deliveryDays} onChange={(e) => setForm({ ...form, deliveryDays: e.target.value })} />
              </div>
            </div>
            <div>
              <Label className="mb-1.5 block">Portfolio images (comma-separated URLs)</Label>
              <Textarea rows={2} value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} placeholder="https://..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={submit}>{editing ? "Save changes" : "Create"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}