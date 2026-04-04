import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/admin", icon: "dashboard", label: "Overview" },
  { to: "/admin/products", icon: "inventory_2", label: "Inventory" },
  { to: "/admin/orders", icon: "shopping_cart", label: "Orders" },
  { to: "/admin/customers", icon: "group", label: "Customers" },
  { to: "/admin/analytics", icon: "monitoring", label: "Analytics" },
];

export default function AdminSidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-zinc-50 flex flex-col p-6 space-y-8 font-body font-medium text-sm z-50">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center">
          <span className="text-white font-black text-xl font-headline">A</span>
        </div>
        <div>
          <h2 className="text-lg font-bold text-zinc-900 tracking-tighter font-headline">Admin Console</h2>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Store Management</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center px-4 py-3 space-x-3 rounded-lg transition-all hover:translate-x-1 duration-200 ${
                isActive
                  ? "bg-white text-blue-700 shadow-sm font-semibold"
                  : "text-zinc-500 hover:bg-zinc-200/50"
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-6 border-t border-zinc-200/50 space-y-1">
        <span className="flex items-center px-4 py-3 space-x-3 text-zinc-500 hover:bg-zinc-200/50 cursor-pointer transition-all">
          <span className="material-symbols-outlined">settings</span>
          <span>Settings</span>
        </span>
        <span className="flex items-center px-4 py-3 space-x-3 text-zinc-500 hover:bg-zinc-200/50 cursor-pointer transition-all">
          <span className="material-symbols-outlined">help</span>
          <span>Support</span>
        </span>
      </div>

      <div className="flex items-center space-x-3 pt-4 px-2">
        <div className="w-8 h-8 rounded-full bg-zinc-300 flex items-center justify-center text-xs font-bold text-zinc-600">
          {user?.first_name?.[0] || "A"}
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="text-xs font-bold text-zinc-900 truncate">{user?.first_name} {user?.last_name}</p>
          <p className="text-[10px] text-zinc-500 truncate">{user?.email}</p>
        </div>
        <button onClick={logout} className="text-zinc-400 hover:text-zinc-600">
          <span className="material-symbols-outlined text-sm">logout</span>
        </button>
      </div>
    </aside>
  );
}
