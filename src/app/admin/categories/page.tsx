"use client";

import React from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2, GripVertical } from "lucide-react";
import { categories } from "@/lib/data";

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-md" style={{ color: "var(--color-text)" }}>Categories</h1>
          <p className="body-sm mt-1">{categories.length} categories</p>
        </div>
        <button className="btn-primary !py-2.5 !px-4 flex items-center gap-2 text-sm">
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden card-hover"
          >
            <div className="aspect-[16/9] overflow-hidden bg-[var(--color-surface)]">
              {cat.image && <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />}
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{cat.icon} {cat.name}</h3>
                  <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>{cat.productCount} products</p>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 rounded-lg hover:bg-[var(--color-surface)] transition-colors"><Edit2 size={14} style={{ color: "var(--color-text-muted)" }} /></button>
                  <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"><Trash2 size={14} className="text-red-400" /></button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
