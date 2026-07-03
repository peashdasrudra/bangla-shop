"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Grid3X3, List, ChevronDown, X, Star, Search } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { products as allProducts, categories, brands } from "@/lib/data";
import { cn } from "@/lib/utils";

type SortOption = "newest" | "price-low" | "price-high" | "popular" | "rating";
type ViewMode = "grid" | "list";

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)));
    }
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category.slug));
    }
    if (selectedBrands.length > 0) {
      result = result.filter((p) => p.brand && selectedBrands.includes(p.brand.slug));
    }
    result = result.filter((p) => {
      const price = p.salePrice || p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    switch (sort) {
      case "price-low": result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price)); break;
      case "price-high": result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price)); break;
      case "popular": result.sort((a, b) => b.reviewCount - a.reviewCount); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }

    return result;
  }, [search, selectedCategories, selectedBrands, priceRange, minRating, sort]);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) => prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]);
  };

  const toggleBrand = (slug: string) => {
    setSelectedBrands((prev) => prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange([0, 200000]);
    setMinRating(0);
    setSearch("");
  };

  const hasFilters = selectedCategories.length > 0 || selectedBrands.length > 0 || minRating > 0 || search;

  return (
    <div className="section-padding !pt-8">
      <div className="container-wide mx-auto px-6">
        {/* Page Header */}
        <div className="mb-8">
          <p className="label mb-2">Shop</p>
          <h1 className="heading-lg" style={{ color: "var(--color-text)" }}>All Products</h1>
          <p className="body-md mt-2">Discover our curated collection of premium products</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors",
                showFilters ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]" : "border-[var(--color-border)]"
              )}
            >
              <SlidersHorizontal size={16} /> Filters
              {hasFilters && <span className="w-5 h-5 rounded-full bg-[var(--color-accent)] text-white text-xs flex items-center justify-center">{selectedCategories.length + selectedBrands.length + (minRating > 0 ? 1 : 0)}</span>}
            </button>

            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--color-text-muted)" }} />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-text)" }}
              />
            </div>

            <p className="text-sm hidden md:block" style={{ color: "var(--color-text-muted)" }}>
              {filteredProducts.length} products
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="px-4 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors appearance-none pr-8"
              style={{ color: "var(--color-text)" }}
            >
              <option value="newest">Newest</option>
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>

            <div className="hidden md:flex items-center border border-[var(--color-border)] rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={cn("p-2.5 transition-colors", viewMode === "grid" ? "bg-[var(--color-surface)]" : "")}
              >
                <Grid3X3 size={16} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn("p-2.5 transition-colors", viewMode === "list" ? "bg-[var(--color-surface)]" : "")}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 280 }}
                exit={{ opacity: 0, width: 0 }}
                className="hidden md:block flex-shrink-0 overflow-hidden"
              >
                <div className="w-[280px] space-y-6">
                  {/* Clear Filters */}
                  {hasFilters && (
                    <button onClick={clearFilters} className="text-sm font-medium hover:text-[var(--color-accent)] transition-colors flex items-center gap-1" style={{ color: "var(--color-error)" }}>
                      <X size={14} /> Clear All Filters
                    </button>
                  )}

                  {/* Categories */}
                  <div>
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--color-text)" }}>Categories</h3>
                    <div className="space-y-2">
                      {categories.map((cat) => (
                        <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(cat.slug)}
                            onChange={() => toggleCategory(cat.slug)}
                            className="w-4 h-4 rounded border-2 border-[var(--color-border)] accent-[var(--color-accent)]"
                          />
                          <span className="text-sm group-hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                            {cat.name}
                          </span>
                          <span className="text-xs ml-auto" style={{ color: "var(--color-text-muted)" }}>({cat.productCount})</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Brands */}
                  <div>
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--color-text)" }}>Brands</h3>
                    <div className="space-y-2">
                      {brands.map((brand) => (
                        <label key={brand.id} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedBrands.includes(brand.slug)}
                            onChange={() => toggleBrand(brand.slug)}
                            className="w-4 h-4 rounded border-2 border-[var(--color-border)] accent-[var(--color-accent)]"
                          />
                          <span className="text-sm group-hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                            {brand.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--color-text)" }}>Price Range</h3>
                    <input
                      type="range"
                      min={0}
                      max={200000}
                      step={1000}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full accent-[var(--color-accent)]"
                    />
                    <div className="flex justify-between text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
                      <span>৳0</span>
                      <span>৳{priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--color-text)" }}>Minimum Rating</h3>
                    <div className="space-y-2">
                      {[4, 3, 2, 1].map((rating) => (
                        <button
                          key={rating}
                          onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                          className={cn(
                            "flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm transition-colors",
                            minRating === rating ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]" : "hover:bg-[var(--color-surface)]"
                          )}
                        >
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} size={12} fill={i < rating ? "var(--color-accent)" : "none"} stroke={i < rating ? "var(--color-accent)" : "var(--color-text-muted)"} />
                            ))}
                          </div>
                          <span>& Up</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 rounded-full bg-[var(--color-surface)] flex items-center justify-center mx-auto mb-4">
                  <Search size={32} style={{ color: "var(--color-text-muted)" }} />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--color-text)" }}>No products found</h3>
                <p className="text-sm mb-4" style={{ color: "var(--color-text-muted)" }}>Try adjusting your filters or search query</p>
                <button onClick={clearFilters} className="btn-primary text-sm">Clear Filters</button>
              </div>
            ) : (
              <div className={cn(
                "grid gap-4 md:gap-6",
                viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "grid-cols-1"
              )}>
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
