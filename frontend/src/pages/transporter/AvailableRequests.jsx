import React, { useState } from 'react';
import { MapPin, Calendar, Package, Truck, Eye, Check, X } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const REQUESTS = [
  { id: 'TR-010', from: 'Amritsar, Punjab', to: 'Delhi NCR', crop: 'Wheat', qty: '800 kg', date: '2026-09-02', amount: 22000, farmer: 'Gurpreet Singh', farmerPhone: '+91 98001 23456' },
  { id: 'TR-011', from: 'Nashik, MH', to: 'Pune', crop: 'Grapes', qty: '300 kg', date: '2026-09-03', amount: 9500, farmer: 'Vijay Patil', farmerPhone: '+91 88001 23456' },
  { id: 'TR-012', from: 'Guntur, AP', to: 'Hyderabad', crop: 'Chilly', qty: '50 quintal', date: '2026-09-05', amount: 14000, farmer: 'Naidu Farms', farmerPhone: '+91 77001 23456' },
  { id: 'TR-013', from: 'Agra, UP', to: 'Lucknow', crop: 'Potato', qty: '600 kg', date: '2026-09-06', amount: 7200, farmer: 'Ramesh Sharma', farmerPhone: '+91 66001 23456' },
];

const AvailableRequests = () => {
  const [requests, setRequests] = useState(REQUESTS);
  const [selected, setSelected] = useState(null);

  const handleAccept = (id) => {
    // API: transportService.acceptRequest(id)
    setRequests((prev) => prev.filter((r) => r.id !== id));
    setSelected(null);
    toast.success('Request accepted! This delivery has been added to My Deliveries.');
  };

  const handleReject = (id) => {
    // API: transportService.rejectRequest(id)
    setRequests((prev) => prev.filter((r) => r.id !== id));
    setSelected(null);
    toast('Request declined.', { icon: '✗' });
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Available Transport Requests</h1>
              <p>Accept deliveries that match your route and vehicle</p>
            </div>
          </div>

          {requests.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon"><Truck size={52} /></div>
              <p className="empty-state__title">No available requests</p>
              <p className="empty-state__sub">Check back later — new transport requests are posted frequently.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
              {requests.map((r) => (
                <div key={r.id} className="delivery-card" style={{ background: '#fff', border: '1px solid var(--color-gray-200)', borderRadius: 14, padding: '1.25rem' }}>
                  <div className="delivery-card__header">
                    <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-primary-dark)' }}>{r.id}</span>
                    <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-gray-900)' }}>{formatCurrency(r.amount)}</span>
                  </div>

                  <div className="delivery-route" style={{ margin: '0.75rem 0' }}>
                    <MapPin size={14} color="var(--color-success)" />
                    <span className="delivery-route__location">{r.from}</span>
                    <span className="delivery-route__arrow" style={{ flex: 1, textAlign: 'center' }}>──→</span>
                    <MapPin size={14} color="var(--color-danger)" />
                    <span className="delivery-route__location">{r.to}</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '1rem' }}>
                    <span style={{ color: 'var(--color-gray-500)' }}><Package size={12} style={{ display: 'inline', marginRight: 3 }} />{r.crop} · {r.qty}</span>
                    <span style={{ color: 'var(--color-gray-500)' }}><Calendar size={12} style={{ display: 'inline', marginRight: 3 }} />By {r.date}</span>
                    <span style={{ color: 'var(--color-gray-500)' }}>👨‍🌾 {r.farmer}</span>
                    <span style={{ color: 'var(--color-gray-500)' }}>📞 {r.farmerPhone}</span>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn--primary btn--sm" style={{ flex: 1 }} onClick={() => handleAccept(r.id)}>
                      <Check size={14} /> Accept
                    </button>
                    <button className="btn btn--ghost btn--sm" onClick={() => setSelected(r)}><Eye size={14} /></button>
                    <button className="btn btn--danger btn--sm" onClick={() => handleReject(r.id)}><X size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Detail Modal */}
          {selected && (
            <div className="modal-overlay" onClick={() => setSelected(null)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                  <span className="modal__title">Request {selected.id}</span>
                  <button className="modal__close" onClick={() => setSelected(null)}>✕</button>
                </div>
                <div className="modal__body">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {[['From', selected.from], ['To', selected.to], ['Crop', selected.crop], ['Quantity', selected.qty], ['Required By', selected.date], ['Offered Amount', formatCurrency(selected.amount)], ['Farmer', selected.farmer], ['Phone', selected.farmerPhone]].map(([k, v]) => (
                      <div key={k}>
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', fontWeight: 500, marginBottom: 2 }}>{k}</div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="modal__footer">
                  <button className="btn btn--ghost" onClick={() => setSelected(null)}>Cancel</button>
                  <button className="btn btn--danger" onClick={() => handleReject(selected.id)}>Decline</button>
                  <button className="btn btn--primary" onClick={() => handleAccept(selected.id)}>Accept Request</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AvailableRequests;
