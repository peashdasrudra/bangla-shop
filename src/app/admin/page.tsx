"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package,
  ArrowUpRight, ArrowDownRight, MoreHorizontal
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { dashboardStats, products } from "@/lib/data";
import { formatBDT, formatBDTCompact } from "@/lib/utils";

const COLORS = ["#c9a96e", "#1a1a2e", "#10b981", "#f59e0b", "#ef4444", "#6366f1"];

export default function AdminDashboard() {
  const stats = dashboardStats;

  const statCards = [
    {
      label: "Total Revenue",
      value: formatBDTCompact(stats.totalRevenue),
      change: stats.revenueGrowth,
      icon: DollarSign,
      color: "var(--color-accent)",
    },
    {
      label: "Total Orders",
      value: stats.totalOrders.toLocaleString(),
      change: stats.orderGrowth,
      icon: ShoppingCart,
      color: "var(--color-primary)",
    },
    {
      label: "Total Customers",
      value: stats.totalCustomers.toLocaleString(),
      change: stats.customerGrowth,
      icon: Users,
      color: "var(--color-success)",
    },
    {
      label: "Avg Order Value",
      value: formatBDT(stats.averageOrderValue),
      change: 8.3,
      icon: Package,
      color: "var(--color-warning)",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="heading-md" style={{ color: "var(--color-text)" }}>Dashboard</h1>
        <p className="body-sm mt-1">Welcome back! Here&apos;s what&apos;s happening with your store.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] card-hover"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `color-mix(in srgb, ${stat.color} 15%, transparent)` }}>
                <stat.icon size={20} style={{ color: stat.color }} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${stat.change >= 0 ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"}`}>
                {stat.change >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {Math.abs(stat.change)}%
              </div>
            </div>
            <p className="text-2xl font-bold mb-1" style={{ color: "var(--color-text)" }}>{stat.value}</p>
            <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>Revenue Overview</h3>
              <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>Monthly revenue for the year</p>
            </div>
            <button className="p-2 rounded-lg hover:bg-[var(--color-surface)]"><MoreHorizontal size={16} /></button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={stats.revenueByMonth}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
              <YAxis tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} tickFormatter={(v) => `৳${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: "var(--color-bg)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }}
                formatter={(value: any) => [formatBDT(Number(value || 0)), "Revenue"]}
              />
              <Area type="monotone" dataKey="revenue" stroke="var(--color-accent)" fill="url(#colorRevenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Orders by Status */}
        <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
          <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--color-text)" }}>Orders by Status</h3>
          <p className="text-xs mb-6" style={{ color: "var(--color-text-muted)" }}>Distribution of order statuses</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={stats.ordersByStatus} dataKey="count" nameKey="status" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {stats.ordersByStatus.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--color-bg)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {stats.ordersByStatus.map((item, i) => (
              <div key={item.status} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>{item.status} ({item.count})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
          <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--color-text)" }}>Top Products</h3>
          <p className="text-xs mb-6" style={{ color: "var(--color-text-muted)" }}>Best selling products this month</p>
          <div className="space-y-4">
            {stats.topProducts.map((product, i) => (
              <div key={product.name} className="flex items-center gap-4">
                <span className="w-6 h-6 rounded-full bg-[var(--color-surface)] flex items-center justify-center text-xs font-bold" style={{ color: "var(--color-text-muted)" }}>
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: "var(--color-text)" }}>{product.name}</p>
                  <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>{product.sales} sales</p>
                </div>
                <span className="text-sm font-semibold" style={{ color: "var(--color-accent)" }}>{formatBDTCompact(product.revenue)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Orders Chart */}
        <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
          <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--color-text)" }}>Orders Overview</h3>
          <p className="text-xs mb-6" style={{ color: "var(--color-text-muted)" }}>Monthly order count</p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={stats.revenueByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
              <YAxis tick={{ fontSize: 12, fill: "var(--color-text-muted)" }} />
              <Tooltip contentStyle={{ background: "var(--color-bg)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="orders" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Products */}
      <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>Recent Products</h3>
            <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>Latest added products</p>
          </div>
          <a href="/admin/products" className="text-xs font-medium hover:underline" style={{ color: "var(--color-accent)" }}>View All</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="text-left text-xs font-semibold pb-3 pr-4" style={{ color: "var(--color-text-muted)" }}>Product</th>
                <th className="text-left text-xs font-semibold pb-3 pr-4" style={{ color: "var(--color-text-muted)" }}>SKU</th>
                <th className="text-left text-xs font-semibold pb-3 pr-4" style={{ color: "var(--color-text-muted)" }}>Price</th>
                <th className="text-left text-xs font-semibold pb-3 pr-4" style={{ color: "var(--color-text-muted)" }}>Stock</th>
                <th className="text-left text-xs font-semibold pb-3" style={{ color: "var(--color-text-muted)" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 5).map((product) => (
                <tr key={product.id} className="border-b border-[var(--color-border)] last:border-0">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-[var(--color-surface)] flex-shrink-0">
                        <img src={product.images[0]?.url} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-sm font-medium truncate max-w-[200px]" style={{ color: "var(--color-text)" }}>{product.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-xs font-mono" style={{ color: "var(--color-text-muted)" }}>{product.sku}</td>
                  <td className="py-3 pr-4 text-sm font-semibold" style={{ color: "var(--color-accent)" }}>{formatBDT(product.salePrice || product.price)}</td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs font-medium ${product.stock <= product.lowStockThreshold ? "text-orange-500" : "text-green-600"}`}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${product.isPublished ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {product.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
