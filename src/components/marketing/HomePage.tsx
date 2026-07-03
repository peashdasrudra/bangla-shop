"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight, Star, Truck, Shield, CreditCard, RefreshCcw,
  ChevronLeft, ChevronRight, Play, Quote, Zap, Clock, X
} from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { products, categories, testimonials, flashSale, blogPosts, brands } from "@/lib/data";
import { formatBDT } from "@/lib/utils";
import { useTheme } from "@/lib/theme/ThemeProvider";

// ============================================================
// Animated Counter
// ============================================================
function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <div ref={ref}>{prefix}{count.toLocaleString()}{suffix}</div>;
}

// ============================================================
// Flash Sale Countdown
// ============================================================
function CountdownTimer({ endTime }: { endTime: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const end = new Date(endTime).getTime();
      const now = Date.now();
      const diff = Math.max(0, end - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [endTime]);

  return (
    <div className="flex items-center gap-2 md:gap-3">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="text-center">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-xl md:text-2xl font-bold text-white">
            {String(value).padStart(2, "0")}
          </div>
          <p className="text-[10px] mt-1 text-white/60 uppercase tracking-wider">{label}</p>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// Section Header
// ============================================================
function SectionHeader({ label, title, subtitle, action, actionHref }: {
  label?: string; title: string; subtitle?: string; action?: string; actionHref?: string;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
      <div>
        {label && <p className="label mb-3">{label}</p>}
        <h2 className="heading-lg" style={{ color: "var(--color-text)" }}>{title}</h2>
        {subtitle && <p className="body-md mt-3 max-w-xl">{subtitle}</p>}
      </div>
      {action && actionHref && (
        <Link
          href={actionHref}
          className="group flex items-center gap-2 text-sm font-semibold shrink-0 hover:text-[var(--color-accent)] transition-colors"
          style={{ color: "var(--color-text)" }}
        >
          {action}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}

// ============================================================
// Homepage
// ============================================================
export function HomePage() {
  const { theme } = useTheme();
  const featuredProducts = products.filter((p) => p.isFeatured);
  const trendingProducts = products.filter((p) => p.isTrending);
  const newArrivals = products.filter((p) => p.isNewArrival);

  // Mouse coordinates state for premium radial hover highlight
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    setMousePosition({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <div>
      {/* Floating Bottom Merchant Hook Bar */}
      <div className="fixed bottom-6 left-6 z-[999] max-w-sm md:max-w-md bg-black/95 text-white p-4 rounded-2xl shadow-2xl border border-white/10 backdrop-blur-lg flex items-center justify-between gap-4 animate-slide-up">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[var(--color-accent)] uppercase tracking-wider">🚀 Want This Online Store?</p>
          <p className="text-[10px] text-white/70 truncate mt-0.5">Setup in 24 hours. BDT 9,999 only.</p>
        </div>
        <Link
          href="/launch-store"
          className="px-3.5 py-1.5 rounded-xl bg-[var(--color-accent)] text-black text-xs font-bold shrink-0 hover:scale-105 transition-all"
        >
          View Details
        </Link>
      </div>

      {/* ========================================
          HERO SECTION (1% World-Class Premium Design)
          ======================================== */}
      <section
        onMouseMove={handleMouseMove}
        className="relative min-h-[90vh] flex items-center bg-black overflow-hidden select-none border-b border-neutral-900"
      >
        {/* Dynamic Flashlight radial hover overlay */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-60"
          style={{
            background: `radial-gradient(circle 450px at ${mousePosition.x}px ${mousePosition.y}px, rgba(201, 169, 110, 0.15) 0%, transparent 100%)`
          }}
        />

        {/* Ambient background glows */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[var(--color-accent)]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

        {/* Premium Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />

        <div className="container-wide mx-auto px-6 relative z-10 py-16 md:py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-6 space-y-8"
            >
              <Link
                href="/launch-store"
                className="inline-flex items-center gap-2.5 px-4.5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md cursor-pointer hover:border-[var(--color-accent)]/40 hover:bg-white/10 transition-all text-xs font-semibold uppercase tracking-wider text-white"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
                <span>Launch Your Shop in 24 Hours — Buy Website Setup</span>
              </Link>

              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
                Brilliant stores for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] via-amber-200 to-amber-100">outstanding brands</span>
              </h1>

              <p className="text-neutral-400 text-lg leading-relaxed max-w-lg">
                Stripe-level aesthetics, seamless payment options, and automated SteadFast & Pathao couriers. Deliver a stellar shopping experience that hooks customers.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/shop" className="btn-accent !rounded-xl !py-4.5 !px-9 text-sm font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)] transition-all">
                  Browse Collection <ArrowRight size={18} />
                </Link>
                <Link
                  href="/launch-store"
                  className="btn-outline !border-white/15 !text-white hover:!bg-white/5 hover:!border-white/30 !rounded-xl !py-4.5 !px-9 text-sm font-bold text-center"
                >
                  Get Website Setup (৳9,999)
                </Link>
              </div>

              {/* Stats Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5 text-white">
                <div>
                  <p className="text-3xl font-extrabold text-white">10+</p>
                  <p className="text-xs text-neutral-400 mt-1">Ready Presets</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-white">100%</p>
                  <p className="text-xs text-neutral-400 mt-1">Automated Flow</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-white">24h</p>
                  <p className="text-xs text-neutral-400 mt-1">Setup Time</p>
                </div>
              </div>
            </motion.div>

            {/* Right Column (Top 1% Interactive Interface Showcase) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="lg:col-span-6 hidden lg:block relative"
            >
              {/* MacBook / Browser Glass Container */}
              <div className="relative rounded-3xl border border-white/10 bg-neutral-950/60 p-6 backdrop-blur-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)]">
                {/* Browser dots */}
                <div className="flex gap-1.5 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <div className="ml-4 px-3 py-0.5 rounded-lg bg-white/5 border border-white/5 text-[9px] font-mono text-neutral-500">
                    localhost:3000/shop-demo
                  </div>
                </div>

                {/* Dashboard / UI Mockup Body */}
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Storefront live stats</p>
                      <h4 className="text-2xl font-bold text-white mt-1">৳42,950 <span className="text-xs font-medium text-neutral-400">today</span></h4>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-green-500/10 text-green-400 text-xs font-semibold">
                      99% Successful Payments
                    </span>
                  </div>

                  {/* Live order alerts mockup */}
                  <div className="space-y-3">
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400 text-xs font-bold font-mono">৳</div>
                        <div>
                          <p className="text-xs font-medium text-white">bKash Payment Received</p>
                          <p className="text-[10px] text-neutral-500">From Nusrat Jahan • 0171***9827</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-green-400">৳9,999</span>
                    </motion.div>

                    <motion.div
                      animate={{ y: [0, 4, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 text-xs font-bold">🚚</div>
                        <div>
                          <p className="text-xs font-medium text-white">SteadFast Courier Dispatched</p>
                          <p className="text-[10px] text-neutral-500">Tracking Code: ST-8729384</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-blue-400">Dhaka Sadar</span>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Decorative side cards floating behind */}
              <div className="absolute top-[-30px] right-[-20px] w-24 h-24 bg-[var(--color-accent)]/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-[-30px] left-[-20px] w-32 h-32 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================
          BENEFITS BAR
          ======================================== */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)]">
        <div className="container-wide mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--color-border)]">
            {[
              { icon: Truck, title: "Free Shipping", desc: "On orders above ৳2,000" },
              { icon: Shield, title: "Secure Payment", desc: "bKash, Nagad, Card" },
              { icon: RefreshCcw, title: "Easy Returns", desc: "7-day return policy" },
              { icon: CreditCard, title: "Cash on Delivery", desc: "Available nationwide" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3 md:gap-4 py-5 md:py-6 px-4 md:px-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[var(--color-surface)] flex items-center justify-center flex-shrink-0">
                  <Icon size={20} style={{ color: "var(--color-accent)" }} />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{title}</p>
                  <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          CATEGORIES
          ======================================== */}
      <section className="section-padding">
        <div className="container-wide mx-auto px-6">
          <SectionHeader
            label="Browse"
            title="Shop by Category"
            subtitle="Find exactly what you're looking for"
            action="View All Categories"
            actionHref="/shop"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="group relative block aspect-[4/5] rounded-2xl overflow-hidden"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="text-2xl mb-2 block">{cat.icon}</span>
                    <h3 className="text-white font-semibold text-sm md:text-base">{cat.name}</h3>
                    <p className="text-white/60 text-xs mt-1">{cat.productCount} Products</p>
                  </div>
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-[var(--color-accent)] rounded-2xl transition-colors" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          FEATURED PRODUCTS
          ======================================== */}
      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-wide mx-auto px-6">
          <SectionHeader
            label="Curated Selection"
            title="Featured Products"
            subtitle="Handpicked premium products loved by our customers"
            action="View All"
            actionHref="/shop?featured=true"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          FLASH SALE
          ======================================== */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${theme.heroContent.backgroundGradient}`}>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-[var(--color-accent)]/10 rounded-full blur-3xl" />
        </div>
        <div className="container-wide mx-auto px-6 py-16 md:py-20 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm mb-4">
                <Zap size={14} className="text-yellow-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">Limited Time</span>
              </div>
              <h2 className="heading-lg text-white">{flashSale.title}</h2>
              <p className="text-white/60 mt-2">{flashSale.description}</p>
            </div>
            <CountdownTimer endTime={flashSale.endTime} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {flashSale.products.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          TRENDING
          ======================================== */}
      <section className="section-padding">
        <div className="container-wide mx-auto px-6">
          <SectionHeader
            label="What's Hot"
            title="Trending Now"
            subtitle="The most popular products this week"
            action="See All Trending"
            actionHref="/shop?sort=trending"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {trendingProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          BRAND SHOWCASE
          ======================================== */}
      <section className="border-y border-[var(--color-border)] py-12 md:py-16">
        <div className="container-wide mx-auto px-6">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] mb-8" style={{ color: "var(--color-text-muted)" }}>
            Trusted Brands
          </p>
          <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/shop?brand=${brand.slug}`}
                className="text-lg md:text-xl font-bold tracking-tight opacity-30 hover:opacity-100 transition-opacity duration-300"
                style={{ color: "var(--color-text)" }}
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          NEW ARRIVALS
          ======================================== */}
      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-wide mx-auto px-6">
          <SectionHeader
            label="Just Dropped"
            title="New Arrivals"
            subtitle="Be the first to get our latest products"
            action="Shop New"
            actionHref="/shop?sort=newest"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          STATISTICS
          ======================================== */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${theme.heroContent.backgroundGradient} py-20 md:py-24`}>
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="container-wide mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="label !text-white/60 mb-3">By The Numbers</p>
            <h2 className="heading-lg text-white">Why Customers Love Us</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: 50000, suffix: "+", label: "Happy Customers" },
              { value: 10000, suffix: "+", label: "Products Delivered" },
              { value: 64, label: "Districts Covered" },
              { value: 99, suffix: "%", label: "Satisfaction Rate" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-5xl font-bold text-white mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          TESTIMONIALS
          ======================================== */}
      <section className="section-padding">
        <div className="container-wide mx-auto px-6">
          <SectionHeader
            label="Social Proof"
            title="What Our Customers Say"
            subtitle="Real reviews from real customers across Bangladesh"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] card-hover"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={14} fill={j < testimonial.rating ? "var(--color-accent)" : "none"} stroke={j < testimonial.rating ? "var(--color-accent)" : "var(--color-text-muted)"} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--color-text-secondary)" }}>
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{testimonial.name}</p>
                    <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          BLOG PREVIEW
          ======================================== */}
      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-wide mx-auto px-6">
          <SectionHeader
            label="From Our Blog"
            title="Latest Stories"
            subtitle="Tips, trends, and inspiration"
            action="Read All"
            actionHref="/blog"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-5">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-surface-hover)]" style={{ color: "var(--color-accent)" }}>
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs" style={{ color: "var(--color-text-muted)" }}>
                      <Clock size={12} /> {post.readTime} min read
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }}>
                    {post.title}
                  </h3>
                  <p className="text-sm line-clamp-2" style={{ color: "var(--color-text-secondary)" }}>{post.excerpt}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* ========================================
          FAQ
          ======================================== */}
      <section className="section-padding">
        <div className="container-narrow mx-auto px-6">
          <SectionHeader
            label="Help"
            title="Frequently Asked Questions"
            subtitle="Quick answers to common questions"
          />
          <FAQSection />
        </div>
      </section>
    </div>
  );
}



// ============================================================
// FAQ Section
// ============================================================
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
    {
      question: "What payment methods do you accept?",
      answer: "We accept bKash, Nagad, Rocket, Visa/Mastercard (via SSLCommerz), bank transfer, and Cash on Delivery (COD) across Bangladesh."
    },
    {
      question: "How long does delivery take?",
      answer: "Inside Dhaka: 1-2 business days. Outside Dhaka: 3-5 business days. We deliver via SteadFast, Pathao, RedX, and Sundarban Courier."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 7-day easy return policy for all products. Simply contact us within 7 days of receiving your order and we'll arrange a pickup."
    },
    {
      question: "Is Cash on Delivery available?",
      answer: "Yes! COD is available across all 64 districts of Bangladesh. A small COD charge may apply for certain locations."
    },
    {
      question: "How can I track my order?",
      answer: "Once your order is shipped, you'll receive an SMS and email with the tracking number. You can also track your order from the 'Track Order' page on our website."
    },
  ];

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="border border-[var(--color-border)] rounded-2xl overflow-hidden transition-colors hover:border-[var(--color-accent)]/30"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between p-5 md:p-6 text-left"
          >
            <span className="text-sm md:text-base font-medium pr-4" style={{ color: "var(--color-text)" }}>{faq.question}</span>
            <ChevronRight
              size={18}
              className={`flex-shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-90" : ""}`}
              style={{ color: "var(--color-text-muted)" }}
            />
          </button>
          <motion.div
            initial={false}
            animate={{ height: openIndex === i ? "auto" : 0, opacity: openIndex === i ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-5 md:px-6 pb-5 md:pb-6 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              {faq.answer}
            </p>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
