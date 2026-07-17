import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  seedMessages,
  seedRequests,
  seedReviews,
  seedServices,
  seedUsers,
  type Message,
  type Role,
  type Service,
  type ServiceRequest,
  type Review,
  type User,
} from "./mock-data";
import { authAPI } from "./api";

type Store = {
  currentUser: User | null;
  users: User[];
  services: Service[];
  requests: ServiceRequest[];
  reviews: Review[];
  messages: Message[];
  notifications: { id: string; text: string; read: boolean }[];
  isLoading: boolean;
  login: (email: string, role: Role, password?: string) => Promise<User | null>;
  logout: () => void;
  register: (data: { name: string; email: string; role: "client" | "provider"; password?: string }) => Promise<User>;
  updateProfile: (patch: Partial<User>) => void;
  approveUser: (id: string) => void;
  rejectUser: (id: string) => void;
  approveService: (id: string) => void;
  rejectService: (id: string) => void;
  createService: (s: Omit<Service, "id" | "rating" | "reviewCount" | "status" | "providerId" | "providerName">) => void;
  updateService: (id: string, patch: Partial<Service>) => void;
  deleteService: (id: string) => void;
  sendRequest: (r: Omit<ServiceRequest, "id" | "status" | "createdAt" | "clientId" | "clientName">) => void;
  setRequestStatus: (id: string, status: ServiceRequest["status"]) => void;
  addReview: (r: Omit<Review, "id" | "createdAt" | "clientName">) => void;
  sendMessage: (toId: string, text: string) => void;
  pushNotification: (text: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(seedUsers);
  const [services, setServices] = useState<Service[]>(seedServices);
  const [requests, setRequests] = useState<ServiceRequest[]>(seedRequests);
  const [reviews, setReviews] = useState<Review[]>(seedReviews);
  const [messages, setMessages] = useState<Message[]>(seedMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [notifications, setNotifications] = useState<{ id: string; text: string; read: boolean }[]>([
    { id: "n-1", text: "Welcome to SkillBridge!", read: false },
  ]);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? window.localStorage.getItem("sb_user") : null;
    if (stored) setCurrentUser(JSON.parse(stored));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (currentUser) window.localStorage.setItem("sb_user", JSON.stringify(currentUser));
    else window.localStorage.removeItem("sb_user");
  }, [currentUser]);

  const value: Store = useMemo(
    () => ({
      currentUser,
      users,
      services,
      requests,
      reviews,
      messages,
      notifications,
      isLoading,
      login: async (email, role, password) => {
        setIsLoading(true);
        try {
          if (password) {
            const res = await authAPI.login({ email, password });
            const data = res.data;
            const user: User = {
              id: data.email,
              name: data.email,
              email: data.email,
              role: data.role.toLowerCase() as Role,
              status: "active",
            };
            localStorage.setItem("token", data.token);
            setCurrentUser(user);
            return user;
          }
        } catch {
          // fallback to mock
        } finally {
          setIsLoading(false);
        }
        // Mock fallback
        const found = users.find((u) => u.email === email && u.role === role);
        if (found) { setCurrentUser(found); return found; }
        const fallback = users.find((u) => u.role === role && u.status === "active");
        if (fallback) { setCurrentUser(fallback); return fallback; }
        return null;
      },
      logout: () => {
        setCurrentUser(null);
        localStorage.removeItem("token");
      },
      register: async (data) => {
        setIsLoading(true);
        try {
          if (data.password) {
            const res = await authAPI.register({
              fullName: data.name,
              email: data.email,
              password: data.password,
              role: data.role.toUpperCase(),
            });
            const resData = res.data;
            const u: User = {
              id: resData.email,
              name: data.name,
              email: resData.email,
              role: resData.role.toLowerCase() as Role,
              status: "active",
            };
            localStorage.setItem("token", resData.token);
            setCurrentUser(u);
            setUsers((p) => [...p, u]);
            return u;
          }
        } catch {
          // fallback to mock
        } finally {
          setIsLoading(false);
        }
        // Mock fallback
        const u: User = {
          id: `u-${Date.now()}`,
          name: data.name,
          email: data.email,
          role: data.role,
          status: data.role === "provider" ? "pending" : "active",
        };
        setUsers((p) => [...p, u]);
        setCurrentUser(u);
        return u;
      },
      updateProfile: (patch) => {
        if (!currentUser) return;
        const updated = { ...currentUser, ...patch } as User;
        setCurrentUser(updated);
        setUsers((p) => p.map((u) => (u.id === updated.id ? updated : u)));
      },
      approveUser: (id) => setUsers((p) => p.map((u) => (u.id === id ? { ...u, status: "active" } : u))),
      rejectUser: (id) => setUsers((p) => p.map((u) => (u.id === id ? { ...u, status: "rejected" } : u))),
      approveService: (id) => setServices((p) => p.map((s) => (s.id === id ? { ...s, status: "published" } : s))),
      rejectService: (id) => setServices((p) => p.map((s) => (s.id === id ? { ...s, status: "rejected" } : s))),
      createService: (s) => {
        if (!currentUser) return;
        const created: Service = {
          ...s,
          id: `s-${Date.now()}`,
          providerId: currentUser.id,
          providerName: currentUser.name,
          rating: 0,
          reviewCount: 0,
          status: "pending",
        };
        setServices((p) => [created, ...p]);
      },
      updateService: (id, patch) => setServices((p) => p.map((s) => (s.id === id ? { ...s, ...patch } : s))),
      deleteService: (id) => setServices((p) => p.filter((s) => s.id !== id)),
      sendRequest: (r) => {
        if (!currentUser) return;
        const req: ServiceRequest = {
          ...r,
          id: `req-${Date.now()}`,
          clientId: currentUser.id,
          clientName: currentUser.name,
          status: "pending",
          createdAt: new Date().toISOString().slice(0, 10),
        };
        setRequests((p) => [req, ...p]);
        setNotifications((p) => [
          { id: `n-${Date.now()}`, text: `New request sent for "${r.serviceTitle}"`, read: false },
          ...p,
        ]);
      },
      setRequestStatus: (id, status) => setRequests((p) => p.map((r) => (r.id === id ? { ...r, status } : r))),
      addReview: (r) => {
        if (!currentUser) return;
        const rv: Review = {
          ...r,
          id: `r-${Date.now()}`,
          clientName: currentUser.name,
          createdAt: new Date().toISOString().slice(0, 10),
        };
        setReviews((p) => [rv, ...p]);
      },
      sendMessage: (toId, text) => {
        if (!currentUser) return;
        setMessages((p) => [
          ...p,
          { id: `m-${Date.now()}`, fromId: currentUser.id, toId, text, createdAt: new Date().toISOString() },
        ]);
      },
      pushNotification: (text) =>
        setNotifications((p) => [{ id: `n-${Date.now()}`, text, read: false }, ...p]),
    }),
    [currentUser, users, services, requests, reviews, messages, notifications, isLoading],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}