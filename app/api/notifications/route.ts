import { NextRequest, NextResponse } from "next/server";

const mockNotifications = [
  { id: "1", title: "New User Signup", message: "John Doe just signed up", read: false, createdAt: "2026-03-14T10:00:00Z" },
  { id: "2", title: "Revenue Milestone", message: "You crossed ₹2,00,000 MRR!", read: false, createdAt: "2026-03-13T15:30:00Z" },
  { id: "3", title: "Churn Alert", message: "Churn rate increased by 0.3%", read: true, createdAt: "2026-03-12T09:00:00Z" },
];

// GET /api/notifications
export async function GET() {
  return NextResponse.json(mockNotifications);
}

// PATCH /api/notifications - Mark as read
export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, action } = body;

    if (action === "markAllRead") {
      return NextResponse.json({ success: true, message: "All notifications marked as read" });
    }

    if (id) {
      return NextResponse.json({ success: true, message: `Notification ${id} marked as read` });
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update notification" }, { status: 500 });
  }
}
