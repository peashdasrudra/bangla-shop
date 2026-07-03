"use client";
import React from "react";
import { Store, Globe, CreditCard, Truck, Palette, Bell, Shield, Database } from "lucide-react";
import { cn } from "@/lib/utils";

const settingsGroups = [
  { icon: Store, label: "General", desc: "Store name, logo, contact info", active: true },
  { icon: Globe, label: "SEO", desc: "Meta tags, sitemap, social cards" },
  { icon: CreditCard, label: "Payments", desc: "bKash, Nagad, SSLCommerz, COD" },
  { icon: Truck, label: "Shipping", desc: "Couriers, zones, rates" },
  { icon: Palette, label: "Appearance", desc: "Theme, colors, typography" },
  { icon: Bell, label: "Notifications", desc: "Email, SMS, push alerts" },
  { icon: Shield, label: "Security", desc: "Authentication, rate limiting" },
  { icon: Database, label: "Backup", desc: "Database, media backups" },
];

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading-md" style={{ color: "var(--color-text)" }}>Settings</h1>
        <p className="body-sm mt-1">Manage your store configuration</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          {settingsGroups.map((group) => (
            <button key={group.label} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left", group.active ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]" : "hover:bg-[var(--color-surface)]")} style={{ color: group.active ? undefined : "var(--color-text-secondary)" }}>
              <group.icon size={18} />
              <div><p>{group.label}</p><p className="text-[10px] font-normal" style={{ color: "var(--color-text-muted)" }}>{group.desc}</p></div>
            </button>
          ))}
        </div>
        <div className="lg:col-span-3 p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
          <h2 className="heading-sm mb-6" style={{ color: "var(--color-text)" }}>General Settings</h2>
          <div className="space-y-5 max-w-lg">
            {[
              { label: "Store Name", value: "BanglaShop", type: "text" },
              { label: "Tagline", value: "Premium Online Shopping in Bangladesh", type: "text" },
              { label: "Phone", value: "+880 1700-000000", type: "tel" },
              { label: "Email", value: "support@banglashop.com", type: "email" },
              { label: "Currency", value: "BDT (৳)", type: "text" },
            ].map((field) => (
              <div key={field.label}>
                <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>{field.label}</label>
                <input type={field.type} defaultValue={field.value} className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)]" style={{ color: "var(--color-text)" }} />
              </div>
            ))}
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Store Address</label>
              <textarea defaultValue="House 42, Road 11, Banani, Dhaka 1213" rows={3} className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] resize-none" style={{ color: "var(--color-text)" }} />
            </div>
            <button className="btn-primary text-sm">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
