import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CART_IMGS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBIlxBd77yK5bKkwO-QORjXSsR_ZYwvVLYHf6V6JnW8-5q-K4w9zSZb58kPHLqN2y8cxZC9VUKLxaZ3uFp7F2k_-Xp",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBoHoVMfe9YWjjidCaVkSC6-fNl-94khvPqgXDRVKNa3MWWB6a_zyy_wD4pZG0jGHc",
];

const SUGGEST_IMGS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBO2ssfeGyS0WvFCOA1V_imVnTnsvS7OnOrzhla4I2zobaAjEe2hfSNOh3l7RZg9h0-nSRlVio_ZNlHI3fmbpdFTXoHa02cB8qTvEvgS4y3mcDSpP2W2ySjjfWIFK_1Swjbk8DKMqSdecfTVojFDXSMob4dsmzSlk9OnbcNgHgAj95pHhR0BoeoP97OftqA0dggt7QmVGZFIUhOuMKwoE9SForZzxSiLGzfSBRCY3Nu5x7WEehFNKReWwXmqhjnV7l40DHMFNcC4TY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDvSULKEBMJhvlSIqO_f1TM1rSQIPBrHQaud1QOnXnHIDC53zqw5w6oNH_yJheQgBmTwctyJCuig6vruQKuo21AV-5XDMJdNQRHzr72aGTjhIqgtMmikE7JWsuLtVog8NFJO1bxNXhrAR6vijw8J0BI3utK2J1JPyAjtERtf8lqxB5lNBIKWbjK0HkF-o8bPwraTn-DltnASMIQPPrNt5_Qklv02DT_anSUU5gu8nFTjIRd3B74tpWQFbHHzJxwO7k0BBpOQmMPP6M",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCapa5XQA9kvW9IiLnUfn0GceIDRy7FNG_lpm3u5nAGEaT-mt9Y4-f6yq8v8NcQSjF3yPgJ0OggHgb9pVrhkxsaLAJkqQ_lkEhN6sA1bkQxozFGlGMKnXvdZ1TubmQFLzviB_p6Zs6LssfTNHVr3Ug7SGb00-Sdsqo0GN7gX9WMiv0y-_1DH4xqoDNrvL0Yjh9Qjqkv6u-ILDirlluUxx9B-I04OctLduM4lIG3Z07oYRo788i-CzkKrnfllIlGaykrgBiCrmDNzQo",
];

export default function Cart() {
  const { cart, removeItem, updateQty } = useCart();
  const items = cart?.items || [];
  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const shipping = subtotal > 200 ? 0 : 12;
  const total = subtotal + shipping;

  return (
    <main className="pt-24 min-h-screen max-w-screen-2xl mx-auto px-8 pb-24 page-enter">
      <header className="py-12">
        <h1 className="text-5xl font-extrabold tracking-tighter font-headline">Your Bag</h1>
        <p className="mt-2 text-on-surface-variant font-medium">{items.length} item{items.length !== 1 && "s"} in your bag</p>
      </header>

      {items.length === 0 ? (
        <div className="text-center py-32">
          <span className="material-symbols-outlined text-6xl text-outline-variant mb-6 block">shopping_bag</span>
          <h2 className="text-2xl font-bold mb-2">Your bag is empty</h2>
          <p className="text-on-surface-variant mb-8">Explore our catalog to find something you love.</p>
          <Link to="/catalog" className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-white font-bold px-8 py-4 rounded-full">
            Browse Catalog <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Items Column */}
          <div className="flex-1 space-y-8">
            {items.map((item, i) => (
              <article key={item.product_id} className="cart-item flex gap-6 p-6 bg-surface-container-low rounded-2xl" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-40 h-40 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container">
                  <img src={CART_IMGS[i % CART_IMGS.length]} alt={item.product_name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-sm">
                      {item.variant?.color || "Collection"}
                    </span>
                    <h3 className="text-lg font-bold tracking-tight mt-2">{item.product_name}</h3>
                    <p className="text-sm text-on-surface-variant font-medium">
                      {item.variant?.size ? `Size: ${item.variant.size}` : ""}{" "}
                      {item.variant?.color ? `| Color: ${item.variant.color}` : ""}
                    </p>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="flex items-center bg-surface-container rounded-full">
                      <button onClick={() => updateQty(item.variant_sku || item.product_id, Math.max(1, item.quantity - 1))} className="cart-qty-btn w-10 h-10 flex items-center justify-center hover:bg-surface-container-high rounded-l-full">
                        <span className="material-symbols-outlined text-lg">remove</span>
                      </button>
                      <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                      <button onClick={() => updateQty(item.variant_sku || item.product_id, item.quantity + 1)} className="cart-qty-btn w-10 h-10 flex items-center justify-center hover:bg-surface-container-high rounded-r-full">
                        <span className="material-symbols-outlined text-lg">add</span>
                      </button>
                    </div>
                    <div className="flex items-center gap-6">
                      <button onClick={() => removeItem(item.variant_sku || item.product_id)} className="text-on-surface-variant hover:text-error transition-colors">
                        <span className="material-symbols-outlined">delete_outline</span>
                      </button>
                      <span className="text-xl font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* Complete the Look */}
            <section className="mt-16">
              <h2 className="text-2xl font-extrabold tracking-tighter mb-6 font-headline">Complete the Look</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {["Organic Cotton Tee", "Minimal Leather Sneakers", "Structured Leather Bag"].map((name, i) => (
                  <div key={name} className="group cursor-pointer">
                    <div className="aspect-square rounded-xl overflow-hidden bg-surface-container-low mb-3">
                      <img src={SUGGEST_IMGS[i]} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <h4 className="font-bold text-sm">{name}</h4>
                    <p className="text-sm font-medium text-on-surface-variant">${(69 + i * 45).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Summary Sidebar */}
          <aside className="w-full lg:w-[380px] flex-shrink-0">
            <div className="bg-surface-container-low rounded-2xl p-8 sticky top-28 space-y-6">
              <h2 className="text-xl font-bold tracking-tight">Order Summary</h2>
              <div className="space-y-4 border-b border-outline-variant/10 pb-6">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-on-surface-variant">Estimated Tax</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="flex gap-3">
                <input type="text" placeholder="Promo code" className="flex-1 bg-surface-container rounded-full px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                <button className="px-6 py-3 text-sm font-bold border border-primary text-primary rounded-full hover:bg-primary/5 transition-colors">
                  Apply
                </button>
              </div>

              <Link to="/checkout" className="block w-full bg-gradient-to-r from-primary to-primary-container text-white font-bold text-center py-4 rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all">
                Proceed to Checkout
              </Link>

              <div className="flex items-center justify-center gap-2 text-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">lock</span>
                <span>Secure SSL Encrypted Checkout</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
