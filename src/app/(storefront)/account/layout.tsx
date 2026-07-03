"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, ShoppingCart, Heart, MapPin, Bell, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const accountNav = [
  { label: "Dashboard", href: "/account", icon: User },
  { label: "My Orders", href: "/account/orders", icon: ShoppingCart },
  { label: "Wishlist", href: "/account/wishlist", icon: Heart },
  { label: "Addresses", href: "/account/addresses", icon: MapPin },
  { label: "Profile", href: "/account/profile", icon: Settings },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="section-padding !pt-8">
      <div className="container-wide mx-auto px-6">
        <h1 className="heading-md mb-8" style={{ color: "var(--color-text)" }}>My Account</h1>
        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              <div className="flex items-center gap-3 mb-5 pb-5 border-b border-[var(--color-border)]">
                <div className="w-12 h-12 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white text-lg font-bold">A</div>
                <div><p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>Welcome!</p><p className="text-xs" style={{ color: "var(--color-text-muted)" }}>customer@email.com</p></div>
              </div>
              <nav className="space-y-1">
                {accountNav.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors", isActive ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]" : "hover:bg-[var(--color-surface-hover)]")} style={{ color: isActive ? undefined : "var(--color-text-secondary)" }}>
                      <item.icon size={16} />{item.label}
                    </Link>
                  );
                })}
                <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-red-50 text-red-400 w-full transition-colors">
                  <LogOut size={16} /> Logout
                </button>
              </nav>
            </div>
          </aside>
          <div className="lg:col-span-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
