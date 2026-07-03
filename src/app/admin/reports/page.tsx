"use client";
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { dashboardStats } from "@/lib/data";
import { Download, TrendingUp } from "lucide-react";

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="heading-md" style={{ color: "var(--color-text)" }}>Reports</h1><p className="body-sm mt-1">Detailed analytics and reports</p></div>
        <button className="btn-outline !py-2.5 !px-4 flex items-center gap-2 text-sm"><Download size={16} /> Download Report</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
          <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--color-text)" }}>Revenue Trend</h3>
          <p className="text-xs mb-6" style={{ color: "var(--color-text-muted)" }}>Monthly revenue over the year</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dashboardStats.revenueByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
              <YAxis tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} tickFormatter={(v) => `৳${(v/1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{ background: "var(--color-bg)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
              <Line type="monotone" dataKey="revenue" stroke="var(--color-accent)" strokeWidth={2} dot={{ fill: "var(--color-accent)" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
          <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--color-text)" }}>Orders Trend</h3>
          <p className="text-xs mb-6" style={{ color: "var(--color-text-muted)" }}>Monthly orders over the year</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboardStats.revenueByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
              <YAxis tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
              <Tooltip contentStyle={{ background: "var(--color-bg)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="orders" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
        <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--color-text)" }}>Top Products by Revenue</h3>
        <div className="space-y-3">
          {dashboardStats.topProducts.map((p, i) => (
            <div key={p.name} className="flex items-center gap-4">
              <span className="text-sm font-bold w-6" style={{ color: "var(--color-text-muted)" }}>#{i+1}</span>
              <div className="flex-1"><div className="h-2 rounded-full bg-[var(--color-surface)] overflow-hidden"><div className="h-full rounded-full bg-[var(--color-accent)]" style={{ width: `${(p.revenue / dashboardStats.topProducts[0].revenue) * 100}%` }} /></div></div>
              <span className="text-sm font-medium min-w-[180px]" style={{ color: "var(--color-text)" }}>{p.name}</span>
              <span className="text-sm font-semibold" style={{ color: "var(--color-accent)" }}>৳{p.revenue.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
