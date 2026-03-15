export type Role = "Admin" | "Member" | "Viewer";
export type Status = "Active" | "Inactive";
export type ChangeType = "positive" | "negative" | "neutral";
export type DateRange = "7d" | "30d" | "90d" | "custom";

export interface KpiMetric {
  value: string;
  change: string;
  changeType: ChangeType;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  joinedDate: string;
  lastActive: string;
  avatar: string;
}

export interface ChartDataPoint {
  month: string;
  users?: number;
  revenue?: number;
}

export interface TrafficSource {
  name: string;
  value: number;
  color: string;
}

export interface ActivityItem {
  id: number;
  user: string;
  action: string;
  date: string;
  status: "success" | "error" | "warning";
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  lastUsed: string;
  isActive: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}
