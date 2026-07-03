"use client";

import React from "react";
import { ShoppingBag, Heart, MapPin, Settings, ChevronRight } from "lucide-react";
import Link from "next/link";
import { formatBDT } from "@/lib/utils";

export default function AccountDashboard() {
  const stats = [
    { label: "Total Orders", value: "3", icon: ShoppingBag, color: "var(--color-primary)" },
    { label: "Wishlist Items", value: "5", icon: Heart, color: "var(--color-error)" },
    { label: "Saved Addresses", value: "1", icon: MapPin, color: "var(--color-accent)" },
  ];

  const recentOrders = [
    { id: "BS-A8B9C1D2", date: "July 2, 2026", status: "Processing", total: 12798 },
    { id: "BS-Y2Z4W8X1", date: "June 15, 2026", status: "Delivered", total: 3500 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold" style={{ color: "var(--color-text)" }}>Dashboard</h2>
        <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
          From your account dashboard you can view your recent orders, manage shipping addresses, and edit profile details.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold" style={{ color: "var(--color-text)" }}>{stat.value}</p>
              <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>{stat.label}</p>
            </div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `color-mix(in srgb, ${stat.color} 15%, transparent)` }}>
              <stat.icon size={20} style={{ color: stat.color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>Recent Orders</h3>
          <Link href="/account/orders" className="text-xs font-semibold hover:text-[var(--color-accent)] transition-colors flex items-center gap-1">
            View All <ChevronRight size={14} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs font-semibold" style={{ color: "var(--color-text-muted)" }}>
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Date</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Total</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-[var(--color-border)] last:border-0">
                  <td className="py-4 font-mono font-medium" style={{ color: "var(--color-accent)" }}>{order.id}</td>
                  <td className="py-4" style={{ color: "var(--color-text-secondary)" }}>{order.date}</td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${order.status === "Delivered" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 font-semibold" style={{ color: "var(--color-text)" }}>{formatBDT(order.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
