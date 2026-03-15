import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";

const mockApiKeys = [
  { id: "1", name: "Production Key", key: "sk_live_a1b2c3d4e5f6", createdAt: "2026-01-10", lastUsed: "2026-03-14", isActive: true },
  { id: "2", name: "Development Key", key: "sk_test_g7h8i9j0k1l2", createdAt: "2026-02-05", lastUsed: "2026-03-14", isActive: true },
];

// GET /api/api-keys
export async function GET() {
  const masked = mockApiKeys.map((key) => ({
    ...key,
    key: key.key.slice(0, 8) + "****" + key.key.slice(-4),
  }));
  return NextResponse.json(masked);
}

// POST /api/api-keys - Generate new key
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name } = body;

    if (!name) {
      return NextResponse.json({ error: "Key name is required" }, { status: 400 });
    }

    const key = "sk_live_" + randomBytes(16).toString("hex");

    const newKey = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      key,
      createdAt: new Date().toISOString(),
      lastUsed: null,
      isActive: true,
    };

    return NextResponse.json(newKey, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate API key" }, { status: 500 });
  }
}

// DELETE /api/api-keys - Revoke key
export async function DELETE(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Key ID is required" }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: `API key ${id} revoked` });
  } catch (error) {
    return NextResponse.json({ error: "Failed to revoke API key" }, { status: 500 });
  }
}
