import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';

const BUYER_ORDERS = [
  { id: 'ORD-101', crop: 'Basmati Rice', farmer: 'Gurpreet Singh', qty: '500 kg', amount: 18500, status: 'DELIVERED', date: '2026-08-27', address: 'Sector 12, Delhi NCR' },
  { id: 'ORD-102', crop: 'Cherry Tomato', farmer: 'GreenField Co.', qty: '200 kg', amount: 9000, status: 'SHIPPED', date: '2026-08-26', address: 'Bandra West, Mumbai' },
  { id: 'ORD-103', crop: 'Wheat', farmer: 'Amarjeet Farm', qty: '1 ton', amount: 27000, status: 'CONFIRMED', date: '2026-08-25', address: 'Sector 12, Delhi NCR' },
  { id: 'ORD-104', crop: 'Red Onion', farmer: 'Patil Farms', qty: '300 kg', amount: 6600, status: 'PENDING', date: '2026-08-24', address: 'Koramangala, Bengaluru' },
  { id: 'ORD-105', crop: 'Toor Dal', farmer: 'Ramesh Kumar', qty: '100 kg', amount: 7200, status: 'CANCELLED', date: '2026-08-18', address: 'Salt Lake, Kolkata' },
];

const STATUS_MAP = {
  PENDING:   { cls: 'badge--pending',    label: 'Pending' },
  CONFIRMED: { cls: 'badge--confirmed',  label: 'Confirmed' },
  PROCESSING:{ cls: 'badge--processing', label: 'Processing' },
  SHIPPED:   { cls: 'badge--shipped',    label: 'Shipped' },
  DELIVERED: { cls: 'badge--delivered',  label: 'Delivered' },
  CANCELLED: { cls: 'badge--cancelled',  label: 'Cancelled' },
};

const BuyerOrders = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = BUYER_ORDERS.filter((o) => {
    const ms = o.id.toLowerCase().includes(search.toLowerCase()) || o.crop.toLowerCase().includes(search.toLowerCase()) || o.farmer.toLowerCase().includes(search.toLowerCase());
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
              <h1>My Orders</h1>
              <p>Track all your placed orders</p>
            </div>
          </div>

          <div className="search-filters">
            <div className="search-box" style={{ flex: 1 }}>
              <Search size={16} className="search-box__icon" />
              <input className="form-input" placeholder="Search order ID, crop, or farmer…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="form-select" style={{ width: 180 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Statuses</option>
              {Object.keys(STATUS_MAP).map((s) => <option key={s} value={s}>{STATUS_MAP[s].label}</option>)}
            </select>
          </div>

          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr><th>Order ID</th><th>Crop</th><th>Farmer</th><th>Qty</th><th>Amount</th><th>Status</th><th>Date</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={8} className="table__empty">No orders found.</td></tr>
                  ) : filtered.map((o) => (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 600, color: 'var(--color-info)' }}>{o.id}</td>
                      <td>{o.crop}</td>
                      <td>{o.farmer}</td>
                      <td>{o.qty}</td>
                      <td style={{ fontWeight: 600 }}>{formatCurrency(o.amount)}</td>
                      <td><span className={`badge ${STATUS_MAP[o.status]?.cls}`}>{STATUS_MAP[o.status]?.label}</span></td>
                      <td>{formatDate(o.date)}</td>
                      <td><button className="btn btn--ghost btn--sm" onClick={() => setSelected(o)}><Eye size={14} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {selected && (
            <div className="modal-overlay" onClick={() => setSelected(null)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                  <span className="modal__title">Order {selected.id}</span>
                  <button className="modal__close" onClick={() => setSelected(null)}>✕</button>
                </div>
                <div className="modal__body">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {[['Crop', selected.crop], ['Farmer', selected.farmer], ['Quantity', selected.qty], ['Amount', formatCurrency(selected.amount)], ['Date', formatDate(selected.date)], ['Delivery Address', selected.address]].map(([k, v]) => (
                      <div key={k}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)', fontWeight: 500, marginBottom: 2 }}>{k}</div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{v}</div>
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

export default BuyerOrders;
