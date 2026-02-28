import { Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";

export function Navbar() {
  const { toggleCart, cartCount } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="mx-auto max-w-7xl bg-white/80 backdrop-blur-md rounded-full px-6 py-3 flex items-center justify-between shadow-sm border border-white/20">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="font-serif text-xl font-bold tracking-tight text-navy-900">
            Master Burger
          </Link>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            to="/menu"
            className="text-xs font-medium tracking-widest text-gray-500 hover:text-navy-900 transition-colors"
          >
            MENU
          </Link>
          <Link
            to="/offers"
            className="text-xs font-medium tracking-widest text-gray-500 hover:text-navy-900 transition-colors"
          >
            OFFERS
          </Link>
          <a
            href="/#locations"
            className="text-xs font-medium tracking-widest text-gray-500 hover:text-navy-900 transition-colors"
          >
            LOCATIONS
          </a>
          <Link
            to="/contact"
            className="text-xs font-medium tracking-widest text-gray-500 hover:text-navy-900 transition-colors"
          >
            CONTACT
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search className="w-4 h-4 text-navy-900" />
          </button>
          
          <button 
            onClick={toggleCart}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
          >
            <ShoppingBag className="w-4 h-4 text-navy-900" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          <Link to="/menu">
            <Button className="bg-navy-900 text-white rounded-full px-6 text-xs tracking-widest font-medium hover:bg-navy-800">
              ORDER NOW
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
