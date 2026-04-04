import { Link } from "react-router-dom";

const ARTICLES = [
  {
    title: "The Art of Capsule Wardrobes",
    excerpt: "Discover how fewer, better pieces can transform your daily routine and reduce decision fatigue.",
    date: "March 28, 2026",
    tag: "Style Guide",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnR-rujyaS6nk2kqIm14rwLIbOvxQftKBGvnNJvLfSzKPr-deokMAbCGGhFGU04DyztbbZBp-whh22IWsU1nU51Vr_STl-U7qD3axxGwdXMzRNhmF10C953UWrd7y--dKvqp5KWKS8PIGB1GuOyNSQkUO7cxZM02ToSk6c6beEUtNfE-RPh6-k3ndWoE49WsV9otbOramt9Cbo1OQgUlG3Os0MI5mMK1oVe6KJZlZPTRQsA-iaU5yOdxyeUI_ylvPXGFxt7_-lLLE",
  },
  {
    title: "Sustainable Materials We Love",
    excerpt: "From organic cotton to recycled cashmere — the fabrics shaping the future of conscious fashion.",
    date: "March 15, 2026",
    tag: "Sustainability",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBO2ssfeGyS0WvFCOA1V_imVnTnsvS7OnOrzhla4I2zobaAjEe2hfSNOh3l7RZg9h0-nSRlVio_ZNlHI3fmbpdFTXoHa02cB8qTvEvgS4y3mcDSpP2W2ySjjfWIFK_1Swjbk8DKMqSdecfTVojFDXSMob4dsmzSlk9OnbcNgHgAj95pHhR0BoeoP97OftqA0dggt7QmVGZFIUhOuMKwoE9SForZzxSiLGzfSBRCY3Nu5x7WEehFNKReWwXmqhjnV7l40DHMFNcC4TY",
  },
  {
    title: "Behind the Seams: Our Atelier Process",
    excerpt: "A look inside our design studio and the meticulous craftsmanship behind every piece.",
    date: "March 2, 2026",
    tag: "Behind the Scenes",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvSULKEBMJhvlSIqO_f1TM1rSQIPBrHQaud1QOnXnHIDC53zqw5w6oNH_yJheQgBmTwctyJCuig6vruQKuo21AV-5XDMJdNQRHzr72aGTjhIqgtMmikE7JWsuLtVog8NFJO1bxNXhrAR6vijw8J0BI3utK2J1JPyAjtERtf8lqxB5lNBIKWbjK0HkF-o8bPwraTn-DltnASMIQPPrNt5_Qklv02DT_anSUU5gu8nFTjIRd3B74tpWQFbHHzJxwO7k0BBpOQmMPP6M",
  },
];

export default function Journal() {
  return (
    <main className="pt-24 min-h-screen max-w-screen-2xl mx-auto px-8 pb-24">
      <header className="py-12 mb-8">
        <h1 className="text-5xl font-extrabold tracking-tighter mb-4 font-headline">The Journal</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">
          Stories, style guides, and insights from the world of considered design.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {ARTICLES.map((a) => (
          <article key={a.title} className="group cursor-pointer">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container-low mb-5">
              <img src={a.img} alt={a.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black tracking-widest uppercase text-primary bg-primary/10 px-2 py-0.5 rounded-sm">{a.tag}</span>
                <span className="text-xs text-on-surface-variant">{a.date}</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">{a.title}</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">{a.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
