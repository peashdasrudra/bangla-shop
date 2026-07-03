"use client";
import React from "react";
import { Plus, FileText, Edit2, Eye, Trash2 } from "lucide-react";
const pages = [
  { title: "About Us", slug: "/about", status: "Published", updated: "2025-12-10" },
  { title: "Shipping Policy", slug: "/shipping-policy", status: "Published", updated: "2025-11-20" },
  { title: "Return Policy", slug: "/returns", status: "Published", updated: "2025-11-15" },
  { title: "Privacy Policy", slug: "/privacy-policy", status: "Published", updated: "2025-10-01" },
  { title: "Terms & Conditions", slug: "/terms", status: "Published", updated: "2025-10-01" },
  { title: "Contact Us", slug: "/contact", status: "Draft", updated: "2025-12-01" },
];
export default function AdminPagesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="heading-md" style={{ color: "var(--color-text)" }}>Pages</h1><p className="body-sm mt-1">Manage static pages</p></div>
        <button className="btn-primary !py-2.5 !px-4 flex items-center gap-2 text-sm"><Plus size={16} /> Create Page</button>
      </div>
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden">
        <table className="w-full">
          <thead><tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
            <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Page</th>
            <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>URL</th>
            <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Status</th>
            <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Updated</th>
            <th className="text-left text-xs font-semibold p-4" style={{ color: "var(--color-text-muted)" }}>Actions</th>
          </tr></thead>
          <tbody>
            {pages.map((page) => (
              <tr key={page.slug} className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface)] transition-colors">
                <td className="p-4 flex items-center gap-2"><FileText size={16} style={{ color: "var(--color-accent)" }} /><span className="text-sm font-medium" style={{ color: "var(--color-text)" }}>{page.title}</span></td>
                <td className="p-4 text-xs font-mono" style={{ color: "var(--color-text-muted)" }}>{page.slug}</td>
                <td className="p-4"><span className={`px-2.5 py-1 rounded-full text-xs font-medium ${page.status === "Published" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>{page.status}</span></td>
                <td className="p-4 text-xs" style={{ color: "var(--color-text-muted)" }}>{page.updated}</td>
                <td className="p-4"><div className="flex gap-1"><button className="p-1.5 rounded-lg hover:bg-[var(--color-surface-hover)]"><Edit2 size={14} style={{ color: "var(--color-text-muted)" }} /></button><button className="p-1.5 rounded-lg hover:bg-red-50"><Trash2 size={14} className="text-red-400" /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
