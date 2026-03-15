import { NextRequest, NextResponse } from "next/server";

// GET /api/metrics - Returns dashboard metrics
export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const range = searchParams.get("range") || "30d";

    // Mock data - replace with Prisma queries when DB is connected
    const metrics = {
      totalUsers: 12847,
      totalUsersChange: 12.5,
      monthlyRevenue: 245000,
      monthlyRevenueChange: 8.2,
      newSignups: 284,
      newSignupsChange: 3.1,
      churnRate: 2.4,
      churnRateChange: -0.5,
      chartData: [
        { month: "Jan", users: 4000, revenue: 120000 },
        { month: "Feb", users: 5200, revenue: 145000 },
        { month: "Mar", users: 6100, revenue: 160000 },
        { month: "Apr", users: 7300, revenue: 175000 },
        { month: "May", users: 8200, revenue: 185000 },
        { month: "Jun", users: 9100, revenue: 195000 },
        { month: "Jul", users: 9800, revenue: 180000 },
        { month: "Aug", users: 10500, revenue: 195000 },
        { month: "Sep", users: 11200, revenue: 210000 },
        { month: "Oct", users: 11800, revenue: 225000 },
        { month: "Nov", users: 12300, revenue: 235000 },
        { month: "Dec", users: 12847, revenue: 245000 },
      ],
    };

    return NextResponse.json(metrics);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch metrics" },
      { status: 500 }
    );
  }
}
