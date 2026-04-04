import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  if (isAdmin) return null;

  const itemCount = cart?.items?.length || 0;

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav bg-white/80">
      <div className="flex justify-between items-center px-8 py-4 w-full max-w-screen-2xl mx-auto">
        <Link to="/" className="text-2xl font-black tracking-tighter text-zinc-900 font-headline">
          ATELIER
        </Link>
        <div className="hidden md:flex items-center space-x-8 font-headline font-bold tracking-tight">
          <Link to="/catalog" className={`transition-colors ${location.pathname === '/catalog' && !location.search ? 'text-zinc-900 border-b-2 border-blue-700 pb-1' : 'text-zinc-500 hover:text-zinc-800'}`}>
            Catalog
          </Link>
          <Link to="/catalog?view=collections" className={`transition-colors ${location.search.includes('view=collections') ? 'text-zinc-900 border-b-2 border-blue-700 pb-1' : 'text-zinc-500 hover:text-zinc-800'}`}>Collections</Link>
          <Link to="/catalog?view=new" className={`transition-colors ${location.search.includes('view=new') ? 'text-zinc-900 border-b-2 border-blue-700 pb-1' : 'text-zinc-500 hover:text-zinc-800'}`}>New Arrivals</Link>
          <Link to="/journal" className={`transition-colors ${location.pathname === '/journal' ? 'text-zinc-900 border-b-2 border-blue-700 pb-1' : 'text-zinc-500 hover:text-zinc-800'}`}>Journal</Link>
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/cart" className="relative text-zinc-500 hover:text-blue-700 transition-colors">
            <span className="material-symbols-outlined" style={itemCount > 0 ? { fontVariationSettings: "'FILL' 1" } : {}}>shopping_bag</span>
            {itemCount > 0 && <span className="absolute -top-1 -right-2 text-xs font-bold text-primary">{itemCount}</span>}
          </Link>
          {user ? (
            <div className="flex items-center space-x-4">
              {user.role === "admin" && (
                <Link to="/admin" className="text-zinc-500 hover:text-blue-700 transition-colors">
                  <span className="material-symbols-outlined">admin_panel_settings</span>
                </Link>
              )}
              <Link to="/profile" className="text-zinc-500 hover:text-blue-700 transition-colors">
                <span className="material-symbols-outlined">person</span>
              </Link>
              <button onClick={logout} className="text-zinc-500 hover:text-blue-700 transition-colors">
                <span className="material-symbols-outlined text-sm">logout</span>
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-zinc-500 hover:text-blue-700 transition-colors">
              <span className="material-symbols-outlined">person</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
