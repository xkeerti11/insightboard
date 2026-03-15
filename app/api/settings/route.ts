import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { fullName, bio } = body;

    // Get user by Clerk ID and update local data
    // Note: Since we're using dummy data, just return success
    // In production, you would update the database here

    return NextResponse.json({ success: true, message: "Profile updated" });
  } catch (error) {
    console.error("Settings update error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { type, ...data } = body;

    if (type === "password") {
      const { currentPassword, newPassword } = data;

      // Validation
      if (!currentPassword || !newPassword) {
        return NextResponse.json({ error: "All fields required" }, { status: 400 });
      }

      if (newPassword.length < 8) {
        return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
      }

      // In production, you would verify current password and update in database
      return NextResponse.json({ success: true, message: "Password updated" });
    }

    if (type === "notifications") {
      const preferences = data;
      // In production, save to database
      return NextResponse.json({ success: true, message: "Preferences updated", data: preferences });
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  } catch (error) {
    console.error("Settings update error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
