"use client";

import React from "react";
import { useWishlist } from "@/lib/store/wishlist";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product/ProductCard";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function AccountWishlistPage() {
  const { items } = useWishlist();
  const wishlistProducts = products.filter((p) => items.includes(p.id));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold" style={{ color: "var(--color-text)" }}>My Wishlist</h2>
        <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Items you saved to buy later.</p>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-[var(--color-border)] rounded-2xl">
          <div className="w-16 h-16 rounded-full bg-[var(--color-surface)] flex items-center justify-center mx-auto mb-4">
            <Heart size={28} style={{ color: "var(--color-text-muted)" }} />
          </div>
          <h3 className="text-base font-semibold mb-1" style={{ color: "var(--color-text)" }}>Wishlist is empty</h3>
          <p className="text-sm mb-6" style={{ color: "var(--color-text-muted)" }}>Explore our shop and save your favorite items.</p>
          <Link href="/shop" className="btn-primary text-sm">Explore Shop</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
