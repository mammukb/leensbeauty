"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const links = [
  { label: "Home", id: "hero" },
  { label: "Our Story", id: "story" },
  { label: "Products", id: "products" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { state, dispatch } = useCart();

  const cartCount = state.items.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-warmwhite/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <button
          className="text-3xl italic text-gold"
          style={{ fontFamily: "var(--font-cormorant), serif" }}
          onClick={() => scrollTo("hero")}
        >
          Leen&apos;s
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-sm uppercase tracking-wider text-charcoal transition hover:text-gold"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch({ type: "TOGGLE_CART" })}
            className="relative rounded-full border border-gold px-3 py-2 text-charcoal transition hover:bg-gold-light"
            aria-label="Open cart"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs text-white">
                {cartCount}
              </span>
            )}
          </button>

          <button
            className="rounded-md p-2 text-charcoal md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-gold-light bg-warmwhite md:hidden">
          <nav className="flex flex-col px-4 py-3">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="py-2 text-left text-sm uppercase tracking-wider text-charcoal"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
