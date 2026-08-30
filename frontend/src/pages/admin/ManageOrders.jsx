import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ALL_ORDERS = [
  { id: 'ORD-001', buyer: 'Vikram Traders', farmer: 'Gurpreet Singh', crop: 'Wheat', qty: '500 kg', amount: 12500, status: 'DELIVERED', date: '2026-08-28' },
  { id: 'ORD-002', buyer: 'FreshMart', farmer: 'GreenField Co.', crop: 'Tomato', qty: '200 kg', amount: 9000, status: 'SHIPPED', date: '2026-08-27' },
  { id: 'ORD-003', buyer: 'AgroMart', farmer: 'Amarjeet Farm', crop: 'Rice', qty: '1 ton', amount: 37000, status: 'CONFIRMED', date: '2026-08-26' },
  { id: 'ORD-004', buyer: 'City Bazaar', farmer: 'Patil Farms', crop: 'Onion', qty: '300 kg', amount: 6600, status: 'PENDING', date: '2026-08-25' },
  { id: 'ORD-005', buyer: 'Metro Foods', farmer: 'Naidu Farms', crop: 'Chilly', qty: '50 q', amount: 31000, status: 'CANCELLED', date: '2026-08-20' },
  { id: 'ORD-006', buyer: 'Hyper Market', farmer: 'Devraj Farms', crop: 'Maize', qty: '2 ton', amount: 39600, status: 'PROCESSING', date: '2026-08-24' },
];

const STATUS_MAP = {
  PENDING:    { cls: 'badge--pending',    label: 'Pending' },
  CONFIRMED:  { cls: 'badge--confirmed',  label: 'Confirmed' },
  PROCESSING: { cls: 'badge--processing', label: 'Processing' },
  SHIPPED:    { cls: 'badge--shipped',    label: 'Shipped' },
  DELIVERED:  { cls: 'badge--delivered',  label: 'Delivered' },
  CANCELLED:  { cls: 'badge--cancelled',  label: 'Cancelled' },
};

const ManageOrders = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = ALL_ORDERS.filter((o) => {
    const ms = o.id.toLowerCase().includes(search.toLowerCase()) || o.buyer.toLowerCase().includes(search.toLowerCase()) || o.crop.toLowerCase().includes(search.toLowerCase());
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
              <h1>Manage Orders</h1>
              <p>Monitor the full order lifecycle across the platform</p>
            </div>
          </div>

          {/* Summary badges */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            {Object.entries(STATUS_MAP).map(([k, v]) => {
              const count = ALL_ORDERS.filter((o) => o.status === k).length;
              return (
                <button key={k} onClick={() => setStatusFilter(statusFilter === k ? '' : k)} className={`btn btn--sm ${statusFilter === k ? 'btn--primary' : 'btn--ghost'}`}>
                  {v.label} <span style={{ marginLeft: 4, background: statusFilter === k ? 'rgba(255,255,255,0.3)' : 'var(--color-gray-200)', borderRadius: 10, padding: '0 6px', fontSize: '0.7rem' }}>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="search-filters">
            <div className="search-box" style={{ flex: 1 }}>
              <Search size={16} className="search-box__icon" />
              <input className="form-input" placeholder="Search by order ID, buyer, or crop…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>

          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th>Order ID</th><th>Buyer</th><th>Farmer</th><th>Crop</th><th>Qty</th><th>Amount</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={9} className="table__empty">No orders found.</td></tr>
                  ) : filtered.map((o) => (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>{o.id}</td>
                      <td>{o.buyer}</td>
                      <td>{o.farmer}</td>
                      <td>{o.crop}</td>
                      <td>{o.qty}</td>
                      <td style={{ fontWeight: 600 }}>{formatCurrency(o.amount)}</td>
                      <td><span className={`badge ${STATUS_MAP[o.status]?.cls}`}>{STATUS_MAP[o.status]?.label}</span></td>
                      <td>{formatDate(o.date)}</td>
                      <td><button className="btn btn--ghost btn--sm" onClick={() => setSelected(o)}><Eye size={13} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {selected && (
            <div className="modal-overlay" onClick={() => setSelected(null)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header"><span className="modal__title">Order {selected.id}</span><button className="modal__close" onClick={() => setSelected(null)}>✕</button></div>
                <div className="modal__body">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {[['Buyer', selected.buyer], ['Farmer', selected.farmer], ['Crop', selected.crop], ['Quantity', selected.qty], ['Amount', formatCurrency(selected.amount)], ['Date', formatDate(selected.date)]].map(([k, v]) => (
                      <div key={k}><div style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', marginBottom: 2 }}>{k}</div><div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{v}</div></div>
                    ))}
                  </div>
                  <div style={{ marginTop: '1rem' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', marginBottom: 4 }}>Status</div>
                    <span className={`badge ${STATUS_MAP[selected.status]?.cls}`}>{STATUS_MAP[selected.status]?.label}</span>
                  </div>
                </div>
                <div className="modal__footer"><button className="btn btn--ghost" onClick={() => setSelected(null)}>Close</button></div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ManageOrders;
