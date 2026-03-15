import { create } from "zustand";

interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

interface AppState {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  notifications: Notification[];
  setNotifications: (notifications: Notification[]) => void;
  markAsRead: (id: string) => void;
  clearAll: () => void;
  dateRange: "7d" | "30d" | "90d" | "custom";
  setDateRange: (range: "7d" | "30d" | "90d" | "custom") => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  notifications: [
    { id: "1", title: "New User Signup", message: "John Doe just signed up", read: false, createdAt: new Date().toISOString() },
    { id: "2", title: "Revenue Milestone", message: "You crossed ₹2,00,000 MRR!", read: false, createdAt: new Date().toISOString() },
    { id: "3", title: "Churn Alert", message: "Churn rate increased by 0.3%", read: true, createdAt: new Date().toISOString() },
  ],
  setNotifications: (notifications) => set({ notifications }),
  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),
  clearAll: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),
  dateRange: "30d",
  setDateRange: (range) => set({ dateRange: range }),
}));
