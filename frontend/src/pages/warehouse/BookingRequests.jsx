import React, { useState } from 'react';
import { Check, X, Eye, Warehouse } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const REQUESTS = [
  { id: 'WB-010', farmer: 'Gurpreet Singh', crop: 'Wheat', qty: '400 kg', start: '2026-09-01', end: '2026-10-01', notes: 'Keep in cool dry area.', status: 'PENDING' },
  { id: 'WB-011', farmer: 'Patil Farms', crop: 'Onion', qty: '600 kg', start: '2026-09-05', end: '2026-11-01', notes: '', status: 'PENDING' },
  { id: 'WB-012', farmer: 'GreenField Co.', crop: 'Tomato', qty: '200 kg', start: '2026-09-10', end: '2026-09-25', notes: 'Cold storage required.', status: 'PENDING' },
  { id: 'WB-009', farmer: 'Ramesh Sharma', crop: 'Potato', qty: '500 kg', start: '2026-08-15', end: '2026-09-30', notes: '', status: 'ACCEPTED' },
  { id: 'WB-008', farmer: 'Vijay Patil', crop: 'Grapes', qty: '100 kg', start: '2026-08-10', end: '2026-08-20', notes: 'Urgent cold storage.', status: 'REJECTED' },
];

const STATUS_MAP = {
  PENDING:  { cls: 'badge--pending',   label: 'Pending' },
  ACCEPTED: { cls: 'badge--confirmed', label: 'Accepted' },
  REJECTED: { cls: 'badge--cancelled', label: 'Rejected' },
};

const BookingRequests = () => {
  const [requests, setRequests] = useState(REQUESTS);
  const [selected, setSelected] = useState(null);

  const updateStatus = (id, status) => {
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
    setSelected(null);
    // API: warehouseService.acceptBooking(id) or rejectBooking(id)
    toast.success(`Booking ${status === 'ACCEPTED' ? 'approved' : 'rejected'}.`);
  };

  const pending = requests.filter((r) => r.status === 'PENDING');
  const handled = requests.filter((r) => r.status !== 'PENDING');

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Booking Requests</h1>
              <p>Review and respond to farmer storage booking requests</p>
            </div>
          </div>

          {/* Pending requests */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.75rem' }}>
              Pending Requests ({pending.length})
            </h2>
            {pending.length === 0 ? (
              <div className="empty-state" style={{ padding: '2rem' }}>
                <div className="empty-state__icon"><Warehouse size={40} /></div>
                <p className="empty-state__title" style={{ fontSize: '0.875rem' }}>No pending requests</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                {pending.map((r) => (
                  <div key={r.id} style={{ background: '#fff', border: '2px solid var(--color-warning)', borderRadius: 14, padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <span style={{ fontWeight: 700, color: 'var(--color-primary-dark)' }}>{r.id}</span>
                      <span className={`badge ${STATUS_MAP[r.status].cls}`}>{STATUS_MAP[r.status].label}</span>
                    </div>
                    <div style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                      <strong>{r.farmer}</strong> · {r.crop} · {r.qty}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', marginBottom: '0.75rem' }}>
                      📅 {formatDate(r.start)} → {formatDate(r.end)}
                      {r.notes && <div style={{ marginTop: 4 }}>📝 {r.notes}</div>}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn--primary btn--sm" style={{ flex: 1 }} onClick={() => updateStatus(r.id, 'ACCEPTED')}><Check size={13} /> Accept</button>
                      <button className="btn btn--ghost btn--sm" onClick={() => setSelected(r)}><Eye size={13} /></button>
                      <button className="btn btn--danger btn--sm" onClick={() => updateStatus(r.id, 'REJECTED')}><X size={13} /> Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Handled requests table */}
          <div className="card">
            <div className="card__header"><span className="card__title">Handled Requests</span></div>
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th>ID</th><th>Farmer</th><th>Crop</th><th>Quantity</th><th>Period</th><th>Status</th></tr></thead>
                <tbody>
                  {handled.length === 0 ? (
                    <tr><td colSpan={6} className="table__empty">No handled requests yet.</td></tr>
                  ) : handled.map((r) => (
                    <tr key={r.id}>
                      <td style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>{r.id}</td>
                      <td>{r.farmer}</td>
                      <td>{r.crop}</td>
                      <td>{r.qty}</td>
                      <td>{formatDate(r.start)} – {formatDate(r.end)}</td>
                      <td><span className={`badge ${STATUS_MAP[r.status].cls}`}>{STATUS_MAP[r.status].label}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detail modal */}
          {selected && (
            <div className="modal-overlay" onClick={() => setSelected(null)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                  <span className="modal__title">Booking {selected.id}</span>
                  <button className="modal__close" onClick={() => setSelected(null)}>✕</button>
                </div>
                <div className="modal__body">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {[['Farmer', selected.farmer], ['Crop', selected.crop], ['Quantity', selected.qty], ['Start Date', formatDate(selected.start)], ['End Date', formatDate(selected.end)], ['Notes', selected.notes || 'None']].map(([k, v]) => (
                      <div key={k}><div style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', fontWeight: 500, marginBottom: 2 }}>{k}</div><div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{v}</div></div>
                    ))}
                  </div>
                </div>
                <div className="modal__footer">
                  <button className="btn btn--ghost" onClick={() => setSelected(null)}>Close</button>
                  <button className="btn btn--danger" onClick={() => updateStatus(selected.id, 'REJECTED')}>Reject</button>
                  <button className="btn btn--primary" onClick={() => updateStatus(selected.id, 'ACCEPTED')}>Accept</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default BookingRequests;
