"use client";
import React from "react";
import { motion } from "framer-motion";
import { Plus, Copy, Trash2, Zap, Calendar, Tag } from "lucide-react";
import { coupons } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function AdminCouponsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-md" style={{ color: "var(--color-text)" }}>Coupons</h1>
          <p className="body-sm mt-1">Manage discount coupons</p>
        </div>
        <button className="btn-primary !py-2.5 !px-4 flex items-center gap-2 text-sm"><Plus size={16} /> Create Coupon</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((coupon, i) => (
          <motion.div key={coupon.code} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] card-hover">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Zap size={16} style={{ color: "var(--color-accent)" }} />
                <span className="text-lg font-bold font-mono" style={{ color: "var(--color-accent)" }}>{coupon.code}</span>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-[var(--color-surface)] transition-colors"><Copy size={14} style={{ color: "var(--color-text-muted)" }} /></button>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>
                {coupon.type === "percentage" ? `${coupon.value}% Off` : `৳${coupon.value} Off`}
              </p>
              {coupon.minOrder && <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>Min order: ৳{coupon.minOrder}</p>}
              {coupon.maxDiscount && <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>Max discount: ৳{coupon.maxDiscount}</p>}
              <div className="flex items-center gap-1 text-xs" style={{ color: "var(--color-text-muted)" }}>
                <Calendar size={12} /> Expires: {coupon.expiresAt}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
