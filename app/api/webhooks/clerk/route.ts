import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/webhooks/clerk - Handle Clerk webhook events
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, data } = body;

    switch (type) {
      case "user.created":
        await prisma.user.create({
          data: {
            clerkId: data.id,
            email: data.email_addresses?.[0]?.email_address || "",
            name: `${data.first_name || ""} ${data.last_name || ""}`.trim() || null,
            avatar: data.image_url || null,
          },
        });
        console.log("User created in database:", data.email_addresses?.[0]?.email_address);
        break;

      case "user.updated":
        await prisma.user.update({
          where: { clerkId: data.id },
          data: {
            email: data.email_addresses?.[0]?.email_address || "",
            name: `${data.first_name || ""} ${data.last_name || ""}`.trim() || null,
            avatar: data.image_url || null,
          },
        });
        console.log("User updated in database:", data.id);
        break;

      case "user.deleted":
        await prisma.user.update({
          where: { clerkId: data.id },
          data: { isActive: false },
        });
        console.log("User deactivated in database:", data.id);
        break;

      default:
        console.log("Unhandled webhook event:", type);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
