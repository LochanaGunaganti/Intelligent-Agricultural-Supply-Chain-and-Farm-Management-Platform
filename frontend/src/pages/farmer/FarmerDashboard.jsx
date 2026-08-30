import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Wheat, ShoppingBag, TrendingUp, DollarSign, PlusCircle,
  ArrowUpRight, ArrowDownRight, Package, Clock, CheckCircle
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  CartesianGrid, BarChart, Bar, Legend
} from 'recharts';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';

// ── Sample display data (replaced by real API data after backend integration) ──
const priceChartData = [
  { month: 'Mar', wheat: 2100, rice: 3200, tomato: 1800 },
  { month: 'Apr', wheat: 2300, rice: 3100, tomato: 2200 },
  { month: 'May', wheat: 2150, rice: 3400, tomato: 1600 },
  { month: 'Jun', wheat: 2450, rice: 3600, tomato: 2400 },
  { month: 'Jul', wheat: 2380, rice: 3500, tomato: 2800 },
  { month: 'Aug', wheat: 2600, rice: 3700, tomato: 3100 },
];

const demandData = [
  { name: 'Wheat', demand: 85 },
  { name: 'Rice', demand: 70 },
  { name: 'Tomato', demand: 92 },
  { name: 'Onion', demand: 65 },
  { name: 'Cotton', demand: 55 },
];

const recentOrders = [
  { id: 'ORD-001', buyer: 'Vikram Traders', crop: 'Wheat', qty: '500 kg', amount: 12500, status: 'DELIVERED', date: '2026-08-28' },
  { id: 'ORD-002', buyer: 'FreshMart Pvt Ltd', crop: 'Tomato', qty: '200 kg', amount: 6000, status: 'SHIPPED', date: '2026-08-27' },
  { id: 'ORD-003', buyer: 'AgroMart', crop: 'Rice', qty: '1 ton', amount: 37000, status: 'CONFIRMED', date: '2026-08-26' },
  { id: 'ORD-004', buyer: 'City Bazaar', crop: 'Onion', qty: '300 kg', amount: 4500, status: 'PENDING', date: '2026-08-25' },
];

const STATUS_BADGE = {
  PENDING:   { cls: 'badge--pending',   label: 'Pending' },
  CONFIRMED: { cls: 'badge--confirmed', label: 'Confirmed' },
  SHIPPED:   { cls: 'badge--shipped',   label: 'Shipped' },
  DELIVERED: { cls: 'badge--delivered', label: 'Delivered' },
  CANCELLED: { cls: 'badge--cancelled', label: 'Cancelled' },
};

const FarmerDashboard = () => {
  const stats = [
    { label: 'Total Crops Listed', value: '8', icon: <Wheat size={22} />, iconBg: '#dcfce7', iconColor: '#16a34a', change: '+2 this month', up: true },
    { label: 'Active Listings', value: '5', icon: <Package size={22} />, iconBg: '#dbeafe', iconColor: '#2563eb', change: '5 available', up: null },
    { label: 'Pending Orders', value: '3', icon: <Clock size={22} />, iconBg: '#fef3c7', iconColor: '#d97706', change: 'Needs attention', up: null },
    { label: 'Completed Orders', value: '24', icon: <CheckCircle size={22} />, iconBg: '#d1fae5', iconColor: '#059669', change: '+6 this month', up: true },
    { label: 'Est. Revenue', value: formatCurrency(284500), icon: <DollarSign size={22} />, iconBg: '#ede9fe', iconColor: '#7c3aed', change: '+18% vs last month', up: true },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          {/* Header */}
          <div className="dashboard-header">
            <h1 className="dashboard-header__title">Farmer Dashboard</h1>
            <p className="dashboard-header__sub">Welcome back! Here's an overview of your farm operations.</p>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            {stats.map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-card__icon" style={{ background: s.iconBg, color: s.iconColor }}>{s.icon}</div>
                <div className="stat-card__body">
                  <p className="stat-card__label">{s.label}</p>
                  <p className="stat-card__value">{s.value}</p>
                  {s.change && (
                    <p className={`stat-card__change ${s.up === true ? 'stat-card__change--up' : s.up === false ? 'stat-card__change--down' : ''}`}>
                      {s.up === true && <ArrowUpRight size={12} style={{ display: 'inline' }} />}
                      {s.up === false && <ArrowDownRight size={12} style={{ display: 'inline' }} />}
                      {s.change}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="charts-grid">
            <div className="card">
              <div className="card__header">
                <span className="card__title">Market Price Trends (₹/quintal)</span>
                <Link to="/farmer/market-prices" className="btn btn--ghost btn--sm">View All</Link>
              </div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={priceChartData}>
                    <defs>
                      <linearGradient id="wheatGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#16a34a" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
                    <Tooltip formatter={(v) => `₹${v}`} />
                    <Legend />
                    <Area type="monotone" dataKey="wheat" name="Wheat" stroke="#16a34a" fill="url(#wheatGrad)" strokeWidth={2} dot={false} />
                    <Area type="monotone" dataKey="rice" name="Rice" stroke="#3b82f6" fill="none" strokeWidth={2} dot={false} />
                    <Area type="monotone" dataKey="tomato" name="Tomato" stroke="#f59e0b" fill="none" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <div className="card__header"><span className="card__title">Demand Index</span></div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={demandData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 12 }} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                    <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={55} />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Bar dataKey="demand" name="Demand" fill="#16a34a" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* AI Recommendation Card */}
          <div className="card" style={{ marginBottom: 'var(--space-4)', background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', border: '1px solid #bbf7d0' }}>
            <div className="card__body" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: 48, height: 48, background: '#16a34a', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
                <TrendingUp size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, color: '#15803d', fontSize: '0.875rem' }}>🤖 AI Recommendation</p>
                <p style={{ fontSize: '0.875rem', color: '#166534', marginTop: 2 }}>
                  Tomato prices are predicted to rise 18% over the next 2 weeks. Consider holding your stock or listing at a premium price. Demand in Hyderabad market is high.
                </p>
              </div>
              <Link to="/farmer/predictions" className="btn btn--secondary btn--sm" style={{ flexShrink: 0 }}>View Predictions</Link>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="card">
            <div className="card__header">
              <span className="card__title">Recent Orders</span>
              <Link to="/farmer/orders" className="btn btn--ghost btn--sm">View All</Link>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Order ID</th><th>Buyer</th><th>Crop</th><th>Qty</th><th>Amount</th><th>Status</th><th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((o) => (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>{o.id}</td>
                      <td>{o.buyer}</td>
                      <td>{o.crop}</td>
                      <td>{o.qty}</td>
                      <td style={{ fontWeight: 600 }}>{formatCurrency(o.amount)}</td>
                      <td><span className={`badge ${STATUS_BADGE[o.status]?.cls}`}>{STATUS_BADGE[o.status]?.label}</span></td>
                      <td>{formatDate(o.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FarmerDashboard;
