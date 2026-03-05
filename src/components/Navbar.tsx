"use client";

import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const { toggleCart, cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close menu when navigating
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "MENU", href: "/menu" },
    { label: "OFFERS", href: "/offers" },
    { label: "LOCATIONS", href: "/#locations" },
    { label: "CONTACT", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4">
      <div className="mx-auto max-w-7xl bg-white/90 backdrop-blur-md rounded-full px-4 md:px-6 py-3 flex items-center justify-between shadow-sm border border-white/20">
        {/* Mobile Toggle & Logo */}
        <div className="flex items-center space-x-2 md:space-x-0">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 md:hidden hover:bg-gray-100 rounded-full transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link href="/" className="font-serif text-lg md:text-xl font-bold tracking-tight text-navy-900">
            Master Burger
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[10px] lg:text-xs font-bold tracking-widest text-gray-500 hover:text-navy-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          <button className="hidden sm:flex p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search className="w-4 h-4 text-navy-900" />
          </button>

          <button
            onClick={toggleCart}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
          >
            <ShoppingBag className="w-4 h-4 text-navy-900" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full scale-90 md:scale-100">
                {cartCount}
              </span>
            )}
          </button>

          <Link href="/menu">
            <Button className="bg-navy-900 text-white rounded-full px-4 md:px-6 h-9 md:h-10 text-[10px] md:text-xs tracking-widest font-bold hover:bg-navy-800">
              <span className="sm:hidden">ORDER</span>
              <span className="hidden sm:inline">ORDER NOW</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4 bg-white/95 backdrop-blur-lg rounded-[2.5rem] p-8 shadow-2xl border border-white animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-2xl font-serif text-navy-900 hover:text-gray-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-6 border-t border-gray-100">
              <Link href="/menu" className="w-full">
                <Button className="w-full bg-navy-900 text-white rounded-2xl py-6 text-sm tracking-widest font-bold">
                  START ORDER
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
