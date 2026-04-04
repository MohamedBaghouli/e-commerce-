import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/client";

export default function Profile() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    authApi.get("/orders/my").then((r) => setOrders(r.data)).catch(() => {});
  }, []);

  if (!user) return null;

  return (
    <main className="pt-24 min-h-screen max-w-screen-2xl mx-auto px-8 pb-24">
      <header className="py-12">
        <h1 className="text-5xl font-extrabold tracking-tighter font-headline">My Account</h1>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Profile Card */}
        <aside className="w-full lg:w-[320px] flex-shrink-0">
          <div className="bg-surface-container-low rounded-2xl p-8 sticky top-28 space-y-6">
            <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-black mx-auto">
              {user.first_name?.[0]}{user.last_name?.[0]}
            </div>
            <div className="text-center">
              <h2 className="text-lg font-bold">{user.first_name} {user.last_name}</h2>
              <p className="text-sm text-on-surface-variant">{user.email}</p>
              <span className="inline-block mt-2 px-3 py-0.5 bg-primary/10 text-primary text-xs font-bold rounded-full capitalize">{user.role}</span>
            </div>
            <div className="border-t border-outline-variant/10 pt-4 space-y-2">
              {[
                { icon: "shopping_bag", label: "Orders", val: orders.length },
                { icon: "favorite", label: "Wishlist", val: 0 },
                { icon: "local_offer", label: "Coupons", val: 0 },
              ].map((s) => (
                <div key={s.icon} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-surface-variant text-xl">{s.icon}</span>
                    <span className="text-sm font-medium">{s.label}</span>
                  </div>
                  <span className="text-sm font-bold">{s.val}</span>
                </div>
              ))}
            </div>
            <button onClick={logout} className="w-full py-3 border border-error text-error text-sm font-bold rounded-full hover:bg-error/5 transition-colors flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-lg">logout</span> Sign Out
            </button>
          </div>
        </aside>

        {/* Orders */}
        <section className="flex-1 space-y-8">
          <h2 className="text-2xl font-extrabold tracking-tight font-headline">Order History</h2>
          {orders.length === 0 ? (
            <div className="bg-surface-container-low rounded-2xl p-12 text-center">
              <span className="material-symbols-outlined text-5xl text-outline-variant mb-4 block">receipt_long</span>
              <h3 className="font-bold text-lg mb-1">No orders yet</h3>
              <p className="text-sm text-on-surface-variant">Your order history will appear here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => (
                <div key={o.id} className="bg-surface-container-low rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold">#{o.order_number}</h3>
                      <span className={`text-[10px] font-black tracking-widest uppercase px-2 py-0.5 rounded-sm ${
                        o.status === "delivered" ? "bg-green-100 text-green-700" :
                        o.status === "shipped" ? "bg-blue-100 text-blue-700" :
                        o.status === "processing" ? "bg-amber-100 text-amber-700" :
                        "bg-surface-container text-on-surface-variant"
                      }`}>
                        {o.status}
                      </span>
                    </div>
                    <p className="text-sm text-on-surface-variant">
                      {new Date(o.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                      {" · "}{o.items?.length || 0} items
                    </p>
                  </div>
                  <span className="text-xl font-bold">${o.total?.toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
