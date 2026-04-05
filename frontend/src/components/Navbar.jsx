import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useEffect, useState, useRef } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const [scrolled, setScrolled] = useState(false);
  const prevCount = useRef(0);
  const [badgeBounce, setBadgeBounce] = useState(false);

  // scroll listener — toggle glass
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdmin) return null;

  const itemCount = cart?.items?.length || 0;

  // badge bounce on count change
  if (itemCount !== prevCount.current) {
    if (itemCount > prevCount.current) setBadgeBounce(true);
    prevCount.current = itemCount;
  }

  const linkClass = (path, opts) => {
    const match = opts?.search
      ? location.search.includes(opts.search)
      : location.pathname === path && !location.search;
    return `nav-link ${match ? 'active text-zinc-900 font-bold' : 'text-zinc-500 hover:text-zinc-800'}`;
  };

  return (
    <nav className={`fixed top-0 w-full z-50 glass-nav transition-all duration-500 ${scrolled ? 'nav-scrolled' : 'bg-white/80'}`}>
      <div className="flex justify-between items-center px-8 py-4 w-full max-w-screen-2xl mx-auto">
        <Link to="/" className="text-2xl font-black tracking-tighter text-zinc-900 font-headline hover:scale-105 transition-transform duration-300">
          ATELIER
        </Link>
        <div className="hidden md:flex items-center space-x-8 font-headline font-bold tracking-tight">
          <Link to="/catalog" className={linkClass('/catalog')}>Catalog</Link>
          <Link to="/catalog?view=collections" className={linkClass('/catalog', { search: 'view=collections' })}>Collections</Link>
          <Link to="/catalog?view=new" className={linkClass('/catalog', { search: 'view=new' })}>New Arrivals</Link>
          <Link to="/journal" className={linkClass('/journal')}>Journal</Link>
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/cart" className="relative text-zinc-500 hover:text-blue-700 transition-colors hover:scale-110 transition-transform duration-200">
            <span className="material-symbols-outlined" style={itemCount > 0 ? { fontVariationSettings: "'FILL' 1" } : {}}>shopping_bag</span>
            {itemCount > 0 && (
              <span
                className={`absolute -top-1 -right-2 text-xs font-bold text-primary ${badgeBounce ? 'badge-pop' : ''}`}
                onAnimationEnd={() => setBadgeBounce(false)}
              >
                {itemCount}
              </span>
            )}
          </Link>
          {user ? (
            <div className="flex items-center space-x-4">
              {user.role === "admin" && (
                <Link to="/admin" className="text-zinc-500 hover:text-blue-700 transition-colors hover:scale-110 transition-transform duration-200">
                  <span className="material-symbols-outlined">admin_panel_settings</span>
                </Link>
              )}
              <Link to="/profile" className="text-zinc-500 hover:text-blue-700 transition-colors hover:scale-110 transition-transform duration-200">
                <span className="material-symbols-outlined">person</span>
              </Link>
              <button onClick={logout} className="text-zinc-500 hover:text-blue-700 transition-colors hover:scale-110 transition-transform duration-200">
                <span className="material-symbols-outlined text-sm">logout</span>
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-zinc-500 hover:text-blue-700 transition-colors hover:scale-110 transition-transform duration-200">
              <span className="material-symbols-outlined">person</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
