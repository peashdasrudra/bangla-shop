"use client";
import React from "react";
import { Upload, Image as ImageIcon, Grid3X3, List } from "lucide-react";

const mediaItems = Array.from({ length: 12 }, (_, i) => ({
  id: `media-${i}`,
  url: [
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80",
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&q=80",
    "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&q=80",
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&q=80",
    "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=300&q=80",
    "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=300&q=80",
  ][i % 6],
  name: `product-image-${i + 1}.jpg`,
  size: `${Math.floor(Math.random() * 500 + 100)}KB`,
}));

export default function AdminMediaPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="heading-md" style={{ color: "var(--color-text)" }}>Media Library</h1><p className="body-sm mt-1">{mediaItems.length} files</p></div>
        <button className="btn-primary !py-2.5 !px-4 flex items-center gap-2 text-sm"><Upload size={16} /> Upload</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {mediaItems.map((item) => (
          <div key={item.id} className="group relative rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] cursor-pointer card-hover">
            <div className="aspect-square overflow-hidden"><img src={item.url} alt={item.name} className="w-full h-full object-cover" /></div>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
              <ImageIcon size={24} className="text-white" />
            </div>
            <div className="p-2"><p className="text-xs truncate" style={{ color: "var(--color-text)" }}>{item.name}</p><p className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>{item.size}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
