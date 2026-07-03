"use client";

import React, { useState } from "react";
import { MapPin, Plus, Trash2, Edit2 } from "lucide-react";

export default function AccountAddressesPage() {
  const [addresses, setAddresses] = useState([
    {
      id: "1",
      name: "Home",
      phone: "+880 1711-223344",
      address: "House 42, Road 11, Banani",
      city: "Dhaka",
      district: "Dhaka",
      postalCode: "1213",
      isDefault: true,
    }
  ]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ color: "var(--color-text)" }}>Saved Addresses</h2>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Manage your billing and shipping addresses.</p>
        </div>
        <button className="btn-primary !py-2 !px-4 text-xs font-semibold flex items-center gap-1.5">
          <Plus size={14} /> Add Address
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div key={addr.id} className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] space-y-4 relative card-hover">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin size={16} style={{ color: "var(--color-accent)" }} />
                <span className="font-semibold text-sm" style={{ color: "var(--color-text)" }}>{addr.name}</span>
                {addr.isDefault && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--color-accent)]/10 text-[var(--color-accent)]">Default</span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-lg hover:bg-[var(--color-surface)] transition-colors"><Edit2 size={12} style={{ color: "var(--color-text-muted)" }} /></button>
                <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 hover:text-red-600 transition-colors"><Trash2 size={12} /></button>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              Phone: {addr.phone}<br />
              {addr.address}, {addr.city}, {addr.district} - {addr.postalCode}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
