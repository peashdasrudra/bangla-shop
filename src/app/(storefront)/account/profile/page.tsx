"use client";

import React, { useState } from "react";
import { User, Mail, Phone, Lock } from "lucide-react";

export default function AccountProfilePage() {
  const [profile, setProfile] = useState({
    name: "Al-Amin Hossain",
    email: "customer@email.com",
    phone: "01711223344",
  });

  return (
    <div className="space-y-8 animate-fade-in max-w-lg">
      <div>
        <h2 className="text-xl font-bold" style={{ color: "var(--color-text)" }}>Profile Details</h2>
        <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Update your personal details and password.</p>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Full Name</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
            style={{ color: "var(--color-text)" }}
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Email Address</label>
          <input
            type="email"
            value={profile.email}
            disabled
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/50 text-sm focus:outline-none opacity-80 cursor-not-allowed"
            style={{ color: "var(--color-text)" }}
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Phone Number</label>
          <input
            type="tel"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
            style={{ color: "var(--color-text)" }}
          />
        </div>

        <button className="btn-primary text-sm font-semibold !py-3 !px-6">Save Changes</button>
      </form>

      <div className="pt-8 border-t border-[var(--color-border)] space-y-6">
        <div>
          <h3 className="text-base font-bold" style={{ color: "var(--color-text)" }}>Update Password</h3>
          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>We recommend choosing a strong, unique password.</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Current Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
              style={{ color: "var(--color-text)" }}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>New Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-text)" }}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: "var(--color-text)" }}>Confirm New Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                style={{ color: "var(--color-text)" }}
              />
            </div>
          </div>
          <button className="btn-outline text-sm font-semibold !py-3 !px-6">Change Password</button>
        </form>
      </div>
    </div>
  );
}
