"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Download, Eye, MoreHorizontal } from "lucide-react";
import { formatBDT, cn, generateOrderId, getTimeAgo } from "@/lib/utils";
import { products } from "@/lib/data";

const orderStatuses = ["All", "Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"] as const;
const statusColors: Record<string, string> = {
  Pending: "bg-yellow-50 text-yellow-700",
  Confirmed: "bg-blue-50 text-blue-700",
  Processing: "bg-purple-50 text-purple-700",
  Shipped: "bg-indigo-50 text-indigo-700",
  Delivered: "bg-green-50 text-green-700",
  Cancelled: "bg-red-50 text-red-700",
};

const mockOrders = Array.from({ length: 12 }, (_, i) => ({
  id: generateOrderId(),
  customer: ["Fatima Akter", "Rahim Hossain", "Nusrat Jahan", "Karim Uddin", "Ayesha Siddiqua", "Mahbub Alam"][i % 6],
  phone: `+880 17${String(Math.floor(Math.random() * 100000000)).padStart(8, "0")}`,
  items: Math.floor(Math.random() * 5) + 1,
  total: Math.floor(Math.random() * 20000) + 500,
  status: orderStatuses[Math.floor(Math.random() * (orderStatuses.length - 1)) + 1],
  payment: ["bKash", "Nagad", "COD", "Card"][Math.floor(Math.random() * 4)],
  date: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)),
}));

export default function AdminOrdersPage() {
  const [activeStatus, setActiveStatus] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = mockOrders.filter((o) => {
    if (activeStatus !== "All" && o.status !== activeStatus) return false;
    if (search && !o.id.toLowerCase().includes(search.toLowerCase()) && !o.customer.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-md" style={{ color: "var(--color-text)" }}>Orders</h1>
          <p className="body-sm mt-1">{mockOrders.length} total orders</p>
        </div>
        <button className="btn-outline !py-2.5 !px-4 flex items-center gap-2 text-sm">
          <Download size={16} /> Export
        </button>
      </div>

      {/* Status Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2">
        {orderStatuses.map((status) => (
          <button
            key={status}
            onClick={() => setActiveStatus(status)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap",
              activeStatus === status
                ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                : "hover:bg-[var(--color-surface)]"
            )}
            style={{ color: activeStatus === status ? undefined : "var(--color-text-secondary)" }}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--color-text-muted)" }} />
        <input
          type="text"
          placeholder="Search by order ID or customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)]"
          style={{ color: "var(--color-text)" }}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Order ID</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Customer</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Items</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Total</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Payment</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Status</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Date</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order, i) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface)] transition-colors"
                >
                  <td className="p-4">
                    <span className="text-sm font-mono font-medium" style={{ color: "var(--color-accent)" }}>{order.id}</span>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="text-sm font-medium" style={{ color: "var(--color-text)" }}>{order.customer}</p>
                      <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{order.phone}</p>
                    </div>
                  </td>
                  <td className="p-4 text-sm" style={{ color: "var(--color-text-secondary)" }}>{order.items} items</td>
                  <td className="p-4 text-sm font-semibold" style={{ color: "var(--color-text)" }}>{formatBDT(order.total)}</td>
                  <td className="p-4">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[var(--color-surface)]" style={{ color: "var(--color-text-secondary)" }}>
                      {order.payment}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", statusColors[order.status] || "")}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 text-xs" style={{ color: "var(--color-text-muted)" }}>
                    {getTimeAgo(order.date)}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-[var(--color-surface-hover)] transition-colors">
                        <Eye size={14} style={{ color: "var(--color-text-muted)" }} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-[var(--color-surface-hover)] transition-colors">
                        <MoreHorizontal size={14} style={{ color: "var(--color-text-muted)" }} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
