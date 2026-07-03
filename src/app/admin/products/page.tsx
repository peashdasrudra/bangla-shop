"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, SlidersHorizontal, MoreHorizontal, Edit2, Trash2, Eye, Download } from "lucide-react";
import { products } from "@/lib/data";
import { formatBDT, cn } from "@/lib/utils";

export default function AdminProductsPage() {
  const [search, setSearch] = useState("");
  const filtered = search
    ? products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    : products;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-md" style={{ color: "var(--color-text)" }}>Products</h1>
          <p className="body-sm mt-1">{products.length} total products</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-outline !py-2.5 !px-4 flex items-center gap-2 text-sm">
            <Download size={16} /> Export
          </button>
          <button className="btn-primary !py-2.5 !px-4 flex items-center gap-2 text-sm">
            <Plus size={16} /> Add Product
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--color-text-muted)" }} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)]"
            style={{ color: "var(--color-text)" }}
          />
        </div>
        <button className="p-2.5 rounded-xl border border-[var(--color-border)] hover:bg-[var(--color-surface)] transition-colors">
          <SlidersHorizontal size={16} />
        </button>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Product</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>SKU</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Category</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Price</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Stock</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Rating</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Status</th>
                <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product, i) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface)] transition-colors"
                >
                  <td className="p-4"><input type="checkbox" className="rounded" /></td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-[var(--color-surface)] flex-shrink-0">
                        <img src={product.images[0]?.url} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate max-w-[250px]" style={{ color: "var(--color-text)" }}>{product.name}</p>
                        {product.brand && <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{product.brand.name}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-xs font-mono" style={{ color: "var(--color-text-muted)" }}>{product.sku}</td>
                  <td className="p-4 text-sm" style={{ color: "var(--color-text-secondary)" }}>{product.category.name}</td>
                  <td className="p-4">
                    <div>
                      <span className="text-sm font-semibold" style={{ color: "var(--color-accent)" }}>{formatBDT(product.salePrice || product.price)}</span>
                      {product.salePrice && (
                        <span className="block text-xs line-through" style={{ color: "var(--color-text-muted)" }}>{formatBDT(product.price)}</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      "text-xs font-medium px-2 py-1 rounded-lg",
                      product.stock <= product.lowStockThreshold
                        ? "bg-orange-50 text-orange-600"
                        : "bg-green-50 text-green-600"
                    )}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm" style={{ color: "var(--color-text)" }}>⭐ {product.rating}</span>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium",
                      product.isPublished ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
                    )}>
                      {product.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-[var(--color-surface-hover)] transition-colors" title="View">
                        <Eye size={14} style={{ color: "var(--color-text-muted)" }} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-[var(--color-surface-hover)] transition-colors" title="Edit">
                        <Edit2 size={14} style={{ color: "var(--color-text-muted)" }} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="Delete">
                        <Trash2 size={14} className="text-red-400" />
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
