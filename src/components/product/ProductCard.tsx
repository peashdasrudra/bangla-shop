"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import Link from "next/link";
import { Product } from "@/lib/types";
import { formatBDT, getDiscountPercentage } from "@/lib/utils";
import { useCart } from "@/lib/store/cart";
import { useWishlist } from "@/lib/store/wishlist";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem, isInCart } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative bg-[var(--color-bg)] rounded-2xl border border-[var(--color-border)] overflow-hidden card-hover"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-surface)]">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]?.url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.salePrice && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[var(--color-error)] text-white">
              -{getDiscountPercentage(product.price, product.salePrice)}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[var(--color-primary)] text-white">
              NEW
            </span>
          )}
          {product.isTrending && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[var(--color-accent)] text-white">
              TRENDING
            </span>
          )}
        </div>

        {/* Quick Actions (Positioned on top of image, but sibling to image Link) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 z-10">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.preventDefault(); toggleItem(product.id); }}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-colors ${
              inWishlist ? "bg-red-500 text-white" : "bg-white text-gray-700 hover:bg-red-500 hover:text-white"
            }`}
          >
            <Heart size={16} fill={inWishlist ? "white" : "none"} />
          </motion.button>
          <Link
            href={`/product/${product.slug}`}
            className="w-9 h-9 rounded-full bg-white text-gray-700 flex items-center justify-center shadow-lg hover:bg-[var(--color-primary)] hover:text-white transition-colors"
          >
            <Eye size={16} />
          </Link>
        </div>

        {/* Add to Cart Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-10">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.preventDefault();
              if (!inCart) addItem(product);
            }}
            className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
              inCart
                ? "bg-[var(--color-success)] text-white"
                : "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]"
            }`}
          >
            <ShoppingBag size={16} />
            {inCart ? "Added to Cart" : "Add to Cart"}
          </motion.button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        {product.brand && (
          <p className="text-xs font-medium uppercase tracking-wider mb-1" style={{ color: "var(--color-accent)" }}>
            {product.brand.name}
          </p>
        )}
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium leading-snug mb-2 line-clamp-2 group-hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }}>
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                fill={i < Math.floor(product.rating) ? "var(--color-accent)" : "none"}
                stroke={i < Math.floor(product.rating) ? "var(--color-accent)" : "var(--color-text-muted)"}
              />
            ))}
          </div>
          <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-base font-bold" style={{ color: "var(--color-text)" }}>
            {formatBDT(product.salePrice || product.price)}
          </span>
          {product.salePrice && (
            <span className="text-sm line-through" style={{ color: "var(--color-text-muted)" }}>
              {formatBDT(product.price)}
            </span>
          )}
        </div>

        {/* Stock indicator */}
        {product.stock <= product.lowStockThreshold && product.stock > 0 && (
          <p className="text-xs mt-2 font-medium" style={{ color: "var(--color-warning)" }}>
            Only {product.stock} left in stock
          </p>
        )}
      </div>
    </motion.div>
  );
}
