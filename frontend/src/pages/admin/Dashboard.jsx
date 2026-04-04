import { useEffect, useState } from "react";
import { authApi } from "../../api/client";

const AVATARS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCzFSO9C5md02h_94kKdI59GmPGKDeM0Y3kzHwNzvBVikCEK52WSIZsVG0K7LZHP5k9h17xsJOw2OI3LF1pYJDlyRthdYgVOQzZn1cEphuryIJYEDnpBaHdSuD530fYEJEILInTJG9vFDR8EjkbW1TLv6c2QjfHJ-4BGKBPw2IQwxl1Jo6L-7Ef0fKRx4ooXMsa36eGHHbPp24Xo1BHSKpl4fnopmlrEcPUbJnJi47O6FQP5DeAzZ2bHgGC3tyMpImDuZj48B5O55o",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBQAcSEm8rYElPtI1yaR9F6dV2K2BKEIQmvFtps7UCgEGuAfeZcLmxUiE2-2oakf6pDvUiHpc1MYS3KRTQtt5RtCB9v8vTI9dCxdpC8XPeYFPXsZdmkwzwlMDYsqQrvPwHEtxBQ-R3syuP9XAoIkqVA32pLtS3my5dVEXMCaRgPPpYbzxZz6ukFwZMhTHqjkK02XcKXQgcS6cG7MER_4zjmSQb-kIzHdILw5iJZZ6cbtJ_1-CuxjDvRBxNywFy0MhKDcabWyMkPZo0",
];

const MOCK_ORDERS = [
  { id: "#ORD-2847", customer: "Elena Soros", avatar: 0, date: "Today, 2:34 PM", amount: "$1,284.00", status: "Processing" },
  { id: "#ORD-2846", customer: "Marcus Thorne", avatar: 1, date: "Today, 11:20 AM", amount: "$892.50", status: "Shipped" },
  { id: "#ORD-2845", customer: "Aria Chen", avatar: 0, date: "Yesterday", amount: "$2,150.00", status: "Delivered" },
  { id: "#ORD-2844", customer: "James Okafor", avatar: 1, date: "Yesterday", amount: "$456.00", status: "Processing" },
  { id: "#ORD-2843", customer: "Sofia Laurent", avatar: 0, date: "Dec 18", amount: "$1,890.00", status: "Delivered" },
];

const LOGS = [
  { icon: "person_add", text: "New customer registration: Aria Chen", time: "2 min ago", color: "text-primary" },
  { icon: "inventory_2", text: 'Low stock alert: "Merino Wool Overcoat" — 3 remaining', time: "15 min ago", color: "text-tertiary" },
  { icon: "shopping_cart", text: "Order #ORD-2847 placed by Elena Soros", time: "34 min ago", color: "text-primary" },
  { icon: "local_shipping", text: "Order #ORD-2846 shipped via Express", time: "1 hr ago", color: "text-green-600" },
];

const CATEGORIES = [
  { name: "Outerwear", pct: 28 },
  { name: "Footwear", pct: 24 },
  { name: "Accessories", pct: 20 },
  { name: "Tops", pct: 16 },
  { name: "Bottoms", pct: 12 },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    authApi.get("/admin/dashboard/stats").then((r) => setStats(r.data)).catch(() => {});
  }, []);

  const statusBadge = (s) => {
    const map = {
      Processing: "bg-amber-100 text-amber-700",
      Shipped: "bg-blue-100 text-blue-700",
      Delivered: "bg-green-100 text-green-700",
    };
    return map[s] || "bg-surface-container text-on-surface-variant";
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tighter font-headline">Dashboard Overview</h1>
        <p className="text-on-surface-variant font-medium mt-1">Welcome back. Here's what's happening today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Sales", value: `$${stats?.total_revenue?.toLocaleString() || "142,850"}`, change: "+12.4%", icon: "payments", positive: true },
          { label: "New Customers", value: stats?.total_users?.toString() || "1,240", change: "+8.2%", icon: "group", positive: true },
          { label: "Low Stock Alerts", value: "24", change: "Critical", icon: "warning", positive: false },
        ].map((kpi) => (
          <article key={kpi.label} className="bg-surface-container-low rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-on-surface-variant">{kpi.label}</span>
              <span className={`material-symbols-outlined text-xl ${kpi.positive ? "text-primary" : "text-tertiary"}`}>{kpi.icon}</span>
            </div>
            <div>
              <span className="text-3xl font-extrabold tracking-tight">{kpi.value}</span>
              <span className={`ml-2 text-xs font-bold ${kpi.positive ? "text-green-600" : "text-tertiary"}`}>{kpi.change}</span>
            </div>
            {/* Mini bar chart visualization */}
            <div className="flex items-end gap-1 h-10">
              {[40, 65, 45, 80, 55, 90, 70, 85, 50, 95, 75, 60].map((h, i) => (
                <div key={i} className={`flex-1 rounded-sm transition-colors ${kpi.positive ? "bg-primary/20" : "bg-tertiary/20"}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders Table - takes 2 cols */}
        <section className="xl:col-span-2 bg-surface-container-low rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold tracking-tight">Recent Orders</h2>
            <button className="text-sm font-bold text-primary hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-bold tracking-widest uppercase text-on-surface-variant">
                  <th className="pb-4">Order</th>
                  <th className="pb-4">Customer</th>
                  <th className="pb-4">Date</th>
                  <th className="pb-4">Amount</th>
                  <th className="pb-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {MOCK_ORDERS.map((o) => (
                  <tr key={o.id} className="hover:bg-surface-container/50 transition-colors">
                    <td className="py-4 font-bold text-sm">{o.id}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <img src={AVATARS[o.avatar]} alt="" className="w-8 h-8 rounded-full object-cover" />
                        <span className="font-medium text-sm">{o.customer}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-on-surface-variant">{o.date}</td>
                    <td className="py-4 font-bold text-sm">{o.amount}</td>
                    <td className="py-4">
                      <span className={`text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full ${statusBadge(o.status)}`}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Sales by Category */}
        <section className="bg-surface-container-low rounded-2xl p-6">
          <h2 className="text-lg font-bold tracking-tight mb-6">Sales by Category</h2>
          <div className="space-y-5">
            {CATEGORIES.map((cat) => (
              <div key={cat.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{cat.name}</span>
                  <span className="font-bold">{cat.pct}%</span>
                </div>
                <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${cat.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* System Activity Log */}
      <section className="bg-surface-container-low rounded-2xl p-6">
        <h2 className="text-lg font-bold tracking-tight mb-6">System Activity</h2>
        <div className="space-y-4">
          {LOGS.map((log, i) => (
            <div key={i} className="flex items-start gap-4 py-3">
              <div className={`w-10 h-10 rounded-full bg-surface-container flex items-center justify-center flex-shrink-0`}>
                <span className={`material-symbols-outlined text-xl ${log.color}`}>{log.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{log.text}</p>
                <span className="text-xs text-on-surface-variant">{log.time}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
