"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Zap, CheckCircle, Package, Truck, ShieldCheck, X } from "lucide-react";
import { formatBDT } from "@/lib/utils";

export default function LaunchStorePage() {
  const [merchantData, setMerchantData] = useState({
    businessName: "",
    phone: "",
    preset: "fashion",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!merchantData.businessName || !merchantData.phone) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setMerchantData({ businessName: "", phone: "", preset: "fashion" });
    }, 3000);
  };

  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden select-none">
      {/* Decorative Glow elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[var(--color-accent)]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />

      <div className="container-wide mx-auto px-6 py-20 relative z-10">
        {/* Header Pitch */}
        <div className="max-w-3xl mx-auto text-center mb-20 animate-fade-in">
          <span className="px-4 py-2 rounded-full bg-white/10 text-white/80 border border-white/20 text-xs font-semibold tracking-wider uppercase inline-block mb-4">
            For Online Business Owners in Bangladesh
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight text-white">
            Get This Premium Storefront Built for Your Brand
          </h1>
          <p className="text-neutral-400 text-lg leading-relaxed max-w-xl mx-auto">
            Stop losing customers to slow Facebook replies or outdated templates. Level up to a world-class shop with bKash, Nagad, Cards & shipping fully automated.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              title: "🚀 Lightning Fast Loading",
              desc: "Under 1.2s page load speed. 99+ Lighthouse performance score. Faster speed = more sales.",
              stat: "99+ Score"
            },
            {
              title: "💳 Local Gateway Setup",
              desc: "Direct payment integration for bKash, Nagad, Rocket, and credit cards with instant settlement notifications.",
              stat: "bKash & Nagad"
            },
            {
              title: "🚚 1-Click Courier Push",
              desc: "Automated courier booking with SteadFast, Pathao, RedX. No manual copy-pasting customer addresses.",
              stat: "SteadFast/Pathao"
            }
          ].map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-neutral-900 border border-neutral-800 flex flex-col justify-between hover:border-neutral-700 transition-all group"
            >
              <div>
                <span className="text-xs font-bold text-[var(--color-accent)] uppercase tracking-wider">{card.stat}</span>
                <h3 className="text-xl font-bold mt-2 mb-3 text-white">{card.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{card.desc}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mt-6 group-hover:bg-[var(--color-accent)] group-hover:text-black transition-all">
                <ArrowRight size={18} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Comparison Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Compare & Choose What Wins</h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Most websites look cheap, load slowly, and confuse buyers. BanglaShop provides Stripe-level aesthetics, clear trust signals, and a 1-page checkout drawer that hooks the user immediately.
            </p>
            <div className="space-y-4">
              {[
                "Complete dynamic Admin Dashboard included",
                "10 Beautiful industry presets (Fashion, Beauty, etc.)",
                "Automated BDT invoices & PDF generation",
                "Abandoned cart recovery & SMS notifications"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-neutral-200">
                  <CheckCircle size={16} className="text-green-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Live Dashboard Demo */}
          <div className="p-6 md:p-8 rounded-3xl bg-neutral-900 border border-neutral-800 relative">
            <p className="text-xs font-semibold text-neutral-400 mb-4 uppercase tracking-wider">Simulated Admin Dashboard</p>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-black/40 p-4 rounded-2xl">
                <div>
                  <p className="text-xs text-neutral-500">Today&apos;s Revenue</p>
                  <p className="text-xl font-extrabold text-[var(--color-accent)]">৳74,850 BDT</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-green-500/10 text-green-400 text-[10px] font-bold">+18.5%</span>
              </div>
              <div className="flex justify-between items-center bg-black/40 p-4 rounded-2xl">
                <div>
                  <p className="text-xs text-neutral-500">New Orders</p>
                  <p className="text-xl font-extrabold text-white">42 Orders</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-[10px] font-bold">SteadFast API connected</span>
              </div>
            </div>
          </div>
        </div>

        {/* Request Setup Configurator Form */}
        <div className="max-w-xl mx-auto rounded-3xl border border-neutral-800 bg-neutral-950/60 p-6 md:p-8 backdrop-blur-2xl shadow-2xl">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white">Configure Your Shop Setup</h3>
            <p className="text-xs text-neutral-400 mt-1">Submit your details to request a custom brand build.</p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-10 space-y-3"
            >
              <span className="text-4xl">🎉</span>
              <h4 className="text-lg font-bold text-white">Request Received Successfully!</h4>
              <p className="text-sm text-neutral-400">Our senior technical architect will call you on your phone within 2 hours.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-1.5">Business Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Zara Boutique Bangladesh"
                  value={merchantData.businessName}
                  onChange={(e) => setMerchantData({ ...merchantData, businessName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-[var(--color-accent)] text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-1.5">WhatsApp / Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 017XXXXXXXX"
                  value={merchantData.phone}
                  onChange={(e) => setMerchantData({ ...merchantData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-[var(--color-accent)] text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-1.5">Choose Industry Theme Preset</label>
                <select
                  value={merchantData.preset}
                  onChange={(e) => setMerchantData({ ...merchantData, preset: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-sm focus:outline-none focus:border-[var(--color-accent)] text-white"
                >
                  <option value="fashion">Fashion & Boutique</option>
                  <option value="cosmetics">Cosmetics & Skincare</option>
                  <option value="electronics">Electronics & Tech</option>
                  <option value="grocery">Grocery & Super Shop</option>
                  <option value="restaurant">Restaurant & Food</option>
                  <option value="furniture">Furniture</option>
                  <option value="jewelry">Jewelry & Luxury</option>
                  <option value="pharmacy">Pharmacy</option>
                  <option value="books">Books & Stationery</option>
                  <option value="pets">Pet Store</option>
                </select>
              </div>

              <div className="pt-6 border-t border-neutral-800 flex items-center justify-between">
                <div>
                  <p className="text-xs text-neutral-400">Total Setup Cost</p>
                  <p className="text-xl font-extrabold text-[var(--color-accent)]">৳9,999 BDT</p>
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-xl bg-[var(--color-accent)] text-black text-xs font-bold hover:scale-105 transition-all"
                >
                  Request Website Build
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
