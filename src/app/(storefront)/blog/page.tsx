"use client";

import React, { useState } from "react";
import { blogPosts } from "@/lib/data";
import Link from "next/link";
import { Clock, Search, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Fashion", "Beauty", "Technology"];

  const filtered = activeCategory === "All"
    ? blogPosts
    : blogPosts.filter((p) => p.category === activeCategory);

  return (
    <div className="section-padding !pt-8">
      <div className="container-wide mx-auto px-6">
        {/* Header */}
        <div className="mb-12 text-center max-w-xl mx-auto">
          <p className="label mb-2">Our Blog</p>
          <h1 className="heading-lg" style={{ color: "var(--color-text)" }}>Latest Stories & Insights</h1>
          <p className="body-md mt-3">Discover the latest trends, guides, and tips from our team of industry experts.</p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-semibold transition-colors",
                activeCategory === cat
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)]"
              )}
              style={{ color: activeCategory === cat ? undefined : "var(--color-text-secondary)" }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((post) => (
            <article key={post.id} className="group flex flex-col h-full rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden card-hover">
              <div className="aspect-[16/10] overflow-hidden bg-[var(--color-surface)] relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute top-4 left-4 px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-sm">
                  {post.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs mb-3" style={{ color: "var(--color-text-muted)" }}>
                    <span>By {post.author}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime} min read</span>
                  </div>
                  <h2 className="text-lg font-bold mb-2 group-hover:text-[var(--color-accent)] transition-colors leading-snug" style={{ color: "var(--color-text)" }}>
                    {post.title}
                  </h2>
                  <p className="text-sm line-clamp-2" style={{ color: "var(--color-text-secondary)" }}>
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[var(--color-border)]">
                  <span className="text-sm font-semibold hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-1.5" style={{ color: "var(--color-primary)" }}>
                    Read Article <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
