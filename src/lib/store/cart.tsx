"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { CartItem, Product, ProductVariant, Coupon } from "@/lib/types";
import { coupons as availableCoupons } from "@/lib/data";

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  coupon: Coupon | null;
  addItem: (product: Product, variant?: ProductVariant, quantity?: number) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  isInCart: (productId: string, variantId?: string) => boolean;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("bs-cart");
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch { /* empty */ }
    }
    const savedCoupon = localStorage.getItem("bs-coupon");
    if (savedCoupon) {
      try {
        setCoupon(JSON.parse(savedCoupon));
      } catch { /* empty */ }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("bs-cart", JSON.stringify(items));
    }
  }, [items, mounted]);

  const addItem = useCallback((product: Product, variant?: ProductVariant, quantity = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.variant?.id === variant?.id
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, variant, quantity }];
    });
  }, []);

  const removeItem = useCallback((productId: string, variantId?: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.variant?.id === variantId)
      )
    );
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number, variantId?: string) => {
    if (quantity <= 0) {
      removeItem(productId, variantId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.variant?.id === variantId
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
    setCoupon(null);
    localStorage.removeItem("bs-coupon");
  }, []);

  const applyCoupon = useCallback((code: string) => {
    const found = availableCoupons.find((c) => c.code.toLowerCase() === code.toLowerCase());
    if (!found) return { success: false, message: "Invalid coupon code" };
    if (new Date(found.expiresAt) < new Date()) return { success: false, message: "Coupon has expired" };
    setCoupon(found);
    localStorage.setItem("bs-coupon", JSON.stringify(found));
    return { success: true, message: `Coupon "${found.code}" applied! ${found.type === "percentage" ? `${found.value}% off` : `৳${found.value} off`}` };
  }, []);

  const removeCoupon = useCallback(() => {
    setCoupon(null);
    localStorage.removeItem("bs-coupon");
  }, []);

  const isInCart = useCallback((productId: string, variantId?: string) => {
    return items.some(
      (item) => item.product.id === productId && item.variant?.id === variantId
    );
  }, [items]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => {
    const price = item.variant?.salePrice || item.variant?.price || item.product.salePrice || item.product.price;
    return sum + price * item.quantity;
  }, 0);

  let discount = 0;
  if (coupon) {
    if (coupon.minOrder && subtotal < coupon.minOrder) {
      // Coupon minimum not met
    } else if (coupon.type === "percentage") {
      discount = (subtotal * coupon.value) / 100;
      if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
    } else {
      discount = coupon.value;
    }
  }

  const shippingCost = subtotal >= 2000 ? 0 : 80;
  const total = subtotal - discount + shippingCost;

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        discount,
        shippingCost,
        total,
        coupon,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
