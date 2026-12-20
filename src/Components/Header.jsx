import { Link, NavLink } from "react-router-dom";
import { ChefHat, ShoppingBag, ClipboardList } from "lucide-react";
import { useSelector } from "react-redux";

export default function Header() {
  const cart = useSelector((state) => state.CartReducer);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? "bg-orange-100 text-orange-700" : "text-stone-600 hover:bg-orange-50 hover:text-orange-700"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-orange-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-2xl font-black tracking-tight text-stone-900">
          <span className="rounded-xl bg-orange-500 p-2 text-white"><ChefHat size={23} /></span>
          crave<span className="text-orange-500">.</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navClass}>Menu</NavLink>
          <NavLink to="/orders" className={navClass}><ClipboardList size={17} /> <span className="hidden sm:inline">Orders</span></NavLink>
          <NavLink to="/cart" className={navClass}>
            <ShoppingBag size={17} /> Cart
            <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">{cartCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
