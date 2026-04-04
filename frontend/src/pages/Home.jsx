import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { publicApi } from "../api/client";

const HERO_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuCmB1h7jgYfg2PsBcisOsbmjr3VGe_gbg39pu2e4-1w5RY4qushn_f26X76DUKqwgjeaCt6sIMp5oh8GubN67qa-VP0rNTf2eUBAKIbhd5DT37F5q3rN5uaRXaAlFqXqVUCTfwln2jrDBrirpa0lvvJ8icHmq3TrNGsOGDhLpjmVa0cW_q74KiJF7DH2wSOz7sc_cCqJi9Iv6WDkjSY5Wg1swIdn7ZjGs0A_pjOSPnYGLn9BkRzia0PzqGfd2ZDK22dNOK0UZ6jRg4";
const CAT_MAIN = "https://lh3.googleusercontent.com/aida-public/AB6AXuBgSmtSdezPgafiq2vYU8JCAf1epteKzaim78R3GupdC_U9KddT09FA-AYVJkukGXe7PyHJqtdwdfvJyfvwqEuS6c95OqWQngPCkT5sjxA1Km54wK9P0VWA24FvgMipjKXU0fcmCCBzJMQOq1FUUiwtn6sAYQqgBPPVUeKqxGVqALnfzTwoV_-dBOMclm4s-0z3Y2q83XOeFY7y1vzOKQaRDITL5ZpUsLopOGAJnnK4fY1rjHti_R8jN90wt5w1zNutRgaRvJUGgAk";
const CAT_TOP = "https://lh3.googleusercontent.com/aida-public/AB6AXuB4L8MNA-p2oznyXccZKgMWP6DbPltJmcnhOIjtDypVOzKgfsTLTIwpPxQvm-1wt6mZ3GGyeR0fSSbP4tcHqmkfvqf0MX1MFS_kovUneWckrEDWRGmiu1Qw0cNpfKX2s1u8ZcPCH19K5UdVhnGJBROnXaz_zhTH2sNpH1sDNlce5hTy9PmfldY5SFN0TtfYeQCM49roBjGkINGEWq1GYcQhP6J7m7Dk2FgIYk2F9OxVOguf9lpy0tbp1L3lRcUSOMt9vreROYgL_1U";
const CAT_BOT = "https://lh3.googleusercontent.com/aida-public/AB6AXuB74fYbB5rxhGrE7sAuVvNYEO41bdPXtV1V2Csdc8Ro7nNAAdsw2hLdSAVFFcI3bFigOM63bnkxUp4qKWS-561IEcY30u9yFyhzaMaendnpbolBy9n7jHdMtsYNOTvGK8JrUAUFGJi1COIEpF4iffSIeKmXcfm8ARDwCTgp_N0eNYIyl-TI2pi5hT78d8IP0n2TdaknCX-7IDgDlrh_Bup3xQTyNbVHhhTAwm0zXELR21hMWPX4x4My-hFDKqD11SF7sSlXATejH0U";

const PRODUCT_IMGS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDxS13Q0gQ1jQF6BKQvO8dxy29rHYNff1wwraEp02AzgJPjgD0ZBXdWUCcyOH_OuU4Za7HJLNp7hBGEsVzL_fOjklJAoerMjfdZTdtITpwGHci__2HolEV6VwhHZs98KA7jMMfZgptD5L03Ef_RPx5xvCU85VlHd35RiJ2VJnZ1388So3DFptkekYNdomj4so4lFRsF3RpAJPOdgWGAeJHUtWswhUzzIGhccDqBMrWFneJz9n-CBMwY9MR-NA5BW-qGv_C55GHJ5kI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBpIdiQGF8O4wiqGAKtN6P1S7rn5CWPr_T7VdNyKlvDLJpEwmET0FLLKfip7mIGqyEEUQcCbbZOJsVH7ls20ajEA2M3Xjh9uRfCNdar5sy6KLsJO1qFTQub96EfnUo5VfAwBpwk9xr7T1_WzfLBWjziNLCGn4WD9XrqXPAISXdM8wG88bKmkwoDIjTSoRdTskelbHZ6mR4GXv22JYuRM5KDq3fHmiptBQbYUqJlVaq7ba07YJPUzAZUTxKTpkoJWrQtFFtm8yetibE",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDn_H55i35LisW_EJ1kR479KnsPyjGYuY4IovKRwyKsf0whcDGV_Kf0gU7bixoIc-cyCMPiOsdZfBwpv9_uArq_2J6udXSfUPqEGpVwlxDkPBUQbwLALdiwVLdOqY19tmfWAY-vWrb-JMoHJBXIanLMBUrIgsWxRHq1-62QUg1vYs5-GawxAUSSQN1Qc61tC63yri-stZ6FvNgQMh-1Jp_rhbUHOnSqbC6Uj1s3o7lGOGnlAcE23lEdf-Vll6v-SsGA5u7AaF7nBPg",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD5I07NKx9vH5gVfklbp6qAXhwPpV4KmsPmbzkdMeOLRY0-D9Wy4UzWM7swPiF7NGUeicljvz2TDJvJj66IEnhdKQ2GtKQw9z387x1LMi-ro_Vo58OaYDy1EYiYFqXt3RbmblPXq-XhmJjJCIBtoQ8qx8_Wps_4sAvVeoAVwKYCDSByQPaiqkVUmrCmo4u4VnBx06rwTP2lVEBkmCzsSMo3lsZJFfK1cqKYj8yhDxeDTehtwLT1WQjavAYqKYlRIPb2sX22K47HsFM",
];

const STATIC_PRODUCTS = [
  { name: "Over-sized Linen Shirt", sub: "Unisex / Bone White", price: "$120" },
  { name: "Iterative Boot 01", sub: "Italian Calf Leather", price: "$345" },
  { name: "Selvedge Denim Jacket", sub: "Raw Indigo / 14oz", price: "$180" },
  { name: "Architectural Tote", sub: "Pebbled Leather / Black", price: "$290" },
];

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    publicApi.get("/products?limit=4").then(r => setProducts(r.data)).catch(() => {});
  }, []);

  const displayProducts = products.length >= 4 ? products.slice(0, 4) : STATIC_PRODUCTS;

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[870px] flex items-center px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={HERO_IMG} alt="Editorial Portrait" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <span className="font-headline font-bold tracking-widest text-primary uppercase mb-4 block text-sm">
            Spring / Summer 2024
          </span>
          <h1 className="text-6xl md:text-8xl font-headline font-extrabold tracking-tighter text-on-surface leading-tight mb-6">
            Essential <br /> Minimalism.
          </h1>
          <p className="text-xl text-on-surface-variant max-w-md mb-10 leading-relaxed">
            A curated collection of timeless silhouettes designed for the modern digital nomad. Precision cut, ethically sourced.
          </p>
          <div className="flex gap-4">
            <Link to="/catalog" className="bg-gradient-to-r from-primary to-primary-container text-white px-10 py-4 rounded-md font-headline font-bold hover:opacity-90 transition-all active:scale-95">
              Shop Collection
            </Link>
            <button className="bg-surface-container-highest text-on-surface px-10 py-4 rounded-md font-headline font-bold hover:bg-surface-bright transition-all">
              View Journal
            </button>
          </div>
        </div>
      </section>

      {/* Category Bento Grid */}
      <section className="py-24 px-8 max-w-screen-2xl mx-auto">
        <div className="flex flex-col mb-16">
          <h2 className="text-4xl font-headline font-extrabold tracking-tight mb-2">Curated Edit</h2>
          <div className="w-20 h-1 bg-primary" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-[700px]">
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-low transition-all">
            <img src={CAT_MAIN} alt="Accessories" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-zinc-900/10 group-hover:bg-zinc-900/20 transition-all" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-3xl font-headline font-bold text-white mb-4">Objects &amp; Accessories</h3>
              <Link to="/catalog" className="text-white border-b-2 border-white/40 pb-1 hover:border-white transition-all text-sm font-bold uppercase tracking-widest">
                Explore Now
              </Link>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-8">
            <div className="group relative overflow-hidden rounded-xl bg-surface-container-low">
              <img src={CAT_TOP} alt="Outerwear" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-zinc-900/10" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-headline font-bold text-white mb-2">Signature Outerwear</h3>
                <Link to="/catalog" className="text-white text-xs font-bold uppercase tracking-widest underline underline-offset-4">Shop</Link>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl bg-surface-container-low">
              <img src={CAT_BOT} alt="Lounge" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-zinc-900/10" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-headline font-bold text-white mb-2">Sustainable Silk</h3>
                <Link to="/catalog" className="text-white text-xs font-bold uppercase tracking-widest underline underline-offset-4">Shop</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-headline font-extrabold tracking-tight mb-2">Trending Now</h2>
              <p className="text-on-surface-variant font-medium">Seasonal favorites from the community.</p>
            </div>
            <Link to="/catalog" className="text-primary font-headline font-bold flex items-center gap-2 hover:gap-4 transition-all">
              View All Catalog <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayProducts.map((p, i) => {
              const isFromApi = products.length >= 4;
              const name = isFromApi ? p.name : p.name;
              const sub = isFromApi ? (p.material || p.category_id) : p.sub;
              const price = isFromApi ? `$${p.price}` : p.price;
              const img = PRODUCT_IMGS[i];
              const id = isFromApi ? p.id : null;

              return (
                <div key={i} className="group">
                  <Link to={id ? `/products/${id}` : "/catalog"}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-container-lowest mb-4">
                      <img src={img} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  </Link>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-headline font-bold text-zinc-900">{name}</h4>
                      <p className="text-sm text-zinc-500">{sub}</p>
                    </div>
                    <span className="font-bold text-primary">{price}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 px-8">
        <div className="max-w-screen-xl mx-auto bg-surface-container-high rounded-3xl p-12 md:p-20 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-headline font-extrabold tracking-tight mb-6">Join the Digital Atelier.</h2>
              <p className="text-xl text-on-surface-variant leading-relaxed">
                Subscribe to receive early access to new collections, exclusive journal entries, and 10% off your first order.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
                <input className="flex-1 bg-surface-container-lowest border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-primary/30 transition-all outline-none text-on-surface" placeholder="Enter your email" type="email" />
                <button className="bg-primary text-white font-headline font-bold px-8 py-4 rounded-md hover:bg-primary-container transition-all" type="submit">
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-zinc-400">By subscribing, you agree to our Privacy Policy and Terms of Service.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
