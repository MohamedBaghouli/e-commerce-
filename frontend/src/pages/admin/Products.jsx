import { useEffect, useState } from "react";
import { authApi } from "../../api/client";

const PRODUCT_IMGS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBO2ssfeGyS0WvFCOA1V_imVnTnsvS7OnOrzhla4I2zobaAjEe2hfSNOh3l7RZg9h0-nSRlVio_ZNlHI3fmbpdFTXoHa02cB8qTvEvgS4y3mcDSpP2W2ySjjfWIFK_1Swjbk8DKMqSdecfTVojFDXSMob4dsmzSlk9OnbcNgHgAj95pHhR0BoeoP97OftqA0dggt7QmVGZFIUhOuMKwoE9SForZzxSiLGzfSBRCY3Nu5x7WEehFNKReWwXmqhjnV7l40DHMFNcC4TY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDvSULKEBMJhvlSIqO_f1TM1rSQIPBrHQaud1QOnXnHIDC53zqw5w6oNH_yJheQgBmTwctyJCuig6vruQKuo21AV-5XDMJdNQRHzr72aGTjhIqgtMmikE7JWsuLtVog8NFJO1bxNXhrAR6vijw8J0BI3utK2J1JPyAjtERtf8lqxB5lNBIKWbjK0HkF-o8bPwraTn-DltnASMIQPPrNt5_Qklv02DT_anSUU5gu8nFTjIRd3B74tpWQFbHHzJxwO7k0BBpOQmMPP6M",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCapa5XQA9kvW9IiLnUfn0GceIDRy7FNG_lpm3u5nAGEaT-mt9Y4-f6yq8v8NcQSjF3yPgJ0OggHgb9pVrhkxsaLAJkqQ_lkEhN6sA1bkQxozFGlGMKnXvdZ1TubmQFLzviB_p6Zs6LssfTNHVr3Ug7SGb00-Sdsqo0GN7gX9WMiv0y-_1DH4xqoDNrvL0Yjh9Qjqkv6u-ILDirlluUxx9B-I04OctLduM4lIG3Z07oYRo788i-CzkKrnfllIlGaykrgBiCrmDNzQo",
];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    authApi.get("/admin/products").then((r) => setProducts(r.data)).catch(() => {});
  }, []);

  const toggle = (id) =>
    setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const toggleAll = () =>
    setSelected((p) => (p.length === products.length ? [] : products.map((x) => x.id)));

  const stockBar = (stock) => {
    const pct = Math.min(100, (stock / 100) * 100);
    const color = stock < 10 ? "bg-tertiary" : stock < 30 ? "bg-amber-500" : "bg-green-500";
    return (
      <div className="flex items-center gap-3">
        <div className="w-20 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
          <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
        </div>
        <span className="text-xs font-bold">{stock}</span>
      </div>
    );
  };

  const statusDot = (active) => (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${active ? "bg-green-500" : "bg-outline-variant"}`} />
      <span className="text-xs font-medium">{active ? "Active" : "Draft"}</span>
    </div>
  );

  const handleDelete = async () => {
    for (const id of selected) {
      await authApi.delete(`/admin/products/${id}`).catch(() => {});
    }
    setProducts((p) => p.filter((x) => !selected.includes(x.id)));
    setSelected([]);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tighter font-headline">Product Inventory</h1>
          <p className="text-on-surface-variant font-medium mt-1">Manage your product catalog and stock levels.</p>
        </div>
        <button className="bg-gradient-to-r from-primary to-primary-container text-white font-bold px-6 py-3 rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center gap-2 text-sm">
          <span className="material-symbols-outlined text-lg">add</span> Add Product
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: "Total Products", val: products.length || 1284, icon: "inventory_2", color: "text-primary" },
          { label: "Low Stock", val: 24, icon: "warning", color: "text-amber-500" },
          { label: "Active Categories", val: 18, icon: "category", color: "text-green-600" },
          { label: "Out of Stock", val: 7, icon: "remove_shopping_cart", color: "text-tertiary" },
        ].map((k) => (
          <div key={k.label} className="bg-surface-container-low rounded-2xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center">
              <span className={`material-symbols-outlined text-2xl ${k.color}`}>{k.icon}</span>
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-tight">{k.val}</span>
              <p className="text-xs font-bold text-on-surface-variant">{k.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bulk Actions */}
      {selected.length > 0 && (
        <div className="bg-primary/5 rounded-2xl p-4 flex items-center justify-between">
          <span className="text-sm font-bold">{selected.length} selected</span>
          <div className="flex gap-3">
            <button onClick={() => setSelected([])} className="text-sm font-bold text-on-surface-variant hover:text-on-surface transition-colors">Clear</button>
            <button onClick={handleDelete} className="text-sm font-bold text-error hover:underline flex items-center gap-1">
              <span className="material-symbols-outlined text-lg">delete</span> Delete
            </button>
          </div>
        </div>
      )}

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input type="text" placeholder="Search products..." className="w-full bg-surface-container-low rounded-xl pl-12 pr-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
        </div>
        <select className="bg-surface-container-low rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary font-bold">
          <option>All Categories</option>
          <option>Outerwear</option>
          <option>Footwear</option>
          <option>Accessories</option>
        </select>
        <select className="bg-surface-container-low rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary font-bold">
          <option>All Status</option>
          <option>Active</option>
          <option>Draft</option>
        </select>
      </div>

      {/* Products Table */}
      <div className="bg-surface-container-low rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-bold tracking-widest uppercase text-on-surface-variant bg-surface-container/50">
                <th className="p-4">
                  <input type="checkbox" checked={selected.length === products.length && products.length > 0} onChange={toggleAll} className="rounded border-outline-variant text-primary focus:ring-primary" />
                </th>
                <th className="p-4">Product</th>
                <th className="p-4">SKU</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Status</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {products.map((p, i) => (
                <tr key={p.id} className="hover:bg-surface-container/30 transition-colors">
                  <td className="p-4">
                    <input type="checkbox" checked={selected.includes(p.id)} onChange={() => toggle(p.id)} className="rounded border-outline-variant text-primary focus:ring-primary" />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={PRODUCT_IMGS[i % PRODUCT_IMGS.length]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <span className="font-bold text-sm">{p.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-on-surface-variant font-mono">{p.sku}</td>
                  <td className="p-4">
                    <span className="text-xs font-bold bg-surface-container px-2.5 py-1 rounded-full">{p.category_id?.slice(0, 8) || "General"}</span>
                  </td>
                  <td className="p-4 font-bold text-sm">${p.price}</td>
                  <td className="p-4">{stockBar(p.stock_quantity || 50)}</td>
                  <td className="p-4">{statusDot(p.is_active !== false)}</td>
                  <td className="p-4">
                    <button className="p-2 hover:bg-surface-container rounded-lg transition-colors">
                      <span className="material-symbols-outlined text-on-surface-variant text-xl">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-outline-variant/10">
          <span className="text-sm text-on-surface-variant font-medium">
            Showing 1-{products.length} of {products.length}
          </span>
          <div className="flex gap-1">
            <button className="p-2 hover:bg-surface-container rounded-lg transition-colors">
              <span className="material-symbols-outlined text-lg">chevron_left</span>
            </button>
            <button className="w-9 h-9 rounded-lg bg-primary text-white font-bold text-sm">1</button>
            <button className="w-9 h-9 rounded-lg hover:bg-surface-container font-bold text-sm transition-colors">2</button>
            <button className="p-2 hover:bg-surface-container rounded-lg transition-colors">
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
