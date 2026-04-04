import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/client";
import { useNavigate } from "react-router-dom";

const CHECKOUT_IMGS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA71QHFvSQtmH07tJoVRHWATmN0pW44h-TmQ9aPeGbsb0hgYWQCdhqj2RnFOZFxPw",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDNeMXMu0j8g7vfYXnm6C48s-E_DsFNRBNJz0oCZZqRYNAnWxUFLbvVFaMQeq59IQ",
];

export default function Checkout() {
  const { cart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const items = cart?.items || [];
  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const shipping = subtotal > 200 ? 0 : 12;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const [step, setStep] = useState(1);
  const [payTab, setPayTab] = useState("card");
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: user?.email || "", phone: "",
    address: "", city: "", state: "", zip: "", country: "United States",
    cardNumber: "", cardExpiry: "", cardCvc: "", cardName: "",
    shippingMethod: "standard",
  });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handlePlaceOrder = async () => {
    try {
      await authApi.post("/orders", {
        shipping_address: {
          street: form.address, city: form.city,
          state: form.state, zip_code: form.zip, country: form.country,
        },
        payment_method: payTab === "card" ? "credit_card" : "digital_wallet",
      });
      navigate("/profile");
    } catch { /* silent */ }
  };

  const stepClass = (n) =>
    `w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
      n <= step ? "bg-primary text-white" : "bg-surface-container-high text-on-surface-variant"
    }`;

  return (
    <main className="pt-24 min-h-screen max-w-screen-2xl mx-auto px-8 pb-24">
      <header className="py-12 mb-4">
        <h1 className="text-5xl font-extrabold tracking-tighter font-headline">Checkout</h1>
      </header>

      {/* Steps indicator */}
      <div className="flex items-center gap-0 mb-12">
        {[
          { n: 1, label: "Shipping Address" },
          { n: 2, label: "Shipping Method" },
          { n: 3, label: "Payment" },
        ].map(({ n, label }, idx) => (
          <div key={n} className="flex items-center">
            {idx > 0 && <div className={`w-24 h-0.5 mx-3 ${n <= step ? "bg-primary" : "bg-surface-container-highest"}`} />}
            <button onClick={() => n < step && setStep(n)} className={stepClass(n)}>{n}</button>
            <span className="ml-3 text-sm font-bold hidden sm:inline">{label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Form Column */}
        <div className="flex-1">
          {step === 1 && (
            <section className="space-y-8">
              <h2 className="text-2xl font-bold tracking-tight">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">First Name</label>
                  <input value={form.firstName} onChange={set("firstName")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">Last Name</label>
                  <input value={form.lastName} onChange={set("lastName")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">Email Address</label>
                  <input type="email" value={form.email} onChange={set("email")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">Phone Number</label>
                  <input type="tel" value={form.phone} onChange={set("phone")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">Street Address</label>
                  <input value={form.address} onChange={set("address")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">City</label>
                  <input value={form.city} onChange={set("city")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">State / Province</label>
                  <input value={form.state} onChange={set("state")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">ZIP Code</label>
                  <input value={form.zip} onChange={set("zip")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">Country</label>
                  <select value={form.country} onChange={set("country")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary">
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>France</option>
                  </select>
                </div>
              </div>
              <button onClick={() => setStep(2)} className="bg-gradient-to-r from-primary to-primary-container text-white font-bold px-10 py-4 rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all">
                Continue to Shipping
              </button>
            </section>
          )}

          {step === 2 && (
            <section className="space-y-8">
              <h2 className="text-2xl font-bold tracking-tight">Shipping Method</h2>
              <div className="space-y-4">
                {[
                  { id: "standard", label: "Standard Shipping", desc: "5-7 business days", price: "$12.00" },
                  { id: "express", label: "Express Shipping", desc: "2-3 business days", price: "$24.00" },
                  { id: "overnight", label: "Overnight Shipping", desc: "Next business day", price: "$36.00" },
                ].map((m) => (
                  <label key={m.id} className={`flex items-center justify-between p-6 rounded-2xl cursor-pointer transition-colors ${form.shippingMethod === m.id ? "bg-primary/5 ring-2 ring-primary" : "bg-surface-container-low hover:bg-surface-container"}`}>
                    <div className="flex items-center gap-4">
                      <input type="radio" name="ship" value={m.id} checked={form.shippingMethod === m.id} onChange={set("shippingMethod")} className="text-primary focus:ring-primary" />
                      <div>
                        <span className="font-bold">{m.label}</span>
                        <p className="text-sm text-on-surface-variant">{m.desc}</p>
                      </div>
                    </div>
                    <span className="font-bold">{m.price}</span>
                  </label>
                ))}
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="px-8 py-4 border border-outline-variant text-sm font-bold rounded-full hover:bg-surface-container transition-colors">Back</button>
                <button onClick={() => setStep(3)} className="bg-gradient-to-r from-primary to-primary-container text-white font-bold px-10 py-4 rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all">
                  Continue to Payment
                </button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="space-y-8">
              <h2 className="text-2xl font-bold tracking-tight">Payment Method</h2>
              <div className="flex gap-0 bg-surface-container-low rounded-full p-1 w-fit">
                <button onClick={() => setPayTab("card")} className={`px-6 py-2.5 rounded-full text-sm font-bold transition-colors ${payTab === "card" ? "bg-primary text-white" : ""}`}>
                  <span className="material-symbols-outlined text-sm align-middle mr-1">credit_card</span> Credit Card
                </button>
                <button onClick={() => setPayTab("digital")} className={`px-6 py-2.5 rounded-full text-sm font-bold transition-colors ${payTab === "digital" ? "bg-primary text-white" : ""}`}>
                  <span className="material-symbols-outlined text-sm align-middle mr-1">account_balance_wallet</span> Digital Pay
                </button>
              </div>
              {payTab === "card" && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface-variant">Card Number</label>
                    <input placeholder="1234 5678 9012 3456" value={form.cardNumber} onChange={set("cardNumber")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-on-surface-variant">Expiry Date</label>
                      <input placeholder="MM / YY" value={form.cardExpiry} onChange={set("cardExpiry")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-on-surface-variant">CVC</label>
                      <input placeholder="123" value={form.cardCvc} onChange={set("cardCvc")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface-variant">Cardholder Name</label>
                    <input value={form.cardName} onChange={set("cardName")} className="w-full bg-surface-container rounded-xl px-4 py-3 text-sm border-none focus:ring-2 focus:ring-primary" />
                  </div>
                </div>
              )}
              {payTab === "digital" && (
                <div className="flex gap-4">
                  {["Apple Pay", "Google Pay", "PayPal"].map((w) => (
                    <button key={w} className="flex-1 py-6 rounded-2xl bg-surface-container-low hover:bg-surface-container font-bold text-sm transition-colors">
                      {w}
                    </button>
                  ))}
                </div>
              )}

              {/* Conscious Choice */}
              <div className="flex items-start gap-4 bg-tertiary/5 rounded-2xl p-6">
                <span className="material-symbols-outlined text-tertiary text-2xl mt-0.5">eco</span>
                <div>
                  <h4 className="font-bold text-sm">Conscious Choice</h4>
                  <p className="text-sm text-on-surface-variant">Carbon-neutral shipping. We offset 100% of delivery emissions.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={() => setStep(2)} className="px-8 py-4 border border-outline-variant text-sm font-bold rounded-full hover:bg-surface-container transition-colors">Back</button>
                <button onClick={handlePlaceOrder} className="bg-gradient-to-r from-primary to-primary-container text-white font-bold px-10 py-4 rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined text-xl">lock</span> Place Order — ${total.toFixed(2)}
                </button>
              </div>
            </section>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <aside className="w-full lg:w-[380px] flex-shrink-0">
          <div className="bg-surface-container-low rounded-2xl p-8 sticky top-28 space-y-6">
            <h2 className="text-xl font-bold tracking-tight">Order Summary</h2>
            <div className="space-y-4">
              {items.map((item, i) => (
                <div key={item.product_id} className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container flex-shrink-0">
                    <img src={CHECKOUT_IMGS[i % CHECKOUT_IMGS.length]} alt={item.product_name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate">{item.product_name}</h4>
                    <p className="text-xs text-on-surface-variant">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-outline-variant/10 pt-4 space-y-3">
              <div className="flex justify-between text-sm"><span className="text-on-surface-variant">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-on-surface-variant">Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between text-sm"><span className="text-on-surface-variant">Tax</span><span>${tax.toFixed(2)}</span></div>
            </div>
            <div className="flex justify-between font-bold text-lg border-t border-outline-variant/10 pt-4">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
