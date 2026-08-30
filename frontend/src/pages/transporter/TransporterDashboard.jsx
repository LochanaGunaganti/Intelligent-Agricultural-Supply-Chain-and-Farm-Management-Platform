import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Package, CheckCircle, DollarSign, ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency } from '../../utils/helpers';

const earningsData = [
  { month: 'Mar', earnings: 18000 }, { month: 'Apr', earnings: 22000 }, { month: 'May', earnings: 17500 },
  { month: 'Jun', earnings: 25000 }, { month: 'Jul', earnings: 21000 }, { month: 'Aug', earnings: 28500 },
];

const activeDeliveries = [
  { id: 'DEL-001', from: 'Ludhiana', to: 'Delhi', crop: 'Wheat 500kg', status: 'IN_TRANSIT', amount: 18000 },
  { id: 'DEL-002', from: 'Nashik', to: 'Mumbai', crop: 'Tomato 200kg', status: 'ACCEPTED', amount: 8500 },
];

const TransporterDashboard = () => {
  const stats = [
    { label: 'Active Deliveries', value: '2', icon: <Truck size={20} />, iconBg: '#dbeafe', iconColor: '#2563eb' },
    { label: 'Pending Requests', value: '5', icon: <Package size={20} />, iconBg: '#fef3c7', iconColor: '#d97706' },
    { label: 'Completed', value: '47', icon: <CheckCircle size={20} />, iconBg: '#d1fae5', iconColor: '#059669' },
    { label: 'Total Earnings', value: formatCurrency(132000), icon: <DollarSign size={20} />, iconBg: '#ede9fe', iconColor: '#7c3aed' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1 className="dashboard-header__title">Transporter Dashboard</h1>
            <p className="dashboard-header__sub">Manage your deliveries and earnings.</p>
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

          <div className="charts-grid">
            <div className="card">
              <div className="card__header"><span className="card__title">Monthly Earnings (₹)</span></div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={earningsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Bar dataKey="earnings" name="Earnings" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <div className="card__header"><span className="card__title">Active Deliveries</span><Link to="/transporter/deliveries" className="btn btn--ghost btn--sm">View All</Link></div>
              <div className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {activeDeliveries.map((d) => (
                  <div key={d.id} className="delivery-card">
                    <div className="delivery-card__header">
                      <span style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--color-primary-dark)' }}>{d.id}</span>
                      <span className={`badge ${d.status === 'IN_TRANSIT' ? 'badge--info' : 'badge--confirmed'}`}>{d.status.replace('_', ' ')}</span>
                    </div>
                    <div className="delivery-route">
                      <span className="delivery-route__location">{d.from}</span>
                      <span className="delivery-route__arrow">→</span>
                      <span className="delivery-route__location">{d.to}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                      <span style={{ color: 'var(--color-gray-500)' }}>{d.crop}</span>
                      <span style={{ fontWeight: 700, color: 'var(--color-primary-dark)' }}>{formatCurrency(d.amount)}</span>
                    </div>
                  </div>
                ))}
                {activeDeliveries.length === 0 && <p style={{ textAlign: 'center', color: 'var(--color-gray-400)', fontSize: '0.875rem' }}>No active deliveries</p>}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TransporterDashboard;
