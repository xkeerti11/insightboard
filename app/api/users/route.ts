import { NextRequest, NextResponse } from "next/server";

const mockUsers = [
  { id: "1", name: "Rahul Sharma", email: "rahul@example.com", role: "Admin", status: "Active", joinedDate: "2026-01-15", lastActive: "2026-03-14" },
  { id: "2", name: "Priya Patel", email: "priya@example.com", role: "Member", status: "Active", joinedDate: "2026-02-03", lastActive: "2026-03-14" },
  { id: "3", name: "Amit Kumar", email: "amit@example.com", role: "Viewer", status: "Inactive", joinedDate: "2026-03-01", lastActive: "2026-03-11" },
  { id: "4", name: "Sneha Gupta", email: "sneha@example.com", role: "Member", status: "Active", joinedDate: "2026-01-20", lastActive: "2026-03-14" },
  { id: "5", name: "Vikram Singh", email: "vikram@example.com", role: "Admin", status: "Active", joinedDate: "2025-12-10", lastActive: "2026-03-14" },
];

// GET /api/users - Returns paginated user list
export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const search = searchParams.get("search") || "";
    const role = searchParams.get("role") || "";

    let filtered = mockUsers;

    if (search) {
      filtered = filtered.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (role) {
      filtered = filtered.filter((u) => u.role === role);
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const users = filtered.slice((page - 1) * limit, page * limit);

    return NextResponse.json({ users, total, page, totalPages });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

// POST /api/users - Create/invite a new user
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, role } = body;

    if (!email || !role) {
      return NextResponse.json(
        { error: "Email and role are required" },
        { status: 400 }
      );
    }

    // Mock response
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      role,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
