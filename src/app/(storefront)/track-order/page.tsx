"use client";

import React, { useState } from "react";
import { Search, MapPin, Truck, CheckCircle, Package, ArrowRight, ShieldAlert } from "lucide-react";
import { formatBDT } from "@/lib/utils";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [searched, setSearched] = useState(false);
  const [foundOrder, setFoundOrder] = useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId) return;

    // Simulated lookup
    if (orderId.toUpperCase().startsWith("BS-")) {
      setFoundOrder({
        id: orderId.toUpperCase(),
        date: "July 2, 2026",
        status: "Processing",
        deliveryAddress: "House 42, Road 11, Banani, Dhaka",
        items: [
          { name: "Premium Jamdani Saree — Royal Collection", quantity: 1, price: 9999 },
          { name: "Korean Glass Skin Serum — Advanced Formula", quantity: 2, price: 1499 },
        ],
        courier: "Pathao Courier",
        trackingNumber: "PT-98274619",
        total: 12997,
      });
    } else {
      setFoundOrder(null);
    }
    setSearched(true);
  };

  return (
    <div className="section-padding !pt-8">
      <div className="container-narrow mx-auto px-6">
        {/* Header */}
        <div className="mb-10 text-center max-w-xl mx-auto">
          <p className="label mb-2">Delivery Tracking</p>
          <h1 className="heading-lg" style={{ color: "var(--color-text)" }}>Track Your Order</h1>
          <p className="body-md mt-3">Enter your Order ID (received via SMS/Email) to view real-time tracking information.</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleTrack} className="flex gap-3 max-w-md mx-auto mb-12">
          <input
            type="text"
            placeholder="Enter Order ID (e.g. BS-XXXXXXXX)"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)]"
            style={{ color: "var(--color-text)" }}
          />
          <button type="submit" className="btn-primary !py-3 !px-6 text-sm font-semibold flex items-center gap-2">
            Track <ArrowRight size={16} />
          </button>
        </form>

        {searched && (
          <div className="animate-fade-in">
            {foundOrder ? (
              <div className="space-y-8">
                {/* Status Timeline */}
                <div className="p-6 md:p-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg)]">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[var(--color-border)]">
                    <div>
                      <p className="text-xs uppercase font-semibold tracking-wider" style={{ color: "var(--color-text-muted)" }}>Order Tracking</p>
                      <h2 className="text-lg font-bold mt-1" style={{ color: "var(--color-text)" }}>{foundOrder.id}</h2>
                    </div>
                    <div className="text-right">
                      <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>Estimated Delivery</p>
                      <p className="text-sm font-semibold" style={{ color: "var(--color-accent)" }}>Within 2 business days</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                    {[
                      { icon: CheckCircle, label: "Order Placed", desc: "July 2, 6:30 PM", completed: true },
                      { icon: Package, label: "Processing", desc: "In progress", completed: true, current: true },
                      { icon: Truck, label: "Shipped", desc: "Pending", completed: false },
                      { icon: CheckCircle, label: "Delivered", desc: "Pending", completed: false },
                    ].map((step, i) => (
                      <div key={step.label} className="flex gap-4 md:flex-col md:items-center md:text-center relative">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 ${
                          step.current ? "bg-[var(--color-accent)] text-white ring-4 ring-[var(--color-accent)]/20 animate-pulse" :
                          step.completed ? "bg-[var(--color-success)] text-white" :
                          "bg-[var(--color-surface)] border-2 border-[var(--color-border)]"
                        }`}>
                          <step.icon size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold" style={{ color: step.completed ? "var(--color-text)" : "var(--color-text-muted)" }}>{step.label}</p>
                          <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Shipping Address */}
                  <div className="p-6 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg)] space-y-4">
                    <h3 className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>Shipping Details</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex gap-3">
                        <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: "var(--color-accent)" }} />
                        <span style={{ color: "var(--color-text-secondary)" }}>{foundOrder.deliveryAddress}</span>
                      </div>
                      <div className="flex gap-3">
                        <Truck size={16} className="mt-0.5 shrink-0" style={{ color: "var(--color-accent)" }} />
                        <span style={{ color: "var(--color-text-secondary)" }}>
                          Carrier: <strong style={{ color: "var(--color-text)" }}>{foundOrder.courier}</strong><br />
                          Tracking ID: <strong style={{ color: "var(--color-text)" }}>{foundOrder.trackingNumber}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Items Summary */}
                  <div className="p-6 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg)] space-y-4">
                    <h3 className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>Items Summary</h3>
                    <div className="space-y-3">
                      {foundOrder.items.map((item: any, i: number) => (
                        <div key={i} className="flex justify-between items-center text-sm">
                          <span className="truncate max-w-[200px]" style={{ color: "var(--color-text-secondary)" }}>
                            {item.name} <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>x{item.quantity}</span>
                          </span>
                          <span className="font-medium" style={{ color: "var(--color-text)" }}>{formatBDT(item.price * item.quantity)}</span>
                        </div>
                      ))}
                      <div className="flex justify-between items-center pt-3 border-t border-[var(--color-border)] text-sm font-bold">
                        <span style={{ color: "var(--color-text)" }}>Total Paid</span>
                        <span style={{ color: "var(--color-accent)" }}>{formatBDT(foundOrder.total)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 p-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] max-w-md mx-auto">
                <ShieldAlert size={40} className="mx-auto mb-3" style={{ color: "var(--color-error)" }} />
                <h3 className="text-base font-semibold mb-1" style={{ color: "var(--color-text)" }}>Order Not Found</h3>
                <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>We couldn&apos;t find an order matching that ID. Please check the spelling and try again.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
