"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Download, Eye, Mail, Phone } from "lucide-react";
import { cn, getTimeAgo } from "@/lib/utils";

const mockCustomers = Array.from({ length: 10 }, (_, i) => ({
  id: `cust-${i + 1}`,
  name: ["Fatima Akter", "Rahim Hossain", "Nusrat Jahan", "Karim Uddin", "Ayesha Siddiqua", "Mahbub Alam", "Tasnim Rahman", "Sakib Hasan", "Rima Sultana", "Arif Chowdhury"][i],
  email: `customer${i + 1}@email.com`,
  phone: `+880 17${String(Math.floor(Math.random() * 100000000)).padStart(8, "0")}`,
  orders: Math.floor(Math.random() * 20) + 1,
  spent: Math.floor(Math.random() * 50000) + 1000,
  joinedAt: new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)),
  verified: Math.random() > 0.3,
}));

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-md" style={{ color: "var(--color-text)" }}>Customers</h1>
          <p className="body-sm mt-1">{mockCustomers.length} registered customers</p>
        </div>
        <button className="btn-outline !py-2.5 !px-4 flex items-center gap-2 text-sm">
          <Download size={16} /> Export
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Customer</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Contact</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Orders</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Total Spent</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Joined</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {mockCustomers.map((customer, i) => (
                <motion.tr key={customer.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface)] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white text-sm font-bold">{customer.name[0]}</div>
                      <span className="text-sm font-medium" style={{ color: "var(--color-text)" }}>{customer.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>{customer.email}</p>
                    <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{customer.phone}</p>
                  </td>
                  <td className="p-4 text-sm" style={{ color: "var(--color-text)" }}>{customer.orders}</td>
                  <td className="p-4 text-sm font-semibold" style={{ color: "var(--color-accent)" }}>৳{customer.spent.toLocaleString()}</td>
                  <td className="p-4 text-xs" style={{ color: "var(--color-text-muted)" }}>{getTimeAgo(customer.joinedAt)}</td>
                  <td className="p-4">
                    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", customer.verified ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700")}>
                      {customer.verified ? "Verified" : "Unverified"}
                    </span>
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
