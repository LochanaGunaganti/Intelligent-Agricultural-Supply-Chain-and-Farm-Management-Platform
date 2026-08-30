import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';

const SAMPLE_ORDERS = [
  { id: 'ORD-001', buyer: 'Vikram Traders', crop: 'Wheat', qty: '500 kg', amount: 12500, status: 'DELIVERED', date: '2026-08-28', phone: '+91 99001 23456' },
  { id: 'ORD-002', buyer: 'FreshMart Pvt Ltd', crop: 'Tomato', qty: '200 kg', amount: 6000, status: 'SHIPPED', date: '2026-08-27', phone: '+91 88001 23456' },
  { id: 'ORD-003', buyer: 'AgroMart', crop: 'Rice', qty: '1 ton', amount: 37000, status: 'CONFIRMED', date: '2026-08-26', phone: '+91 77001 23456' },
  { id: 'ORD-004', buyer: 'City Bazaar', crop: 'Onion', qty: '300 kg', amount: 4500, status: 'PENDING', date: '2026-08-25', phone: '+91 66001 23456' },
  { id: 'ORD-005', buyer: 'Metro Foods', crop: 'Cotton', qty: '50 quintal', amount: 31000, status: 'CANCELLED', date: '2026-08-20', phone: '+91 55001 23456' },
];

const STATUS_MAP = {
  PENDING:   { cls: 'badge--pending', label: 'Pending' },
  CONFIRMED: { cls: 'badge--confirmed', label: 'Confirmed' },
  PROCESSING:{ cls: 'badge--processing', label: 'Processing' },
  SHIPPED:   { cls: 'badge--shipped', label: 'Shipped' },
  DELIVERED: { cls: 'badge--delivered', label: 'Delivered' },
  CANCELLED: { cls: 'badge--cancelled', label: 'Cancelled' },
};

const ALL_STATUSES = ['', 'PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

const MyOrders = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = SAMPLE_ORDERS.filter((o) => {
    const ms = o.buyer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase()) || o.crop.toLowerCase().includes(search.toLowerCase());
    const mf = !statusFilter || o.status === statusFilter;
    return ms && mf;
  });

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Incoming Orders</h1>
              <p>View and manage orders placed for your crops</p>
            </div>
          </div>

          <div className="search-filters">
            <div className="search-box" style={{ flex: 1 }}>
              <Search size={16} className="search-box__icon" />
              <input className="form-input" placeholder="Search by order ID, buyer, or crop…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="form-select" style={{ width: 180 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Statuses</option>
              {ALL_STATUSES.filter(Boolean).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr><th>Order ID</th><th>Buyer</th><th>Crop</th><th>Quantity</th><th>Amount</th><th>Status</th><th>Date</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={8} className="table__empty">No orders found matching your search.</td></tr>
                  ) : filtered.map((o) => (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>{o.id}</td>
                      <td>{o.buyer}</td>
                      <td>{o.crop}</td>
                      <td>{o.qty}</td>
                      <td style={{ fontWeight: 600 }}>{formatCurrency(o.amount)}</td>
                      <td><span className={`badge ${STATUS_MAP[o.status]?.cls}`}>{STATUS_MAP[o.status]?.label}</span></td>
                      <td>{formatDate(o.date)}</td>
                      <td>
                        <button className="btn btn--ghost btn--sm" onClick={() => setSelected(o)}><Eye size={14} /> View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Order detail modal */}
          {selected && (
            <div className="modal-overlay" onClick={() => setSelected(null)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                  <span className="modal__title">Order {selected.id}</span>
                  <button className="modal__close" onClick={() => setSelected(null)}>✕</button>
                </div>
                <div className="modal__body">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {[
                      ['Buyer', selected.buyer],
                      ['Phone', selected.phone],
                      ['Crop', selected.crop],
                      ['Quantity', selected.qty],
                      ['Amount', formatCurrency(selected.amount)],
                      ['Date', formatDate(selected.date)],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)', fontWeight: 500, marginBottom: 2 }}>{k}</div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-gray-800)' }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: '1rem' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)', marginBottom: 4 }}>Status</div>
                    <span className={`badge ${STATUS_MAP[selected.status]?.cls}`}>{STATUS_MAP[selected.status]?.label}</span>
                  </div>
                </div>
                <div className="modal__footer">
                  <button className="btn btn--ghost" onClick={() => setSelected(null)}>Close</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MyOrders;
