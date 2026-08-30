import React from 'react';
import { Link } from 'react-router-dom';
import { Warehouse, Package, CheckCircle, DollarSign } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency } from '../../utils/helpers';

const monthlyData = [
  { month: 'Mar', bookings: 8 }, { month: 'Apr', bookings: 12 }, { month: 'May', bookings: 10 },
  { month: 'Jun', bookings: 15 }, { month: 'Jul', bookings: 13 }, { month: 'Aug', bookings: 18 },
];

const CAPACITY_TOTAL = 10000;
const CAPACITY_USED = 6800;
const CAPACITY_AVAIL = CAPACITY_TOTAL - CAPACITY_USED;
const USED_PCT = Math.round((CAPACITY_USED / CAPACITY_TOTAL) * 100);

const WarehouseDashboard = () => {
  const stats = [
    { label: 'Total Capacity', value: `${(CAPACITY_TOTAL / 1000).toFixed(0)}T`, icon: <Warehouse size={20} />, iconBg: '#d1fae5', iconColor: '#059669' },
    { label: 'Available Capacity', value: `${CAPACITY_AVAIL} kg`, icon: <Package size={20} />, iconBg: '#dbeafe', iconColor: '#2563eb' },
    { label: 'Active Bookings', value: '14', icon: <CheckCircle size={20} />, iconBg: '#fef3c7', iconColor: '#d97706' },
    { label: 'Monthly Revenue', value: formatCurrency(84000), icon: <DollarSign size={20} />, iconBg: '#ede9fe', iconColor: '#7c3aed' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1 className="dashboard-header__title">Warehouse Dashboard</h1>
            <p className="dashboard-header__sub">Monitor your storage facility and bookings.</p>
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
              <div className="card__header"><span className="card__title">Monthly Bookings</span></div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="bookings" name="Bookings" fill="#059669" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <div className="card__header"><span className="card__title">Storage Capacity</span></div>
              <div className="card__body">
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '3rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--color-primary-dark)' }}>{USED_PCT}%</div>
                  <div style={{ color: 'var(--color-gray-500)', fontSize: '0.875rem' }}>Storage Utilization</div>
                </div>
                <div className="capacity-indicator" style={{ height: 16, borderRadius: 8 }}>
                  <div className={`capacity-indicator__fill ${USED_PCT < 50 ? 'capacity-indicator__fill--low' : USED_PCT < 80 ? 'capacity-indicator__fill--mid' : 'capacity-indicator__fill--high'}`} style={{ width: `${USED_PCT}%`, borderRadius: 8 }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--color-gray-500)' }}>Used: {CAPACITY_USED.toLocaleString()} kg</span>
                  <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>Free: {CAPACITY_AVAIL.toLocaleString()} kg</span>
                </div>

                <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <Link to="/warehouse/bookings" className="btn btn--primary btn--full">View Booking Requests</Link>
                  <Link to="/warehouse/inventory" className="btn btn--ghost btn--full">View Inventory</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WarehouseDashboard;
