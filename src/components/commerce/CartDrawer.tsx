"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/store/cart";
import { formatBDT } from "@/lib/utils";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, itemCount, subtotal, discount, shippingCost, total, coupon, updateQuantity, removeItem } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-50 bg-[var(--color-bg)] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} style={{ color: "var(--color-accent)" }} />
                <h2 className="text-lg font-semibold" style={{ color: "var(--color-text)" }}>
                  Shopping Cart
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[var(--color-accent)] text-white">
                  {itemCount}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-[var(--color-surface)] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-20 h-20 rounded-full bg-[var(--color-surface)] flex items-center justify-center mb-4">
                    <ShoppingBag size={32} style={{ color: "var(--color-text-muted)" }} />
                  </div>
                  <p className="text-lg font-medium mb-2" style={{ color: "var(--color-text)" }}>Your cart is empty</p>
                  <p className="text-sm mb-6" style={{ color: "var(--color-text-muted)" }}>Discover amazing products and add them to your cart</p>
                  <button onClick={onClose} className="btn-primary text-sm">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item, index) => (
                    <motion.div
                      key={`${item.product.id}-${item.variant?.id}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex gap-4 p-3 rounded-xl bg-[var(--color-surface)] group"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-[var(--color-surface-hover)]">
                        <img
                          src={item.product.images[0]?.url}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate" style={{ color: "var(--color-text)" }}>
                          {item.product.name}
                        </p>
                        {item.variant && (
                          <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>
                            {item.variant.name}
                          </p>
                        )}
                        <p className="text-sm font-bold mt-1" style={{ color: "var(--color-accent)" }}>
                          {formatBDT(
                            (item.variant?.salePrice || item.variant?.price || item.product.salePrice || item.product.price) * item.quantity
                          )}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 bg-[var(--color-bg)] rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.variant?.id)}
                              className="p-1.5 hover:bg-[var(--color-surface-hover)] rounded transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.variant?.id)}
                              className="p-1.5 hover:bg-[var(--color-surface-hover)] rounded transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id, item.variant?.id)}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[var(--color-border)] px-6 py-5 space-y-3">
                {shippingCost === 0 && (
                  <div className="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg" style={{ background: "var(--color-success)", color: "white" }}>
                    🎉 You qualify for free shipping!
                  </div>
                )}

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between" style={{ color: "var(--color-text-secondary)" }}>
                    <span>Subtotal</span>
                    <span className="font-medium" style={{ color: "var(--color-text)" }}>{formatBDT(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-{formatBDT(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between" style={{ color: "var(--color-text-secondary)" }}>
                    <span>Shipping</span>
                    <span className="font-medium" style={{ color: "var(--color-text)" }}>
                      {shippingCost === 0 ? "Free" : formatBDT(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[var(--color-border)] text-base font-bold" style={{ color: "var(--color-text)" }}>
                    <span>Total</span>
                    <span style={{ color: "var(--color-accent)" }}>{formatBDT(total)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
                >
                  Checkout <ArrowRight size={16} />
                </Link>
                <button
                  onClick={onClose}
                  className="w-full text-center text-sm font-medium py-2 hover:text-[var(--color-accent)] transition-colors"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
