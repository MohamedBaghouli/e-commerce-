import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { publicApi } from "../api/client";
import { useCart } from "../context/CartContext";

const DETAIL_IMGS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBnR-rujyaS6nk2kqIm14rwLIbOvxQftKBGvnNJvLfSzKPr-deokMAbCGGhFGU04DyztbbZBp-whh22IWsU1nU51Vr_STl-U7qD3axxGwdXMzRNhmF10C953UWrd7y--dKvqp5KWKS8PIGB1GuOyNSQkUO7cxZM02ToSk6c6beEUtNfE-RPh6-k3ndWoE49WsV9otbOramt9Cbo1OQgUlG3Os0MI5mMK1oVe6KJZlZPTRQsA-iaU5yOdxyeUI_ylvPXGFxt7_-lLLE",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBO2ssfeGyS0WvFCOA1V_imVnTnsvS7OnOrzhla4I2zobaAjEe2hfSNOh3l7RZg9h0-nSRlVio_ZNlHI3fmbpdFTXoHa02cB8qTvEvgS4y3mcDSpP2W2ySjjfWIFK_1Swjbk8DKMqSdecfTVojFDXSMob4dsmzSlk9OnbcNgHgAj95pHhR0BoeoP97OftqA0dggt7QmVGZFIUhOuMKwoE9SForZzxSiLGzfSBRCY3Nu5x7WEehFNKReWwXmqhjnV7l40DHMFNcC4TY",
];

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    publicApi.get(`/products/${id}`).then((r) => setProduct(r.data)).catch(() => {});
  }, [id]);

  if (!product) return <div className="min-h-screen pt-24 flex items-center justify-center"><div className="animate-pulse text-on-surface-variant">Loading...</div></div>;

  return (
    <main className="pt-24 min-h-screen max-w-screen-2xl mx-auto px-8 pb-24 page-enter">
      <nav className="flex items-center gap-2 text-sm text-on-surface-variant font-medium py-8">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <Link to="/catalog" className="hover:text-primary transition-colors">Catalog</Link>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-on-surface">{product.name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* Image Gallery */}
        <div className="flex-1 flex gap-4">
          <div className="hidden sm:flex flex-col gap-3">
            {DETAIL_IMGS.map((img, i) => (
              <button key={i} onClick={() => setImgIdx(i)} className={`detail-thumb w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 ${i === imgIdx ? "ring-2 ring-primary opacity-100" : "opacity-60 hover:opacity-100"}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="detail-img-wrap flex-1 aspect-[3/4] bg-surface-container-low">
            <img src={DETAIL_IMGS[imgIdx]} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Details */}
        <div className="lg:w-[480px] flex-shrink-0 space-y-8">
          <div>
            <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-sm">
              {product.material || "Collection"}
            </span>
            <h1 className="text-4xl font-extrabold tracking-tighter mt-3 font-headline">{product.name}</h1>
            <p className="text-3xl font-bold text-primary mt-2">${product.price}</p>
          </div>

          <p className="text-on-surface-variant leading-relaxed">{product.description || "Crafted from premium materials with meticulous attention to detail. Designed for the modern wardrobe."}</p>

          {/* Color */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-widest uppercase text-on-surface-variant">Color</h3>
            <div className="flex gap-3">
              {["bg-zinc-900", "bg-stone-400", "bg-[#003ec7]"].map((c, i) => (
                <button key={i} onClick={() => setSelectedColor(i)} className={`w-10 h-10 rounded-full ${c} transition-transform duration-200 hover:scale-110 active:scale-90 ${i === selectedColor ? "ring-2 ring-offset-2 ring-primary" : ""}`} />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold tracking-widest uppercase text-on-surface-variant">Size</h3>
              <button className="text-sm font-bold text-primary hover:underline">Size Guide</button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {["XS", "S", "M", "L", "XL"].map((s) => (
                <button key={s} onClick={() => setSelectedSize(s)} className={`size-chip py-3 rounded-xl text-sm font-bold ${s === selectedSize ? "bg-primary text-white" : "bg-surface-container hover:bg-surface-container-high"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add */}
          <div className="flex gap-4">
            <div className="flex items-center bg-surface-container rounded-full">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="cart-qty-btn w-12 h-12 flex items-center justify-center hover:bg-surface-container-high rounded-l-full">
                <span className="material-symbols-outlined">remove</span>
              </button>
              <span className="w-12 text-center font-bold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="cart-qty-btn w-12 h-12 flex items-center justify-center hover:bg-surface-container-high rounded-r-full">
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
            <button
              onClick={() => addItem(product.id, null, qty)}
              className="btn-pulse flex-1 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95"
            >
              <span className="material-symbols-outlined">shopping_bag</span> Add to Bag
            </button>
          </div>

          <button className="w-full py-4 border border-outline-variant rounded-full font-bold text-sm hover:bg-surface-container transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95">
            <span className="material-symbols-outlined">favorite_border</span> Add to Wishlist
          </button>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            {[
              { icon: "local_shipping", label: "Free Shipping" },
              { icon: "replay", label: "30-Day Returns" },
              { icon: "verified", label: "Authenticity" },
            ].map((f) => (
              <div key={f.icon} className="text-center p-4 bg-surface-container-low rounded-xl transition-transform duration-300 hover:scale-105 hover:shadow-md">
                <span className="material-symbols-outlined text-primary text-2xl mb-1 block">{f.icon}</span>
                <span className="text-xs font-bold">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
