"use client";
import React from "react";
import { Star, ThumbsUp, Flag } from "lucide-react";
import { products } from "@/lib/data";

export default function AdminReviewsPage() {
  const allReviews = products.flatMap((p) => p.reviews.map((r) => ({ ...r, product: p.name })));
  return (
    <div className="space-y-6">
      <div><h1 className="heading-md" style={{ color: "var(--color-text)" }}>Reviews</h1><p className="body-sm mt-1">{allReviews.length} total reviews</p></div>
      <div className="space-y-4">
        {allReviews.slice(0, 10).map((review, i) => (
          <div key={`${review.id}-${i}`} className="p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white text-sm font-bold">{review.author[0]}</div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{review.author}{review.isVerified && <span className="ml-2 text-xs text-green-600">✓ Verified</span>}</p>
                  <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>on {review.product}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">{Array.from({ length: 5 }).map((_, j) => (<Star key={j} size={12} fill={j < review.rating ? "var(--color-accent)" : "none"} stroke={j < review.rating ? "var(--color-accent)" : "var(--color-text-muted)"} />))}</div>
            </div>
            <h4 className="text-sm font-semibold mb-1" style={{ color: "var(--color-text)" }}>{review.title}</h4>
            <p className="text-sm mb-3" style={{ color: "var(--color-text-secondary)" }}>{review.content}</p>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-xs hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text-muted)" }}><ThumbsUp size={12} /> Helpful ({review.helpful})</button>
              <button className="flex items-center gap-1 text-xs hover:text-red-500 transition-colors" style={{ color: "var(--color-text-muted)" }}><Flag size={12} /> Flag</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
