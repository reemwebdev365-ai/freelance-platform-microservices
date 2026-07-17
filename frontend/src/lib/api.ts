import axios from "axios";

const API_BASE = "http://localhost:8080";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// AUTH
export const authAPI = {
  register: (data: { fullName: string; email: string; password: string; role: string }) =>
    api.post("/api/auth/register", data),
  login: (data: { email: string; password: string }) =>
    api.post("/api/auth/login", data),
};

// USERS
export const userAPI = {
  getAllUsers: () => api.get("/api/users"),
  getUserById: (id: number) => api.get(`/api/users/${id}`),
  getUserByEmail: (email: string) => api.get(`/api/users/email/${email}`),
  updateUser: (id: number, data: object) => api.put(`/api/users/${id}`, data),
  deleteUser: (id: number) => api.delete(`/api/users/${id}`),
};

// PROJECTS
export const projectAPI = {
  getAllProjects: () => api.get("/api/projects"),
  getProjectById: (id: number) => api.get(`/api/projects/${id}`),
  createProject: (data: object) => api.post("/api/projects", data),
  updateProject: (id: number, data: object) => api.put(`/api/projects/${id}`, data),
  deleteProject: (id: number) => api.delete(`/api/projects/${id}`),
  getProjectsByStatus: (status: string) => api.get(`/api/projects/status/${status}`),
};

// PAYMENTS
export const paymentAPI = {
  getAllPayments: () => api.get("/api/payments"),
  getPaymentById: (id: number) => api.get(`/api/payments/${id}`),
  createPayment: (data: object) => api.post("/api/payments", data),
  updatePaymentStatus: (id: number, status: string) =>
    api.put(`/api/payments/${id}/status?status=${status}`),
};

export default api;