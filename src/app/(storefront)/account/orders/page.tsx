"use client";

import React from "react";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { formatBDT } from "@/lib/utils";
import Link from "next/link";

const mockOrders = [
  { id: "BS-A8B9C1D2", date: "July 2, 2026", status: "Processing", itemsCount: 3, total: 12798 },
  { id: "BS-Y2Z4W8X1", date: "June 15, 2026", status: "Delivered", itemsCount: 1, total: 3500 },
  { id: "BS-M9L4K1P9", date: "May 28, 2026", status: "Delivered", itemsCount: 2, total: 4398 },
];

export default function AccountOrdersPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold" style={{ color: "var(--color-text)" }}>My Orders</h2>
        <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Track and manage your order history.</p>
      </div>

      <div className="space-y-4">
        {mockOrders.map((order) => (
          <div key={order.id} className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] flex flex-col md:flex-row md:items-center justify-between gap-4 card-hover">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono font-bold" style={{ color: "var(--color-accent)" }}>{order.id}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === "Delivered" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>Ordered on {order.date} • {order.itemsCount} Items</p>
            </div>
            <div className="flex items-center justify-between md:justify-end gap-6 pt-4 md:pt-0 border-t md:border-0 border-[var(--color-border)]">
              <div>
                <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>Total Amount</p>
                <p className="text-base font-bold" style={{ color: "var(--color-text)" }}>{formatBDT(order.total)}</p>
              </div>
              <Link href="/track-order" className="btn-outline !py-2 !px-4 text-xs font-semibold flex items-center gap-1.5">
                Track Order <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
