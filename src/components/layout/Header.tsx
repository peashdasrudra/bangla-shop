"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, ShoppingBag, Heart, User, Menu, X, Sun, Moon,
  ChevronDown, Phone, Mail, MapPin
} from "lucide-react";
import { useTheme } from "@/lib/theme/ThemeProvider";
import { useCart } from "@/lib/store/cart";
import { useWishlist } from "@/lib/store/wishlist";
import { categories } from "@/lib/data";
import { cn, formatBDT } from "@/lib/utils";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";

export function Header() {
  const { isDark, toggleDark } = useTheme();
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[var(--color-primary)] text-white text-center py-2 px-4 text-sm font-medium relative overflow-hidden">
        <div className="animate-marquee whitespace-nowrap inline-block">
          <span className="mx-8">🎉 Free Shipping on orders above ৳2,000</span>
          <span className="mx-8">⚡ Flash Sale — Up to 40% Off</span>
          <span className="mx-8">📱 Pay with bKash & get extra 5% off</span>
          <span className="mx-8">🚚 Same-day delivery in Dhaka</span>
          <span className="mx-8">🎉 Free Shipping on orders above ৳2,000</span>
          <span className="mx-8">⚡ Flash Sale — Up to 40% Off</span>
          <span className="mx-8">📱 Pay with bKash & get extra 5% off</span>
          <span className="mx-8">🚚 Same-day delivery in Dhaka</span>
        </div>
      </div>

      {/* Top Bar */}
      <div className="hidden md:block border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="container-wide mx-auto px-6 flex items-center justify-between py-2 text-xs" style={{ color: "var(--color-text-muted)" }}>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1"><Phone size={12} /> +880 1700-000000</span>
            <span className="flex items-center gap-1"><Mail size={12} /> support@banglashop.com</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/track-order" className="hover:text-[var(--color-accent)] transition-colors">Track Order</Link>
            <Link href="/account" className="hover:text-[var(--color-accent)] transition-colors">My Account</Link>
            <span>🇧🇩 BDT (৳)</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "glass shadow-lg shadow-black/5"
            : "bg-[var(--color-bg)] border-b border-[var(--color-border)]"
        )}
      >
        <div className="container-wide mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-[var(--color-surface)] transition-colors"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-lg group-hover:scale-105 transition-transform">
                B
              </div>
              <span className="text-xl font-bold tracking-tight hidden sm:block" style={{ color: "var(--color-text)" }}>
                Bangla<span style={{ color: "var(--color-accent)" }}>Shop</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link href="/" className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-[var(--color-surface)] transition-colors" style={{ color: "var(--color-text)" }}>
                Home
              </Link>
              <div
                className="relative"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                <button className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-[var(--color-surface)] transition-colors flex items-center gap-1" style={{ color: "var(--color-text)" }}>
                  Categories <ChevronDown size={14} className={cn("transition-transform", megaMenuOpen && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {megaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] p-6 rounded-2xl shadow-2xl border border-[var(--color-border)] bg-[var(--color-bg)] mt-2"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/shop?category=${cat.slug}`}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--color-surface)] transition-colors group"
                          >
                            <span className="text-2xl">{cat.icon}</span>
                            <div>
                              <p className="text-sm font-medium group-hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }}>{cat.name}</p>
                              <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{cat.productCount} products</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
                        <Link href="/shop" className="text-sm font-medium hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-primary)" }}>
                          View All Categories →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Link href="/shop" className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-[var(--color-surface)] transition-colors" style={{ color: "var(--color-text)" }}>
                Shop
              </Link>
              <Link href="/shop?sale=true" className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-[var(--color-surface)] transition-colors" style={{ color: "var(--color-error)" }}>
                Sale 🔥
              </Link>
              <Link href="/blog" className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-[var(--color-surface)] transition-colors" style={{ color: "var(--color-text)" }}>
                Blog
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 md:gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-lg hover:bg-[var(--color-surface)] transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              <button
                onClick={toggleDark}
                className="p-2.5 rounded-lg hover:bg-[var(--color-surface)] transition-colors hidden md:flex"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <Link href="/account/wishlist" className="p-2.5 rounded-lg hover:bg-[var(--color-surface)] transition-colors relative hidden md:flex">
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[var(--color-error)] text-white text-[10px] font-bold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link href="/account" className="p-2.5 rounded-lg hover:bg-[var(--color-surface)] transition-colors hidden md:flex">
                <User size={20} />
              </Link>

              <button
                onClick={() => setCartOpen(true)}
                className="p-2.5 rounded-lg hover:bg-[var(--color-surface)] transition-colors relative"
                aria-label="Open cart"
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[var(--color-accent)] text-white text-[10px] font-bold flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-80 z-50 bg-[var(--color-bg)] shadow-2xl overflow-y-auto lg:hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                    <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center text-white font-bold">B</div>
                    <span className="text-lg font-bold">Bangla<span style={{ color: "var(--color-accent)" }}>Shop</span></span>
                  </Link>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-[var(--color-surface)]">
                    <X size={20} />
                  </button>
                </div>

                <nav className="space-y-1">
                  {[
                    { href: "/", label: "Home" },
                    { href: "/shop", label: "Shop" },
                    { href: "/shop?sale=true", label: "Sale 🔥" },
                    { href: "/blog", label: "Blog" },
                    { href: "/account", label: "My Account" },
                    { href: "/account/wishlist", label: "Wishlist" },
                    { href: "/track-order", label: "Track Order" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-xl text-sm font-medium hover:bg-[var(--color-surface)] transition-colors"
                      style={{ color: "var(--color-text)" }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--color-text-muted)" }}>Categories</p>
                  <div className="space-y-1">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/shop?category=${cat.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[var(--color-surface)] transition-colors"
                      >
                        <span>{cat.icon}</span>
                        <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{cat.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
                  <button
                    onClick={() => { toggleDark(); }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[var(--color-surface)] transition-colors w-full text-left"
                  >
                    {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    <span className="text-sm font-medium">{isDark ? "Light Mode" : "Dark Mode"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
