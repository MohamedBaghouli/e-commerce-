import { useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function Footer() {
  const location = useLocation();
  const footerRef = useRef(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("revealed"); obs.unobserve(el); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (location.pathname.startsWith("/admin")) return null;

  return (
    <footer ref={footerRef} className="footer-reveal w-full py-12 px-8 mt-20 bg-zinc-50 border-t border-zinc-200/20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-screen-2xl mx-auto items-center">
        <div>
          <div className="text-sm font-black text-zinc-900 font-headline mb-4 uppercase tracking-widest">
            ATELIER DIGITAL
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <span className="footer-link text-zinc-400 text-xs tracking-widest uppercase cursor-pointer hover:text-zinc-600">Privacy Policy</span>
            <span className="footer-link text-zinc-400 text-xs tracking-widest uppercase cursor-pointer hover:text-zinc-600">Terms of Service</span>
            <span className="footer-link text-zinc-400 text-xs tracking-widest uppercase cursor-pointer hover:text-zinc-600">Shipping &amp; Returns</span>
            <span className="footer-link text-zinc-400 text-xs tracking-widest uppercase cursor-pointer hover:text-zinc-600">Sustainability</span>
          </div>
        </div>
        <div className="md:text-right">
          <p className="text-zinc-400 text-xs tracking-widest uppercase">&copy; 2024 ATELIER DIGITAL. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
