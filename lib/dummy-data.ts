export const kpiData = {
  totalUsers: { value: "12,847", change: "+12.5%", changeType: "positive" as const },
  monthlyRevenue: { value: "₹2,45,000", change: "+8.2%", changeType: "positive" as const },
  newSignups: { value: "284", change: "+3.1%", changeType: "positive" as const },
  churnRate: { value: "2.4%", change: "-0.5%", changeType: "positive" as const },
};

export const userGrowthData = [
  { month: "Jan", users: 4000 },
  { month: "Feb", users: 5200 },
  { month: "Mar", users: 6100 },
  { month: "Apr", users: 7300 },
  { month: "May", users: 8200 },
  { month: "Jun", users: 9100 },
  { month: "Jul", users: 9800 },
  { month: "Aug", users: 10500 },
  { month: "Sep", users: 11200 },
  { month: "Oct", users: 11800 },
  { month: "Nov", users: 12300 },
  { month: "Dec", users: 12847 },
];

export const revenueData = [
  { month: "Jul", revenue: 180000 },
  { month: "Aug", revenue: 195000 },
  { month: "Sep", revenue: 210000 },
  { month: "Oct", revenue: 225000 },
  { month: "Nov", revenue: 235000 },
  { month: "Dec", revenue: 245000 },
];

export const trafficSourcesData = [
  { name: "Organic", value: 45, color: "#6366f1" },
  { name: "Direct", value: 25, color: "#8b5cf6" },
  { name: "Social", value: 20, color: "#3b82f6" },
  { name: "Email", value: 10, color: "#06b6d4" },
];

export const recentActivityData = [
  { id: 1, user: "Rahul Sharma", action: "Signed up", date: "2 min ago", status: "success" },
  { id: 2, user: "Priya Patel", action: "Upgraded to Pro", date: "15 min ago", status: "success" },
  { id: 3, user: "Amit Kumar", action: "Cancelled subscription", date: "1 hour ago", status: "error" },
  { id: 4, user: "Sneha Gupta", action: "Added team member", date: "2 hours ago", status: "success" },
  { id: 5, user: "Vikram Singh", action: "Payment failed", date: "3 hours ago", status: "warning" },
];

export const usersListData = [
  { id: "1", name: "Rahul Sharma", email: "rahul@example.com", role: "Admin" as const, status: "Active" as const, joinedDate: "Jan 15, 2026", lastActive: "2 min ago", avatar: "" },
  { id: "2", name: "Priya Patel", email: "priya@example.com", role: "Member" as const, status: "Active" as const, joinedDate: "Feb 3, 2026", lastActive: "1 hour ago", avatar: "" },
  { id: "3", name: "Amit Kumar", email: "amit@example.com", role: "Viewer" as const, status: "Inactive" as const, joinedDate: "Mar 1, 2026", lastActive: "3 days ago", avatar: "" },
  { id: "4", name: "Sneha Gupta", email: "sneha@example.com", role: "Member" as const, status: "Active" as const, joinedDate: "Jan 20, 2026", lastActive: "30 min ago", avatar: "" },
  { id: "5", name: "Vikram Singh", email: "vikram@example.com", role: "Admin" as const, status: "Active" as const, joinedDate: "Dec 10, 2025", lastActive: "5 min ago", avatar: "" },
  { id: "6", name: "Anita Desai", email: "anita@example.com", role: "Member" as const, status: "Active" as const, joinedDate: "Feb 14, 2026", lastActive: "2 hours ago", avatar: "" },
  { id: "7", name: "Rajesh Verma", email: "rajesh@example.com", role: "Viewer" as const, status: "Inactive" as const, joinedDate: "Nov 5, 2025", lastActive: "1 week ago", avatar: "" },
  { id: "8", name: "Meera Nair", email: "meera@example.com", role: "Member" as const, status: "Active" as const, joinedDate: "Jan 28, 2026", lastActive: "10 min ago", avatar: "" },
  { id: "9", name: "Karan Malhotra", email: "karan@example.com", role: "Member" as const, status: "Active" as const, joinedDate: "Feb 20, 2026", lastActive: "4 hours ago", avatar: "" },
  { id: "10", name: "Pooja Reddy", email: "pooja@example.com", role: "Viewer" as const, status: "Active" as const, joinedDate: "Mar 5, 2026", lastActive: "1 day ago", avatar: "" },
];

export const funnelData = [
  { stage: "Visitors", value: 10000, percentage: 100 },
  { stage: "Signups", value: 3500, percentage: 35 },
  { stage: "Activated", value: 2100, percentage: 21 },
  { stage: "Subscribed", value: 840, percentage: 8.4 },
  { stage: "Retained", value: 672, percentage: 6.7 },
];

export const retentionData = [
  { cohort: "Jan 2026", week1: 100, week2: 85, week3: 72, week4: 65, week5: 58, week6: 52 },
  { cohort: "Feb 2026", week1: 100, week2: 88, week3: 75, week4: 68, week5: 61, week6: 55 },
  { cohort: "Mar 2026", week1: 100, week2: 82, week3: 70, week4: 63, week5: 0, week6: 0 },
];

export const topPagesData = [
  { page: "/dashboard", views: 4520, percentage: 35 },
  { page: "/analytics", views: 2890, percentage: 22 },
  { page: "/settings", views: 1930, percentage: 15 },
  { page: "/users", views: 1670, percentage: 13 },
  { page: "/pricing", views: 1290, percentage: 10 },
];

export const deviceData = [
  { name: "Desktop", value: 65, color: "#6366f1" },
  { name: "Mobile", value: 28, color: "#8b5cf6" },
  { name: "Tablet", value: 7, color: "#3b82f6" },
];

export const geoData = [
  { country: "India", users: 5200, percentage: 40.5 },
  { country: "United States", users: 2800, percentage: 21.8 },
  { country: "United Kingdom", users: 1200, percentage: 9.3 },
  { country: "Canada", users: 890, percentage: 6.9 },
  { country: "Germany", users: 750, percentage: 5.8 },
  { country: "Australia", users: 620, percentage: 4.8 },
  { country: "Others", users: 1387, percentage: 10.8 },
];

export const apiKeysData = [
  { id: "1", name: "Production Key", key: "sk_live_****...a3f2", createdAt: "Jan 10, 2026", lastUsed: "2 min ago", isActive: true },
  { id: "2", name: "Development Key", key: "sk_test_****...b7e1", createdAt: "Feb 5, 2026", lastUsed: "1 hour ago", isActive: true },
  { id: "3", name: "Old Staging Key", key: "sk_test_****...c9d4", createdAt: "Nov 20, 2025", lastUsed: "2 weeks ago", isActive: false },
];

export const teamMembersData = [
  { id: "1", name: "Keerti Singh", email: "keerti@kutxagency.com", role: "Admin" as const, avatar: "" },
  { id: "2", name: "Rahul Sharma", email: "rahul@kutxagency.com", role: "Member" as const, avatar: "" },
  { id: "3", name: "Priya Patel", email: "priya@kutxagency.com", role: "Viewer" as const, avatar: "" },
];

export const pendingInvitesData = [
  { id: "1", email: "newmember@example.com", role: "Member" as const, sentAt: "2 days ago" },
];
