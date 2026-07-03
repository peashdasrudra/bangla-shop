"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Package, Truck, ArrowRight, Copy, Check } from "lucide-react";
import { generateOrderId, formatBDT } from "@/lib/utils";
import { useCart } from "@/lib/store/cart";

export default function CheckoutSuccessPage() {
  const [orderId] = useState(generateOrderId());
  const [copied, setCopied] = useState(false);
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  const copyOrderId = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="section-padding">
      <div className="container-narrow mx-auto px-6 text-center">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 15, delay: 0.2 }}
          className="w-24 h-24 rounded-full bg-[var(--color-success)] flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle size={48} className="text-white" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h1 className="heading-lg mb-3" style={{ color: "var(--color-text)" }}>Order Placed Successfully! 🎉</h1>
          <p className="body-lg max-w-lg mx-auto mb-8">
            Thank you for shopping with BanglaShop. Your order has been confirmed and will be processed shortly.
          </p>

          {/* Order ID */}
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] mb-8">
            <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>Order ID:</span>
            <span className="text-lg font-bold font-mono" style={{ color: "var(--color-accent)" }}>{orderId}</span>
            <button onClick={copyOrderId} className="p-1.5 rounded-lg hover:bg-[var(--color-surface-hover)] transition-colors">
              {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} style={{ color: "var(--color-text-muted)" }} />}
            </button>
          </div>

          {/* Status Timeline */}
          <div className="flex items-center justify-center gap-4 mb-10">
            {[
              { icon: CheckCircle, label: "Order Placed", active: true },
              { icon: Package, label: "Processing", active: false },
              { icon: Truck, label: "On The Way", active: false },
              { icon: CheckCircle, label: "Delivered", active: false },
            ].map((step, i) => (
              <React.Fragment key={step.label}>
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.active ? "bg-[var(--color-success)] text-white" : "bg-[var(--color-surface)] border border-[var(--color-border)]"}`}>
                    <step.icon size={18} />
                  </div>
                  <span className="text-xs font-medium" style={{ color: step.active ? "var(--color-success)" : "var(--color-text-muted)" }}>{step.label}</span>
                </div>
                {i < 3 && <div className={`w-12 h-0.5 rounded-full mt-[-20px] ${step.active ? "bg-[var(--color-success)]" : "bg-[var(--color-border)]"}`} />}
              </React.Fragment>
            ))}
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 max-w-2xl mx-auto text-left">
            <div className="p-5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--color-text-muted)" }}>Confirmation</p>
              <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>You will receive an SMS and email with order details</p>
            </div>
            <div className="p-5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--color-text-muted)" }}>Estimated Delivery</p>
              <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>2-5 business days depending on location</p>
            </div>
            <div className="p-5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--color-text-muted)" }}>Need Help?</p>
              <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>Call us at +880 1700-000000</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-primary inline-flex items-center justify-center gap-2">
              Continue Shopping <ArrowRight size={16} />
            </Link>
            <Link href="/track-order" className="btn-outline inline-flex items-center justify-center gap-2">
              Track Order
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
