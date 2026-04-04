import { useLocation } from "react-router-dom";

export default function Footer() {
  const location = useLocation();
  if (location.pathname.startsWith("/admin")) return null;

  return (
    <footer className="w-full py-12 px-8 mt-20 bg-zinc-50 border-t border-zinc-200/20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-screen-2xl mx-auto items-center">
        <div>
          <div className="text-sm font-black text-zinc-900 font-headline mb-4 uppercase tracking-widest">
            ATELIER DIGITAL
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <span className="text-zinc-400 text-xs tracking-widest uppercase cursor-pointer hover:text-zinc-600 transition-opacity hover:opacity-70">Privacy Policy</span>
            <span className="text-zinc-400 text-xs tracking-widest uppercase cursor-pointer hover:text-zinc-600 transition-opacity hover:opacity-70">Terms of Service</span>
            <span className="text-zinc-400 text-xs tracking-widest uppercase cursor-pointer hover:text-zinc-600 transition-opacity hover:opacity-70">Shipping &amp; Returns</span>
            <span className="text-zinc-400 text-xs tracking-widest uppercase cursor-pointer hover:text-zinc-600 transition-opacity hover:opacity-70">Sustainability</span>
          </div>
        </div>
        <div className="md:text-right">
          <p className="text-zinc-400 text-xs tracking-widest uppercase">© 2024 ATELIER DIGITAL. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
