import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Wheat, ShoppingBag, DollarSign, Truck, TrendingUp, ArrowUpRight } from 'lucide-react';
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency } from '../../utils/helpers';

const userGrowth = [
  { month: 'Mar', farmers: 120, buyers: 80, transporters: 30 },
  { month: 'Apr', farmers: 180, buyers: 130, transporters: 45 },
  { month: 'May', farmers: 240, buyers: 170, transporters: 60 },
  { month: 'Jun', farmers: 310, buyers: 220, transporters: 80 },
  { month: 'Jul', farmers: 400, buyers: 280, transporters: 100 },
  { month: 'Aug', farmers: 520, buyers: 360, transporters: 130 },
];

const revenueData = [
  { month: 'Mar', revenue: 450000 }, { month: 'Apr', revenue: 620000 },
  { month: 'May', revenue: 580000 }, { month: 'Jun', revenue: 810000 },
  { month: 'Jul', revenue: 750000 }, { month: 'Aug', revenue: 980000 },
];

const categoryData = [
  { name: 'Grains', value: 35 }, { name: 'Vegetables', value: 28 },
  { name: 'Fruits', value: 15 }, { name: 'Pulses', value: 12 }, { name: 'Other', value: 10 },
];
const PIE_COLORS = ['#16a34a', '#3b82f6', '#f59e0b', '#8b5cf6', '#6b7280'];

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Users', value: '12,458', icon: <Users size={20} />, iconBg: '#dbeafe', iconColor: '#2563eb', change: '+340 this month', up: true },
    { label: 'Active Farmers', value: '8,240', icon: <Wheat size={20} />, iconBg: '#dcfce7', iconColor: '#16a34a', change: '+180 this month', up: true },
    { label: 'Total Orders', value: '28,760', icon: <ShoppingBag size={20} />, iconBg: '#fef3c7', iconColor: '#d97706', change: '+1,200 this month', up: true },
    { label: 'Platform Revenue', value: formatCurrency(4192000), icon: <DollarSign size={20} />, iconBg: '#ede9fe', iconColor: '#7c3aed', change: '+23% vs last month', up: true },
    { label: 'Active Deliveries', value: '142', icon: <Truck size={20} />, iconBg: '#cffafe', iconColor: '#0891b2', change: 'Live now', up: null },
    { label: 'Listed Products', value: '3,814', icon: <TrendingUp size={20} />, iconBg: '#fce7f3', iconColor: '#db2777', change: '+62 today', up: true },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1 className="dashboard-header__title">Admin Dashboard</h1>
            <p className="dashboard-header__sub">Platform-wide overview and analytics.</p>
          </div>

          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
            {stats.map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-card__icon" style={{ background: s.iconBg, color: s.iconColor }}>{s.icon}</div>
                <div className="stat-card__body">
                  <p className="stat-card__label">{s.label}</p>
                  <p className="stat-card__value" style={{ fontSize: '1.4rem' }}>{s.value}</p>
                  {s.change && <p className={`stat-card__change ${s.up === true ? 'stat-card__change--up' : ''}`}>{s.up === true && <ArrowUpRight size={11} style={{ display: 'inline' }} />}{s.change}</p>}
                </div>
              </div>
            ))}
          </div>

          {/* User Growth + Revenue */}
          <div className="charts-grid">
            <div className="card">
              <div className="card__header"><span className="card__title">User Growth by Role</span></div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={userGrowth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="farmers" name="Farmers" stroke="#16a34a" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="buyers" name="Buyers" stroke="#2563eb" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="transporters" name="Transporters" stroke="#d97706" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <div className="card__header"><span className="card__title">Product Categories</span></div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                      {categoryData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Revenue chart */}
          <div className="card">
            <div className="card__header"><span className="card__title">Platform Revenue (₹)</span></div>
            <div className="card__body">
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                  <Tooltip formatter={(v) => formatCurrency(v)} />
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#7c3aed" fill="url(#revGrad)" strokeWidth={2.5} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick links */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
            {[
              { to: '/admin/users', label: 'Manage Users', color: '#dbeafe', tc: '#1d4ed8' },
              { to: '/admin/products', label: 'Manage Products', color: '#dcfce7', tc: '#15803d' },
              { to: '/admin/orders', label: 'Manage Orders', color: '#fef3c7', tc: '#92400e' },
              { to: '/admin/reports', label: 'View Reports', color: '#ede9fe', tc: '#5b21b6' },
            ].map((l) => (
              <Link key={l.to} to={l.to} style={{ background: l.color, color: l.tc, padding: '1rem', borderRadius: 12, fontWeight: 600, fontSize: '0.875rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'transform 0.15s', textDecoration: 'none' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
