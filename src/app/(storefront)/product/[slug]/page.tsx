"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Star, Heart, Share2, ShoppingBag, Truck, Shield, RefreshCcw, Minus, Plus,
  ChevronRight, Check, Zap
} from "lucide-react";
import { products } from "@/lib/data";
import { formatBDT, getDiscountPercentage, cn } from "@/lib/utils";
import { useCart } from "@/lib/store/cart";
import { useWishlist } from "@/lib/store/wishlist";
import { ProductCard } from "@/components/product/ProductCard";

export default function ProductPage() {
  const params = useParams();
  const product = products.find((p) => p.slug === params.slug);
  const { addItem, isInCart } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "reviews" | "shipping">("description");

  if (!product) {
    return (
      <div className="section-padding text-center">
        <h1 className="heading-lg mb-4" style={{ color: "var(--color-text)" }}>Product Not Found</h1>
        <Link href="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const inCart = isInCart(product.id, selectedVariant?.id);
  const inWishlist = isInWishlist(product.id);
  const currentPrice = selectedVariant?.salePrice || selectedVariant?.price || product.salePrice || product.price;
  const originalPrice = selectedVariant?.price || product.price;
  const relatedProducts = products.filter((p) => p.category.id === product.category.id && p.id !== product.id);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="container-wide mx-auto px-6 py-3">
          <div className="flex items-center gap-2 text-xs" style={{ color: "var(--color-text-muted)" }}>
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/shop" className="hover:text-[var(--color-accent)] transition-colors">Shop</Link>
            <ChevronRight size={12} />
            <Link href={`/shop?category=${product.category.slug}`} className="hover:text-[var(--color-accent)] transition-colors">{product.category.name}</Link>
            <ChevronRight size={12} />
            <span style={{ color: "var(--color-text)" }}>{product.name}</span>
          </div>
        </div>
      </div>

      <div className="section-padding !pt-8">
        <div className="container-wide mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Gallery */}
            <div>
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="aspect-square rounded-2xl overflow-hidden bg-[var(--color-surface)] mb-4"
              >
                <img
                  src={product.images[selectedImage]?.url}
                  alt={product.images[selectedImage]?.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      "aspect-square rounded-xl overflow-hidden border-2 transition-all",
                      selectedImage === i ? "border-[var(--color-accent)] shadow-lg" : "border-[var(--color-border)] opacity-60 hover:opacity-100"
                    )}
                  >
                    <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Badges */}
              <div className="flex items-center gap-2 mb-3">
                {product.salePrice && (
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-[var(--color-error)] text-white">
                    {getDiscountPercentage(product.price, product.salePrice)}% OFF
                  </span>
                )}
                {product.isNewArrival && (
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-[var(--color-primary)] text-white">NEW</span>
                )}
                {product.stock <= product.lowStockThreshold && (
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-[var(--color-warning)] text-white">LOW STOCK</span>
                )}
              </div>

              {/* Brand */}
              {product.brand && (
                <Link href={`/shop?brand=${product.brand.slug}`} className="label hover:underline">
                  {product.brand.name}
                </Link>
              )}

              {/* Title */}
              <h1 className="heading-md mt-2 mb-3" style={{ color: "var(--color-text)" }}>{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "var(--color-accent)" : "none"} stroke={i < Math.floor(product.rating) ? "var(--color-accent)" : "var(--color-text-muted)"} />
                  ))}
                </div>
                <span className="text-sm font-medium" style={{ color: "var(--color-text)" }}>{product.rating}</span>
                <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>({product.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-bold" style={{ color: "var(--color-text)" }}>
                  {formatBDT(currentPrice)}
                </span>
                {currentPrice < originalPrice && (
                  <span className="text-lg line-through" style={{ color: "var(--color-text-muted)" }}>
                    {formatBDT(originalPrice)}
                  </span>
                )}
                {currentPrice < originalPrice && (
                  <span className="text-sm font-semibold" style={{ color: "var(--color-success)" }}>
                    Save {formatBDT(originalPrice - currentPrice)}
                  </span>
                )}
              </div>

              {/* Short Description */}
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--color-text-secondary)" }}>
                {product.shortDescription}
              </p>

              {/* Variants */}
              {product.variants.length > 0 && (
                <div className="mb-6">
                  <p className="text-sm font-semibold mb-3" style={{ color: "var(--color-text)" }}>
                    Variant: <span style={{ color: "var(--color-accent)" }}>{selectedVariant?.name}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant)}
                        className={cn(
                          "px-4 py-2.5 rounded-xl text-sm font-medium border transition-all",
                          selectedVariant?.id === variant.id
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                            : "border-[var(--color-border)] hover:border-[var(--color-accent)]/50"
                        )}
                      >
                        {variant.name}
                        {variant.stock <= 3 && variant.stock > 0 && (
                          <span className="ml-1 text-[10px] text-[var(--color-warning)]">({variant.stock} left)</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <p className="text-sm font-semibold mb-3" style={{ color: "var(--color-text)" }}>Quantity</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-[var(--color-border)] rounded-xl overflow-hidden">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-[var(--color-surface)] transition-colors">
                      <Minus size={16} />
                    </button>
                    <span className="w-12 text-center text-sm font-semibold" style={{ color: "var(--color-text)" }}>{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-[var(--color-surface)] transition-colors">
                      <Plus size={16} />
                    </button>
                  </div>
                  <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                    {product.stock > 0 ? `${product.stock} items in stock` : "Out of stock"}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-8">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { if (!inCart) addItem(product, selectedVariant || undefined, quantity); }}
                  disabled={product.stock === 0}
                  className={cn(
                    "flex-1 py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all",
                    inCart
                      ? "bg-[var(--color-success)] text-white"
                      : "btn-primary"
                  )}
                >
                  {inCart ? <><Check size={18} /> Added to Cart</> : <><ShoppingBag size={18} /> Add to Cart</>}
                </motion.button>

                <button
                  onClick={() => toggleItem(product.id)}
                  className={cn(
                    "p-4 rounded-xl border transition-all",
                    inWishlist ? "bg-red-500 text-white border-red-500" : "border-[var(--color-border)] hover:border-red-300 hover:text-red-500"
                  )}
                >
                  <Heart size={20} fill={inWishlist ? "white" : "none"} />
                </button>

                <button className="p-4 rounded-xl border border-[var(--color-border)] hover:bg-[var(--color-surface)] transition-colors">
                  <Share2 size={20} />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                {[
                  { icon: Truck, label: product.shippingInfo.freeShipping ? "Free Shipping" : `Delivery in ${product.shippingInfo.estimatedDays.min}-${product.shippingInfo.estimatedDays.max} days` },
                  { icon: Shield, label: "100% Authentic" },
                  { icon: RefreshCcw, label: "7-Day Returns" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[var(--color-surface)] text-center">
                    <Icon size={18} style={{ color: "var(--color-accent)" }} />
                    <span className="text-[11px] font-medium" style={{ color: "var(--color-text-secondary)" }}>{label}</span>
                  </div>
                ))}
              </div>

              {/* Payment & Delivery */}
              <div className="space-y-3 p-5 rounded-2xl border border-[var(--color-border)]">
                <div className="flex items-center gap-3">
                  <Zap size={16} style={{ color: "var(--color-accent)" }} />
                  <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    {product.shippingInfo.codAvailable ? "Cash on Delivery Available" : "Online Payment Only"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck size={16} style={{ color: "var(--color-accent)" }} />
                  <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    Estimated delivery: {product.shippingInfo.estimatedDays.min}-{product.shippingInfo.estimatedDays.max} business days
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>Pay with:</span>
                  {["bKash", "Nagad", "Visa", "COD"].map((m) => (
                    <span key={m} className="px-2 py-1 rounded text-[10px] font-medium border border-[var(--color-border)]" style={{ color: "var(--color-text-muted)" }}>{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-16">
            <div className="flex gap-1 border-b border-[var(--color-border)] mb-8">
              {(["description", "reviews", "shipping"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-6 py-3 text-sm font-medium border-b-2 transition-colors capitalize",
                    activeTab === tab
                      ? "border-[var(--color-accent)] text-[var(--color-accent)]"
                      : "border-transparent hover:text-[var(--color-accent)]"
                  )}
                  style={{ color: activeTab === tab ? undefined : "var(--color-text-secondary)" }}
                >
                  {tab === "reviews" ? `Reviews (${product.reviewCount})` : tab}
                </button>
              ))}
            </div>

            {activeTab === "description" && (
              <div className="prose max-w-none" style={{ color: "var(--color-text-secondary)" }}>
                <p className="text-sm leading-relaxed">{product.description}</p>
                {product.attributes.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-sm font-semibold mb-3" style={{ color: "var(--color-text)" }}>Specifications</h4>
                    <table className="w-full max-w-lg">
                      <tbody>
                        {product.attributes.map((attr) => (
                          <tr key={attr.name} className="border-b border-[var(--color-border)]">
                            <td className="py-3 text-sm font-medium pr-8" style={{ color: "var(--color-text)" }}>{attr.name}</td>
                            <td className="py-3 text-sm" style={{ color: "var(--color-text-secondary)" }}>{attr.values.join(", ")}</td>
                          </tr>
                        ))}
                        {product.sku && (
                          <tr className="border-b border-[var(--color-border)]">
                            <td className="py-3 text-sm font-medium pr-8" style={{ color: "var(--color-text)" }}>SKU</td>
                            <td className="py-3 text-sm" style={{ color: "var(--color-text-secondary)" }}>{product.sku}</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                {/* Rating Summary */}
                <div className="flex items-center gap-8 mb-8 p-6 rounded-2xl bg-[var(--color-surface)]">
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-1" style={{ color: "var(--color-text)" }}>{product.rating}</div>
                    <div className="flex items-center gap-0.5 mb-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "var(--color-accent)" : "none"} stroke={i < Math.floor(product.rating) ? "var(--color-accent)" : "var(--color-text-muted)"} />
                      ))}
                    </div>
                    <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{product.reviewCount} reviews</p>
                  </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-6">
                  {product.reviews.map((review) => (
                    <div key={review.id} className="p-5 rounded-2xl border border-[var(--color-border)]">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white text-sm font-bold">
                            {review.author[0]}
                          </div>
                          <div>
                            <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>
                              {review.author}
                              {review.isVerified && <span className="ml-2 text-xs font-normal" style={{ color: "var(--color-success)" }}>✓ Verified</span>}
                            </p>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} size={10} fill={i < review.rating ? "var(--color-accent)" : "none"} stroke={i < review.rating ? "var(--color-accent)" : "var(--color-text-muted)"} />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>{review.createdAt}</span>
                      </div>
                      <h4 className="text-sm font-semibold mb-1" style={{ color: "var(--color-text)" }}>{review.title}</h4>
                      <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{review.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="max-w-lg space-y-4 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                <div className="p-4 rounded-xl bg-[var(--color-surface)]">
                  <h4 className="font-semibold mb-2" style={{ color: "var(--color-text)" }}>Delivery Information</h4>
                  <ul className="space-y-2">
                    <li>• Inside Dhaka: 1-2 business days</li>
                    <li>• Outside Dhaka: 3-5 business days</li>
                    <li>• Free shipping on orders above ৳2,000</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-[var(--color-surface)]">
                  <h4 className="font-semibold mb-2" style={{ color: "var(--color-text)" }}>Return Policy</h4>
                  <ul className="space-y-2">
                    <li>• 7-day easy return policy</li>
                    <li>• Product must be unused and in original packaging</li>
                    <li>• Refund processed within 3-5 business days</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <h2 className="heading-md mb-8" style={{ color: "var(--color-text)" }}>You May Also Like</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.slice(0, 4).map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
