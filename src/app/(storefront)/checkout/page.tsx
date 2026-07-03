"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  MapPin, Truck, CreditCard, CheckCircle, ChevronRight, ArrowLeft, ShieldCheck
} from "lucide-react";
import { useCart } from "@/lib/store/cart";
import { formatBDT, cn } from "@/lib/utils";
import { districts, dhakaCities, paymentGateways, deliveryOptions } from "@/lib/data";
import { PaymentMethod } from "@/lib/types";

type Step = "address" | "delivery" | "payment" | "review";

const steps: { id: Step; label: string; icon: React.ElementType }[] = [
  { id: "address", label: "Address", icon: MapPin },
  { id: "delivery", label: "Delivery", icon: Truck },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "review", label: "Review", icon: CheckCircle },
];

export default function CheckoutPage() {
  const { items, subtotal, discount, shippingCost, total, coupon, applyCoupon, removeCoupon } = useCart();
  const [currentStep, setCurrentStep] = useState<Step>("address");
  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  // Form state
  const [address, setAddress] = useState({
    name: "", phone: "", email: "", address: "", district: "", city: "", postalCode: ""
  });
  const [selectedDelivery, setSelectedDelivery] = useState(deliveryOptions[0].id);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>("cod");

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);

  const handleApplyCoupon = () => {
    const result = applyCoupon(couponCode);
    setCouponMessage(result.message);
    if (result.success) setCouponCode("");
  };

  if (items.length === 0) {
    return (
      <div className="section-padding text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 rounded-full bg-[var(--color-surface)] flex items-center justify-center mx-auto mb-4">
            <CreditCard size={32} style={{ color: "var(--color-text-muted)" }} />
          </div>
          <h1 className="heading-md mb-3" style={{ color: "var(--color-text)" }}>Your cart is empty</h1>
          <p className="body-md mb-6">Add some products before checking out</p>
          <Link href="/shop" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding !pt-8">
      <div className="container-narrow mx-auto px-6">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 md:gap-8 mb-12">
          {steps.map((step, i) => (
            <React.Fragment key={step.id}>
              <button
                onClick={() => i <= currentStepIndex && setCurrentStep(step.id)}
                className={cn(
                  "flex items-center gap-2 transition-all",
                  i <= currentStepIndex ? "opacity-100" : "opacity-40"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                  i < currentStepIndex ? "bg-[var(--color-success)] text-white" :
                  i === currentStepIndex ? "bg-[var(--color-accent)] text-white" :
                  "bg-[var(--color-surface)] border border-[var(--color-border)]"
                )}>
                  {i < currentStepIndex ? <CheckCircle size={18} /> : <step.icon size={18} />}
                </div>
                <span className="text-sm font-medium hidden md:block" style={{ color: i <= currentStepIndex ? "var(--color-text)" : "var(--color-text-muted)" }}>
                  {step.label}
                </span>
              </button>
              {i < steps.length - 1 && (
                <div className={cn("w-12 md:w-20 h-0.5 rounded-full", i < currentStepIndex ? "bg-[var(--color-success)]" : "bg-[var(--color-border)]")} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {currentStep === "address" && (
                <motion.div key="address" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="heading-sm mb-6" style={{ color: "var(--color-text)" }}>Shipping Address</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Full Name *</label>
                        <input type="text" value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} placeholder="আপনার নাম" className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }} />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Phone *</label>
                        <input type="tel" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} placeholder="01XXX-XXXXXX" className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }} />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Email</label>
                      <input type="email" value={address.email} onChange={(e) => setAddress({ ...address, email: e.target.value })} placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }} />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Street Address *</label>
                      <textarea value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} placeholder="House, Road, Area" rows={2} className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-none" style={{ color: "var(--color-text)" }} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>District *</label>
                        <select value={address.district} onChange={(e) => setAddress({ ...address, district: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }}>
                          <option value="">Select District</option>
                          {districts.map((d) => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>City/Area</label>
                        <select value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors" style={{ color: "var(--color-text)" }}>
                          <option value="">Select Area</option>
                          {(address.district === "Dhaka" ? dhakaCities : ["City Center", "Sadar", "Other"]).map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setCurrentStep("delivery")} className="btn-primary mt-8 w-full flex items-center justify-center gap-2">
                    Continue to Delivery <ChevronRight size={16} />
                  </button>
                </motion.div>
              )}

              {currentStep === "delivery" && (
                <motion.div key="delivery" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="heading-sm mb-6" style={{ color: "var(--color-text)" }}>Delivery Method</h2>
                  <div className="space-y-3">
                    {deliveryOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setSelectedDelivery(option.id)}
                        className={cn(
                          "w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left",
                          selectedDelivery === option.id
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5"
                            : "border-[var(--color-border)] hover:border-[var(--color-accent)]/30"
                        )}
                      >
                        <span className="text-2xl">{option.icon}</span>
                        <div className="flex-1">
                          <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{option.name}</p>
                          <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>{option.description} • {option.estimatedDays.min}-{option.estimatedDays.max} days</p>
                        </div>
                        <span className="text-sm font-bold" style={{ color: "var(--color-accent)" }}>
                          {option.cost === 0 ? "Free" : formatBDT(option.cost)}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3 mt-8">
                    <button onClick={() => setCurrentStep("address")} className="btn-outline flex-1">Back</button>
                    <button onClick={() => setCurrentStep("payment")} className="btn-primary flex-1 flex items-center justify-center gap-2">
                      Continue to Payment <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {currentStep === "payment" && (
                <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="heading-sm mb-6" style={{ color: "var(--color-text)" }}>Payment Method</h2>
                  <div className="space-y-3">
                    {paymentGateways.filter((g) => g.isActive).map((gateway) => (
                      <button
                        key={gateway.id}
                        onClick={() => setSelectedPayment(gateway.id)}
                        className={cn(
                          "w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left",
                          selectedPayment === gateway.id
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5"
                            : "border-[var(--color-border)] hover:border-[var(--color-accent)]/30"
                        )}
                      >
                        <span className="text-2xl">{gateway.icon}</span>
                        <div className="flex-1">
                          <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{gateway.name}</p>
                          <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>{gateway.description}</p>
                        </div>
                        {gateway.charges && (
                          <span className="text-xs px-2 py-1 rounded-lg bg-[var(--color-surface)]" style={{ color: "var(--color-text-muted)" }}>
                            +{gateway.charges}%
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3 mt-8">
                    <button onClick={() => setCurrentStep("delivery")} className="btn-outline flex-1">Back</button>
                    <button onClick={() => setCurrentStep("review")} className="btn-primary flex-1 flex items-center justify-center gap-2">
                      Review Order <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {currentStep === "review" && (
                <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="heading-sm mb-6" style={{ color: "var(--color-text)" }}>Order Review</h2>
                  <div className="space-y-6">
                    {/* Address Summary */}
                    <div className="p-5 rounded-2xl border border-[var(--color-border)]">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>Shipping Address</p>
                        <button onClick={() => setCurrentStep("address")} className="text-xs font-medium" style={{ color: "var(--color-accent)" }}>Edit</button>
                      </div>
                      <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                        {address.name || "Name"} • {address.phone || "Phone"}<br />
                        {address.address || "Address"}, {address.city || "City"}, {address.district || "District"}
                      </p>
                    </div>

                    {/* Items */}
                    <div className="p-5 rounded-2xl border border-[var(--color-border)]">
                      <p className="text-sm font-semibold mb-4" style={{ color: "var(--color-text)" }}>Items ({items.length})</p>
                      <div className="space-y-3">
                        {items.map((item) => (
                          <div key={`${item.product.id}-${item.variant?.id}`} className="flex items-center gap-3">
                            <div className="w-14 h-14 rounded-lg overflow-hidden bg-[var(--color-surface)] flex-shrink-0">
                              <img src={item.product.images[0]?.url} alt={item.product.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate" style={{ color: "var(--color-text)" }}>{item.product.name}</p>
                              <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>Qty: {item.quantity}</p>
                            </div>
                            <span className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>
                              {formatBDT((item.variant?.salePrice || item.variant?.price || item.product.salePrice || item.product.price) * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-8">
                    <button onClick={() => setCurrentStep("payment")} className="btn-outline flex-1">Back</button>
                    <Link href="/checkout/success" className="btn-accent flex-1 flex items-center justify-center gap-2 text-sm font-semibold">
                      <ShieldCheck size={18} /> Place Order — {formatBDT(total)}
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <div className="sticky top-24 p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              <h3 className="text-base font-semibold mb-4" style={{ color: "var(--color-text)" }}>Order Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between" style={{ color: "var(--color-text-secondary)" }}>
                  <span>Subtotal ({items.length} items)</span>
                  <span className="font-medium" style={{ color: "var(--color-text)" }}>{formatBDT(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({coupon?.code})</span>
                    <span>-{formatBDT(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between" style={{ color: "var(--color-text-secondary)" }}>
                  <span>Shipping</span>
                  <span className="font-medium" style={{ color: shippingCost === 0 ? "var(--color-success)" : "var(--color-text)" }}>
                    {shippingCost === 0 ? "Free" : formatBDT(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[var(--color-border)] text-base font-bold" style={{ color: "var(--color-text)" }}>
                  <span>Total</span>
                  <span style={{ color: "var(--color-accent)" }}>{formatBDT(total)}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mt-5 pt-5 border-t border-[var(--color-border)]">
                {coupon ? (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-green-50 dark:bg-green-900/20">
                    <div>
                      <p className="text-xs font-bold text-green-700">🎉 {coupon.code}</p>
                      <p className="text-[10px] text-green-600">{coupon.type === "percentage" ? `${coupon.value}% off` : `৳${coupon.value} off`}</p>
                    </div>
                    <button onClick={removeCoupon} className="text-xs text-red-500 font-medium">Remove</button>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm focus:outline-none focus:border-[var(--color-accent)]"
                        style={{ color: "var(--color-text)" }}
                      />
                      <button onClick={handleApplyCoupon} className="px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium">
                        Apply
                      </button>
                    </div>
                    {couponMessage && (
                      <p className="text-xs mt-2" style={{ color: couponMessage.includes("Invalid") || couponMessage.includes("expired") ? "var(--color-error)" : "var(--color-success)" }}>
                        {couponMessage}
                      </p>
                    )}
                    <p className="text-[10px] mt-2" style={{ color: "var(--color-text-muted)" }}>Try: WELCOME10, EID25, FLAT500</p>
                  </div>
                )}
              </div>

              {/* Security */}
              <div className="mt-5 pt-5 border-t border-[var(--color-border)] flex items-center gap-2">
                <ShieldCheck size={16} style={{ color: "var(--color-success)" }} />
                <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>Secure checkout — Your data is protected</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
