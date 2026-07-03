"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, TrendingUp, Clock } from "lucide-react";
import Link from "next/link";
import { products } from "@/lib/data";
import { formatBDT } from "@/lib/utils";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  const filteredProducts = query.length > 1
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  const trendingSearches = ["Jamdani Saree", "Panjabi", "Samsung", "Skincare", "Watch"];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg)] shadow-2xl max-h-[80vh] overflow-y-auto"
          >
            <div className="container-wide mx-auto px-4 md:px-6 py-6">
              {/* Search Input */}
              <div className="flex items-center gap-4">
                <div className="flex-1 relative">
                  <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--color-text-muted)" }} />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search products, brands, categories..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 text-lg rounded-2xl border-2 border-[var(--color-border)] bg-[var(--color-surface)] focus:border-[var(--color-accent)] focus:outline-none transition-colors"
                    style={{ color: "var(--color-text)" }}
                  />
                </div>
                <button
                  onClick={onClose}
                  className="p-3 rounded-xl hover:bg-[var(--color-surface)] transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Results or Suggestions */}
              <div className="mt-6">
                {query.length > 1 && filteredProducts.length > 0 ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--color-text-muted)" }}>
                      {filteredProducts.length} results
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {filteredProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={`/product/${product.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-4 p-4 rounded-2xl hover:bg-[var(--color-surface)] transition-colors group"
                        >
                          <div className="w-16 h-16 rounded-xl bg-[var(--color-surface)] overflow-hidden flex-shrink-0">
                            <img src={product.images[0]?.url} alt={product.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate group-hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }}>
                              {product.name}
                            </p>
                            <p className="text-sm font-bold mt-1" style={{ color: "var(--color-accent)" }}>
                              {formatBDT(product.salePrice || product.price)}
                              {product.salePrice && (
                                <span className="ml-2 line-through font-normal text-xs" style={{ color: "var(--color-text-muted)" }}>
                                  {formatBDT(product.price)}
                                </span>
                              )}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : query.length > 1 ? (
                  <div className="text-center py-12">
                    <p className="text-lg font-medium" style={{ color: "var(--color-text)" }}>No products found</p>
                    <p className="mt-2" style={{ color: "var(--color-text-muted)" }}>Try searching with different keywords</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--color-text-muted)" }}>
                        <TrendingUp size={14} /> Trending Searches
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {trendingSearches.map((term) => (
                          <button
                            key={term}
                            onClick={() => setQuery(term)}
                            className="px-4 py-2 rounded-full text-sm border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                            style={{ color: "var(--color-text-secondary)" }}
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--color-text-muted)" }}>
                        <Clock size={14} /> Popular Products
                      </p>
                      <div className="space-y-2">
                        {products.slice(0, 3).map((product) => (
                          <Link
                            key={product.id}
                            href={`/product/${product.slug}`}
                            onClick={onClose}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--color-surface)] transition-colors group"
                          >
                            <div className="w-10 h-10 rounded-lg bg-[var(--color-surface)] overflow-hidden flex-shrink-0">
                              <img src={product.images[0]?.url} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="text-sm font-medium truncate group-hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }}>
                              {product.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
