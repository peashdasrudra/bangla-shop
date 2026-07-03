"use client";

import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Youtube, MessageCircle, Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      {/* Newsletter Section */}
      <div className="section-padding !pb-0">
        <div className="container-wide mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-primary)] p-8 md:p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-3">Stay Updated</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Get 10% Off Your First Order</h3>
              <p className="text-white/70 mb-6 max-w-md mx-auto text-sm">Subscribe to our newsletter for exclusive deals, new arrivals, and style inspiration.</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 text-sm"
                />
                <button className="btn-accent flex items-center justify-center gap-2 !py-3 !px-6 !rounded-xl text-sm font-semibold">
                  Subscribe <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-lg">B</div>
              <span className="text-xl font-bold" style={{ color: "var(--color-text)" }}>
                Bangla<span style={{ color: "var(--color-accent)" }}>Shop</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--color-text-secondary)" }}>
              Bangladesh&apos;s premium online shopping destination. Quality products, trusted brands, and seamless delivery across the country.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Youtube, href: "#", label: "YouTube" },
                { icon: MessageCircle, href: "#", label: "WhatsApp" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-all"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5" style={{ color: "var(--color-text)" }}>Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Shop All", href: "/shop" },
                { label: "New Arrivals", href: "/shop?sort=newest" },
                { label: "Best Sellers", href: "/shop?sort=popular" },
                { label: "Sale", href: "/shop?sale=true" },
                { label: "Blog", href: "/blog" },
                { label: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5" style={{ color: "var(--color-text)" }}>Customer Service</h4>
            <ul className="space-y-3">
              {[
                { label: "My Account", href: "/account" },
                { label: "Track Order", href: "/track-order" },
                { label: "Shipping Policy", href: "/shipping-policy" },
                { label: "Returns & Refunds", href: "/returns" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5" style={{ color: "var(--color-text)" }}>Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" style={{ color: "var(--color-accent)" }} />
                <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>House 42, Road 11, Banani, Dhaka 1213, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} style={{ color: "var(--color-accent)" }} />
                <a href="tel:+8801700000000" className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text-secondary)" }}>+880 1700-000000</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} style={{ color: "var(--color-accent)" }} />
                <a href="mailto:support@banglashop.com" className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text-secondary)" }}>support@banglashop.com</a>
              </li>
            </ul>

            {/* Payment Methods */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--color-text-muted)" }}>We Accept</p>
              <div className="flex flex-wrap gap-2">
                {["bKash", "Nagad", "Visa", "MC", "COD"].map((method) => (
                  <span
                    key={method}
                    className="px-3 py-1.5 rounded-lg border border-[var(--color-border)] text-xs font-medium"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-border)]">
        <div className="container-wide mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            © 2026 BanglaShop. All rights reserved. Made with ❤️ in Bangladesh.
          </p>
          <div className="flex items-center gap-4 text-xs" style={{ color: "var(--color-text-muted)" }}>
            <span>🚚 SteadFast</span>
            <span>🏍️ Pathao</span>
            <span>📮 RedX</span>
            <span>📦 Sundarban</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
