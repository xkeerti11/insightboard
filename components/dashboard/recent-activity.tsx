import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { recentActivityData } from "@/lib/dummy-data";

const statusVariants: Record<string, "success" | "destructive" | "warning"> = {
  success: "success",
  error: "destructive",
  warning: "warning",
};

export function RecentActivity() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="p-6 pb-3">
        <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-t border-slate-100">
              <th className="px-6 py-3 text-left text-xs font-medium uppercase text-slate-500">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase text-slate-500">Action</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase text-slate-500">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentActivityData.map((item) => (
              <tr key={item.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-6 py-3">
                  <div className="flex items-center gap-2">
                    <Avatar name={item.user} size="sm" />
                    <span className="text-sm font-medium text-slate-900">{item.user}</span>
                  </div>
                </td>
                <td className="px-6 py-3 text-sm text-slate-600">{item.action}</td>
                <td className="px-6 py-3 text-sm text-slate-500">{item.date}</td>
                <td className="px-6 py-3">
                  <Badge variant={statusVariants[item.status]}>{item.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
