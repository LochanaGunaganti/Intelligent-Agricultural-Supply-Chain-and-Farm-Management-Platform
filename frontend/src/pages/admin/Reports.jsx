import React from 'react';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency } from '../../utils/helpers';

const monthlyRevenue = [
  { month: 'Jan', revenue: 320000, orders: 180 }, { month: 'Feb', revenue: 415000, orders: 240 },
  { month: 'Mar', revenue: 450000, orders: 280 }, { month: 'Apr', revenue: 620000, orders: 360 },
  { month: 'May', revenue: 580000, orders: 320 }, { month: 'Jun', revenue: 810000, orders: 470 },
  { month: 'Jul', revenue: 750000, orders: 430 }, { month: 'Aug', revenue: 980000, orders: 560 },
];

const userDistribution = [
  { name: 'Farmers', value: 8240 }, { name: 'Buyers', value: 2860 },
  { name: 'Transporters', value: 920 }, { name: 'Warehouses', value: 438 },
];
const COLORS = ['#16a34a', '#2563eb', '#d97706', '#7c3aed'];

const supplyDemand = [
  { crop: 'Wheat', supply: 85, demand: 72 }, { crop: 'Rice', supply: 68, demand: 80 },
  { crop: 'Tomato', supply: 55, demand: 90 }, { crop: 'Onion', supply: 75, demand: 65 },
  { crop: 'Cotton', supply: 60, demand: 55 },
];

const Reports = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Platform Reports</h1>
              <p>Comprehensive analytics across all platform activities</p>
            </div>
            <div className="page-header__right">
              <button className="btn btn--ghost" onClick={() => alert('Export feature will be available after backend integration.')}>
                Export Report
              </button>
            </div>
          </div>

          {/* Summary stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
            {[
              { label: 'Total Revenue (YTD)', value: formatCurrency(4925000), color: '#7c3aed' },
              { label: 'Total Orders (YTD)', value: '2,840', color: '#2563eb' },
              { label: 'Avg Order Value', value: formatCurrency(17340), color: '#059669' },
              { label: 'Delivery Success Rate', value: '96.4%', color: '#d97706' },
            ].map((s) => (
              <div key={s.label} className="card">
                <div className="card__body" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, color: s.color, fontFamily: 'var(--font-display)' }}>{s.value}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', marginTop: 4 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Revenue + Orders chart */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="card__header"><span className="card__title">Monthly Revenue & Orders Trend</span></div>
            <div className="card__body">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v, name) => name === 'Revenue' ? formatCurrency(v) : v} />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="revenue" name="Revenue" stroke="#7c3aed" strokeWidth={2.5} dot={false} />
                  <Line yAxisId="right" type="monotone" dataKey="orders" name="Orders" stroke="#2563eb" strokeWidth={2} dot={false} strokeDasharray="4 2" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            {/* User distribution */}
            <div className="card">
              <div className="card__header"><span className="card__title">User Distribution</span></div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={userDistribution} cx="50%" cy="50%" outerRadius={90} paddingAngle={4} dataKey="value">
                      {userDistribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => v.toLocaleString()} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Supply vs Demand */}
            <div className="card">
              <div className="card__header"><span className="card__title">Supply vs Demand Index</span></div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={supplyDemand}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="crop" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}%`} domain={[0, 100]} />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Legend />
                    <Bar dataKey="supply" name="Supply %" fill="#16a34a" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="demand" name="Demand %" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reports;
