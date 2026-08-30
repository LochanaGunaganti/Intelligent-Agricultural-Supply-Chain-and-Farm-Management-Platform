import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Package, CheckCircle, DollarSign, ArrowUpRight, Star } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';

const spendingData = [
  { month: 'Mar', spend: 45000 }, { month: 'Apr', spend: 62000 }, { month: 'May', spend: 38000 },
  { month: 'Jun', spend: 71000 }, { month: 'Jul', spend: 55000 }, { month: 'Aug', spend: 84000 },
];

const recentOrders = [
  { id: 'ORD-101', crop: 'Basmati Rice', farmer: 'Ramesh Singh', qty: '500 kg', amount: 18500, status: 'DELIVERED', date: '2026-08-27' },
  { id: 'ORD-102', crop: 'Tomato', farmer: 'Suresh Kumar', qty: '200 kg', amount: 6400, status: 'SHIPPED', date: '2026-08-26' },
  { id: 'ORD-103', crop: 'Wheat', farmer: 'Anita Devi', qty: '1 ton', amount: 26200, status: 'CONFIRMED', date: '2026-08-25' },
  { id: 'ORD-104', crop: 'Onion', farmer: 'Pradeep Patil', qty: '300 kg', amount: 6600, status: 'PENDING', date: '2026-08-24' },
];

const recommended = [
  { id: 1, name: 'Organic Wheat', farmer: 'Gurpreet Farm', location: 'Ludhiana', price: 2700, unit: 'quintal', quality: 'Premium', rating: 4.8 },
  { id: 2, name: 'Cherry Tomatoes', farmer: 'GreenField Co.', location: 'Nashik', price: 45, unit: 'kg', quality: 'Grade A', rating: 4.9 },
  { id: 3, name: 'Red Onion', farmer: 'Patil Farms', location: 'Nashik', price: 22, unit: 'kg', quality: 'Grade B', rating: 4.5 },
];

const STATUS_MAP = {
  PENDING: 'badge--pending', CONFIRMED: 'badge--confirmed',
  SHIPPED: 'badge--shipped', DELIVERED: 'badge--delivered', CANCELLED: 'badge--cancelled',
};

const BuyerDashboard = () => {
  const stats = [
    { label: 'Total Orders', value: '38', icon: <ShoppingBag size={20} />, iconBg: '#dbeafe', iconColor: '#2563eb' },
    { label: 'Pending Orders', value: '4', icon: <Package size={20} />, iconBg: '#fef3c7', iconColor: '#d97706' },
    { label: 'Completed Orders', value: '32', icon: <CheckCircle size={20} />, iconBg: '#d1fae5', iconColor: '#059669' },
    { label: 'Total Spending', value: formatCurrency(355000), icon: <DollarSign size={20} />, iconBg: '#ede9fe', iconColor: '#7c3aed' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1 className="dashboard-header__title">Buyer Dashboard</h1>
            <p className="dashboard-header__sub">Track your orders and discover fresh produce.</p>
          </div>

          <div className="stats-grid">
            {stats.map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-card__icon" style={{ background: s.iconBg, color: s.iconColor }}>{s.icon}</div>
                <div className="stat-card__body">
                  <p className="stat-card__label">{s.label}</p>
                  <p className="stat-card__value">{s.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="charts-grid" style={{ marginBottom: '1.5rem' }}>
            <div className="card">
              <div className="card__header"><span className="card__title">Monthly Spending (₹)</span></div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={spendingData}>
                    <defs>
                      <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Area type="monotone" dataKey="spend" name="Spending" stroke="#2563eb" fill="url(#spendGrad)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <div className="card__header"><span className="card__title">Recommended Products</span><Link to="/buyer/products" className="btn btn--ghost btn--sm">Browse All</Link></div>
              <div className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {recommended.map((p) => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem', border: '1px solid var(--color-gray-100)', borderRadius: 8 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{p.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)' }}>{p.farmer} · {p.location}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, color: 'var(--color-primary-dark)' }}>₹{p.price}/{p.unit}</div>
                      <div style={{ fontSize: '0.7rem', color: '#f59e0b', display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'flex-end' }}><Star size={10} fill="#f59e0b" />{p.rating}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card__header"><span className="card__title">Recent Orders</span><Link to="/buyer/orders" className="btn btn--ghost btn--sm">View All</Link></div>
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th>Order ID</th><th>Crop</th><th>Farmer</th><th>Qty</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {recentOrders.map((o) => (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 600, color: 'var(--color-info)' }}>{o.id}</td>
                      <td>{o.crop}</td><td>{o.farmer}</td><td>{o.qty}</td>
                      <td style={{ fontWeight: 600 }}>{formatCurrency(o.amount)}</td>
                      <td><span className={`badge ${STATUS_MAP[o.status]}`}>{o.status}</span></td>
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

export default BuyerDashboard;
