import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useState, useRef, useCallback } from "react";
import { publicApi } from "../api/client";

/* ── Staggered intersection observer for catalog cards ── */
function useCatalogReveal() {
  const gridRef = useRef(null);
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    const cards = el.querySelectorAll(".catalog-card");
    cards.forEach((card) => obs.observe(card));
    return () => obs.disconnect();
  });
  return gridRef;
}

const CATALOG_IMGS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBnR-rujyaS6nk2kqIm14rwLIbOvxQftKBGvnNJvLfSzKPr-deokMAbCGGhFGU04DyztbbZBp-whh22IWsU1nU51Vr_STl-U7qD3axxGwdXMzRNhmF10C953UWrd7y--dKvqp5KWKS8PIGB1GuOyNSQkUO7cxZM02ToSk6c6beEUtNfE-RPh6-k3ndWoE49WsV9otbOramt9Cbo1OQgUlG3Os0MI5mMK1oVe6KJZlZPTRQsA-iaU5yOdxyeUI_ylvPXGFxt7_-lLLE",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBO2ssfeGyS0WvFCOA1V_imVnTnsvS7OnOrzhla4I2zobaAjEe2hfSNOh3l7RZg9h0-nSRlVio_ZNlHI3fmbpdFTXoHa02cB8qTvEvgS4y3mcDSpP2W2ySjjfWIFK_1Swjbk8DKMqSdecfTVojFDXSMob4dsmzSlk9OnbcNgHgAj95pHhR0BoeoP97OftqA0dggt7QmVGZFIUhOuMKwoE9SForZzxSiLGzfSBRCY3Nu5x7WEehFNKReWwXmqhjnV7l40DHMFNcC4TY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDvSULKEBMJhvlSIqO_f1TM1rSQIPBrHQaud1QOnXnHIDC53zqw5w6oNH_yJheQgBmTwctyJCuig6vruQKuo21AV-5XDMJdNQRHzr72aGTjhIqgtMmikE7JWsuLtVog8NFJO1bxNXhrAR6vijw8J0BI3utK2J1JPyAjtERtf8lqxB5lNBIKWbjK0HkF-o8bPwraTn-DltnASMIQPPrNt5_Qklv02DT_anSUU5gu8nFTjIRd3B74tpWQFbHHzJxwO7k0BBpOQmMPP6M",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCapa5XQA9kvW9IiLnUfn0GceIDRy7FNG_lpm3u5nAGEaT-mt9Y4-f6yq8v8NcQSjF3yPgJ0OggHgb9pVrhkxsaLAJkqQ_lkEhN6sA1bkQxozFGlGMKnXvdZ1TubmQFLzviB_p6Zs6LssfTNHVr3Ug7SGb00-Sdsqo0GN7gX9WMiv0y-_1DH4xqoDNrvL0Yjh9Qjqkv6u-ILDirlluUxx9B-I04OctLduM4lIG3Z07oYRo788i-CzkKrnfllIlGaykrgBiCrmDNzQo",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCzFSO9C5md02h_94kKdI59GmPGKDeM0Y3kzHwNzvBVikCEK52WSIZsVG0K7LZHP5k9h17xsJOw2OI3LF1pYJDlyRthdYgVOQzZn1cEphuryIJYEDnpBaHdSuD530fYEJEILInTJG9vFDR8EjkbW1TLv6c2QjfHJ-4BGKBPw2IQwxl1Jo6L-7Ef0fKRx4ooXMsa36eGHHbPp24Xo1BHSKpl4fnopmlrEcPUbJnJi47O6FQP5DeAzZ2bHgGC3tyMpImDuZj48B5O55o",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBQAcSEm8rYElPtI1yaR9F6dV2K2BKEIQmvFtps7UCgEGuAfeZcLmxUiE2-2oakf6pDvUiHpc1MYS3KRTQtt5RtCB9v8vTI9dCxdpC8XPeYFPXsZdmkwzwlMDYsqQrvPwHEtxBQ-R3syuP9XAoIkqVA32pLtS3my5dVEXMCaRgPPpYbzxZz6ukFwZMhTHqjkK02XcKXQgcS6cG7MER_4zjmSQb-kIzHdILw5iJZZ6cbtJ_1-CuxjDvRBxNywFy0MhKDcabWyMkPZo0",
];

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCats, setSelectedCats] = useState([]);
  const [sort, setSort] = useState("newest");
  const [searchParams] = useSearchParams();
  const view = searchParams.get("view");

  useEffect(() => {
    publicApi.get("/categories").then((r) => setCategories(r.data)).catch(() => {});
    publicApi.get("/products").then((r) => setProducts(r.data)).catch(() => {});
  }, []);

  const toggleCat = (id) => {
    setSelectedCats((prev) => prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]);
  };

  const afterView = view === "new"
    ? products.filter((p) => p.is_new || p.is_featured)
    : products;

  const filtered = selectedCats.length > 0
    ? afterView.filter((p) => selectedCats.includes(p.category_id))
    : afterView;

  const title = view === "collections" ? "Collections" : view === "new" ? "New Arrivals" : "The Catalog";
  const subtitle = view === "collections"
    ? "Curated edits and seasonal collections, designed with intention."
    : view === "new"
    ? "The latest additions to our catalog. Be the first to discover what's new."
    : "Refined essentials for the modern lifestyle. Explore our collection of meticulously crafted pieces designed to elevate your everyday.";

  const gridRef = useCatalogReveal();

  return (
    <main className="pt-24 min-h-screen max-w-screen-2xl mx-auto px-8 page-enter">
      <header className="py-12 mb-8">
        <h1 className="text-5xl font-extrabold tracking-tighter mb-4 font-headline">{title}</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">
          {subtitle}
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-10">
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-widest uppercase text-on-surface-variant">Categories</h3>
            <div className="flex flex-col space-y-2">
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedCats.includes(cat.id)}
                    onChange={() => toggleCat(cat.id)}
                    className="rounded border-outline-variant text-primary focus:ring-primary"
                  />
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-widest uppercase text-on-surface-variant">Price Range</h3>
            <div className="space-y-4">
              <input type="range" min="0" max="1000" className="w-full accent-primary bg-surface-container-highest rounded-lg h-1.5" />
              <div className="flex justify-between text-xs font-semibold">
                <span>$0</span><span>$1,000+</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-widest uppercase text-on-surface-variant">Colors</h3>
            <div className="grid grid-cols-5 gap-2">
              <button className="w-8 h-8 rounded-full bg-zinc-900 ring-2 ring-offset-2 ring-primary" />
              <button className="w-8 h-8 rounded-full bg-white border border-outline-variant" />
              <button className="w-8 h-8 rounded-full bg-stone-400" />
              <button className="w-8 h-8 rounded-full bg-[#003ec7]" />
              <button className="w-8 h-8 rounded-full bg-stone-200" />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-widest uppercase text-on-surface-variant">Size</h3>
            <div className="grid grid-cols-3 gap-2">
              {["XS", "S", "M", "L", "XL"].map((s) => (
                <button key={s} className={`py-2 text-xs font-bold border rounded transition-colors ${s === "M" ? "bg-primary text-white border-primary" : "border-outline-variant hover:border-primary hover:text-primary"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-1">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-outline-variant/10">
            <span className="text-sm font-medium text-on-surface-variant">
              Showing {filtered.length} of {products.length} products
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
            {filtered.map((p, i) => (
              <article key={p.id} className="catalog-card group" style={{ transitionDelay: `${(i % 6) * 80}ms` }}>
                <Link to={`/products/${p.id}`}>
                  <div className="relative aspect-[3/4] mb-4 bg-surface-container-low rounded-lg overflow-hidden">
                    <img
                      src={CATALOG_IMGS[i % CATALOG_IMGS.length]}
                      alt={p.name}
                      className="catalog-card-img w-full h-full object-cover"
                    />
                    {p.is_new && (
                      <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-black px-2 py-1 tracking-widest uppercase rounded-sm">New</span>
                    )}
                    <button className="quick-add absolute bottom-4 right-4 bg-white/90 backdrop-blur text-primary p-3 rounded-full shadow-lg">
                      <span className="material-symbols-outlined">add_shopping_cart</span>
                    </button>
                  </div>
                </Link>
                <div className="space-y-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg leading-tight tracking-tight">{p.name}</h3>
                    <span className="font-semibold text-primary">${p.price}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant font-medium">{p.material || "Apparel"}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <nav className="mt-20 flex items-center justify-center space-x-2">
            <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-10 h-10 rounded-lg bg-primary text-white font-bold text-sm">1</button>
            <button className="w-10 h-10 rounded-lg hover:bg-surface-container-high font-bold text-sm transition-colors">2</button>
            <button className="w-10 h-10 rounded-lg hover:bg-surface-container-high font-bold text-sm transition-colors">3</button>
            <span className="px-2 text-on-surface-variant">...</span>
            <button className="w-10 h-10 rounded-lg hover:bg-surface-container-high font-bold text-sm transition-colors">12</button>
            <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </nav>
        </section>
      </div>
    </main>
  );
}
