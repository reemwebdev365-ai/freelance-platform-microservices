export type Role = "admin" | "provider" | "client";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: "active" | "pending" | "rejected";
  avatar?: string;
  bio?: string;
  phone?: string;
  location?: string;
  skills?: string[];
  hourlyRate?: number;
  website?: string;
};

export type Service = {
  id: string;
  providerId: string;
  providerName: string;
  title: string;
  description: string;
  category: string;
  price: number;
  deliveryDays: number;
  rating: number;
  reviewCount: number;
  images: string[];
  status: "pending" | "published" | "rejected";
};

export type ServiceRequest = {
  id: string;
  serviceId: string;
  serviceTitle: string;
  clientId: string;
  clientName: string;
  providerId: string;
  message: string;
  status: "pending" | "accepted" | "rejected" | "completed";
  createdAt: string;
};

export type Review = {
  id: string;
  serviceId: string;
  clientName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Message = {
  id: string;
  fromId: string;
  toId: string;
  text: string;
  createdAt: string;
};

export const CATEGORIES = [
  "Web Development",
  "Graphic Design",
  "Writing",
  "Marketing",
  "Video & Animation",
  "Music & Audio",
];

const img = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=800&q=70`;

export const seedUsers: User[] = [
  { id: "u-admin", name: "Admin", email: "admin@skillbridge.io", role: "admin", status: "active" },
  { id: "u-p1", name: "Sarah Chen", email: "sarah@dev.io", role: "provider", status: "active" },
  { id: "u-p2", name: "Marcus Lee", email: "marcus@design.io", role: "provider", status: "active" },
  { id: "u-p3", name: "Aisha Khan", email: "aisha@write.io", role: "provider", status: "pending" },
  { id: "u-c1", name: "John Doe", email: "john@client.io", role: "client", status: "active" },
];

export const seedServices: Service[] = [
  {
    id: "s-1",
    providerId: "u-p1",
    providerName: "Sarah Chen",
    title: "Modern React Web App Development",
    description:
      "I will build a fast, responsive React web application with clean code, modern UI, and full mobile responsiveness. Includes routing, state management, and deployment.",
    category: "Web Development",
    price: 450,
    deliveryDays: 7,
    rating: 4.9,
    reviewCount: 124,
    images: [img("1517694712202-14dd9538aa97"), img("1581291518857-4e27b48ff24e"), img("1498050108023-c5249f4df085")],
    status: "published",
  },
  {
    id: "s-2",
    providerId: "u-p2",
    providerName: "Marcus Lee",
    title: "Premium Logo & Brand Identity Design",
    description:
      "Stunning logo designs with full brand identity package — color palette, typography, and brand guidelines included.",
    category: "Graphic Design",
    price: 180,
    deliveryDays: 4,
    rating: 4.8,
    reviewCount: 89,
    images: [img("1626785774573-4b799315345d"), img("1561070791-2526d30994b8")],
    status: "published",
  },
  {
    id: "s-3",
    providerId: "u-p1",
    providerName: "Sarah Chen",
    title: "REST API & Backend Development",
    description: "Production-ready REST APIs with authentication, database, and documentation.",
    category: "Web Development",
    price: 320,
    deliveryDays: 6,
    rating: 4.7,
    reviewCount: 56,
    images: [img("1555066931-4365d14bab8c")],
    status: "published",
  },
  {
    id: "s-4",
    providerId: "u-p2",
    providerName: "Marcus Lee",
    title: "Social Media Graphics Pack",
    description: "10 stunning social media post designs tailored to your brand.",
    category: "Graphic Design",
    price: 95,
    deliveryDays: 3,
    rating: 4.6,
    reviewCount: 42,
    images: [img("1611162617213-7d7a39e9b1d7")],
    status: "published",
  },
  {
    id: "s-5",
    providerId: "u-p3",
    providerName: "Aisha Khan",
    title: "SEO Blog Writing & Copywriting",
    description: "Engaging blog posts optimized for SEO. Well-researched and original.",
    category: "Writing",
    price: 75,
    deliveryDays: 2,
    rating: 4.9,
    reviewCount: 31,
    images: [img("1455390582262-044cdead277a")],
    status: "pending",
  },
  {
    id: "s-6",
    providerId: "u-p1",
    providerName: "Sarah Chen",
    title: "Google Ads Campaign Setup",
    description: "Full Google Ads campaign setup with keyword research and conversion tracking.",
    category: "Marketing",
    price: 220,
    deliveryDays: 5,
    rating: 4.5,
    reviewCount: 18,
    images: [img("1460925895917-afdab827c52f")],
    status: "published",
  },
];

export const seedReviews: Review[] = [
  { id: "r-1", serviceId: "s-1", clientName: "Emily R.", rating: 5, comment: "Outstanding work, delivered ahead of schedule!", createdAt: "2026-04-10" },
  { id: "r-2", serviceId: "s-1", clientName: "David K.", rating: 5, comment: "Best React developer I've worked with.", createdAt: "2026-04-15" },
  { id: "r-3", serviceId: "s-1", clientName: "Priya S.", rating: 4, comment: "Great communication and clean code.", createdAt: "2026-04-20" },
  { id: "r-4", serviceId: "s-2", clientName: "Tom B.", rating: 5, comment: "Logo turned out beautifully.", createdAt: "2026-04-12" },
];

export const seedRequests: ServiceRequest[] = [
  { id: "req-1", serviceId: "s-1", serviceTitle: "Modern React Web App Development", clientId: "u-c1", clientName: "John Doe", providerId: "u-p1", message: "Need an MVP for a SaaS dashboard.", status: "pending", createdAt: "2026-04-25" },
  { id: "req-2", serviceId: "s-2", serviceTitle: "Premium Logo & Brand Identity Design", clientId: "u-c1", clientName: "John Doe", providerId: "u-p2", message: "Logo for my fintech startup.", status: "accepted", createdAt: "2026-04-20" },
];

export const seedMessages: Message[] = [
  { id: "m-1", fromId: "u-c1", toId: "u-p1", text: "Hi! Are you available next week?", createdAt: "2026-04-28T10:00:00Z" },
  { id: "m-2", fromId: "u-p1", toId: "u-c1", text: "Hey John! Yes, I'm available. What's the scope?", createdAt: "2026-04-28T10:05:00Z" },
  { id: "m-3", fromId: "u-c1", toId: "u-p1", text: "A multi-tenant SaaS dashboard.", createdAt: "2026-04-28T10:07:00Z" },
];