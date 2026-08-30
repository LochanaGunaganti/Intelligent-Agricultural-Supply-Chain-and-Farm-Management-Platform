import React, { useState } from 'react';
import { Truck, MapPin } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const DELIVERIES = [
  { id: 'DEL-001', from: 'Ludhiana, Punjab', to: 'Delhi NCR', crop: 'Wheat', qty: '800 kg', status: 'IN_TRANSIT', amount: 22000, farmer: 'Gurpreet Singh', date: '2026-09-02' },
  { id: 'DEL-002', from: 'Nashik, MH', to: 'Mumbai', crop: 'Tomato', qty: '200 kg', status: 'ACCEPTED', amount: 8500, farmer: 'Vijay Patil', date: '2026-09-03' },
  { id: 'DEL-003', from: 'Amritsar', to: 'Chandigarh', crop: 'Rice', qty: '500 kg', status: 'DELIVERED', amount: 15000, farmer: 'Sukhdev Singh', date: '2026-08-25' },
  { id: 'DEL-004', from: 'Agra', to: 'Kanpur', crop: 'Potato', qty: '400 kg', status: 'DELIVERED', amount: 6500, farmer: 'Ramesh Yadav', date: '2026-08-20' },
  { id: 'DEL-005', from: 'Hyderabad', to: 'Chennai', crop: 'Chilly', qty: '50 q', status: 'CANCELLED', amount: 14000, farmer: 'Naidu Farms', date: '2026-08-15' },
];

const STATUS_MAP = {
  ACCEPTED:   { cls: 'badge--confirmed', label: 'Accepted' },
  IN_TRANSIT: { cls: 'badge--info',      label: 'In Transit' },
  DELIVERED:  { cls: 'badge--delivered', label: 'Delivered' },
  CANCELLED:  { cls: 'badge--cancelled', label: 'Cancelled' },
};

const TABS = ['ALL', 'ACCEPTED', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED'];

const MyDeliveries = () => {
  const [tab, setTab] = useState('ALL');
  const [deliveries, setDeliveries] = useState(DELIVERIES);

  const filtered = tab === 'ALL' ? deliveries : deliveries.filter((d) => d.status === tab);

  const markDelivered = (id) => {
    setDeliveries((prev) => prev.map((d) => d.id === id ? { ...d, status: 'DELIVERED' } : d));
    // API: transportService.updateDeliveryStatus(id, 'DELIVERED')
    toast.success('Delivery marked as completed!');
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>My Deliveries</h1>
              <p>Track and manage all your delivery assignments</p>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
            {TABS.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`btn btn--sm ${tab === t ? 'btn--primary' : 'btn--ghost'}`}>
                {t === 'IN_TRANSIT' ? 'In Transit' : t.charAt(0) + t.slice(1).toLowerCase()}
                {' '}({t === 'ALL' ? deliveries.length : deliveries.filter((d) => d.status === t).length})
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon"><Truck size={52} /></div>
              <p className="empty-state__title">No deliveries found</p>
              <p className="empty-state__sub">Accept transport requests to see them here.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filtered.map((d) => (
                <div key={d.id} style={{ background: '#fff', border: '1px solid var(--color-gray-200)', borderRadius: 14, padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <span style={{ fontWeight: 700, color: 'var(--color-primary-dark)', marginRight: '0.75rem' }}>{d.id}</span>
                      <span className={`badge ${STATUS_MAP[d.status]?.cls}`}>{STATUS_MAP[d.status]?.label}</span>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{formatCurrency(d.amount)}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <MapPin size={14} color="var(--color-success)" />
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{d.from}</span>
                    <span style={{ color: 'var(--color-gray-400)' }}>──────→</span>
                    <MapPin size={14} color="var(--color-danger)" />
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{d.to}</span>
                  </div>

                  <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.8rem', color: 'var(--color-gray-500)', marginBottom: '0.75rem' }}>
                    <span>📦 {d.crop} · {d.qty}</span>
                    <span>👨‍🌾 {d.farmer}</span>
                    <span>📅 {d.date}</span>
                  </div>

                  {(d.status === 'ACCEPTED' || d.status === 'IN_TRANSIT') && (
                    <button className="btn btn--primary btn--sm" onClick={() => markDelivered(d.id)}>
                      <Truck size={14} /> Mark as Delivered
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MyDeliveries;
