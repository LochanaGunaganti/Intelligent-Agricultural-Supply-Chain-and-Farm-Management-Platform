import React, { useState } from 'react';
import { Warehouse, MapPin, Package } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const SAMPLE_WAREHOUSES = [
  { id: 1, name: 'Punjab Cold Storage', location: 'Ludhiana, Punjab', capacity: 5000, available: 2500, pricePerDay: 4, type: 'Cold Storage', rating: 4.8 },
  { id: 2, name: 'Nashik Agri Warehouse', location: 'Nashik, Maharashtra', capacity: 8000, available: 5000, pricePerDay: 2.5, type: 'Dry Storage', rating: 4.5 },
  { id: 3, name: 'Delhi Logistics Hub', location: 'Sonipat, Haryana', capacity: 12000, available: 3000, pricePerDay: 5, type: 'Cold Storage', rating: 4.9 },
];

const BOOKED = [
  { id: 'WB-001', warehouse: 'Nashik Agri Warehouse', crop: 'Onion', qty: '500 kg', start: '2026-08-01', end: '2026-09-01', status: 'ACTIVE', cost: 3875 },
];

const WarehouseBooking = () => {
  const [form, setForm] = useState({ warehouseId: '', crop: '', quantity: '', startDate: '', endDate: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.warehouseId) e.warehouseId = 'Please select a warehouse';
    if (!form.crop.trim()) e.crop = 'Crop name is required';
    if (!form.quantity || Number(form.quantity) <= 0) e.quantity = 'Quantity required';
    if (!form.startDate) e.startDate = 'Start date is required';
    if (!form.endDate) e.endDate = 'End date is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    // API: warehouseService.bookWarehouse(form)
    toast.success('Warehouse booking request sent!');
    setForm({ warehouseId: '', crop: '', quantity: '', startDate: '', endDate: '', notes: '' });
    setSubmitting(false);
  };

  const selectedWh = SAMPLE_WAREHOUSES.find((w) => w.id === Number(form.warehouseId));
  const usedPct = selectedWh ? Math.round(((selectedWh.capacity - selectedWh.available) / selectedWh.capacity) * 100) : 0;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Warehouse Booking</h1>
              <p>Find and book certified storage facilities for your crops</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Form */}
            <div className="card">
              <div className="card__header"><span className="card__title">Book Storage Space</span></div>
              <div className="card__body">
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label form-label--required">Select Warehouse</label>
                      <select name="warehouseId" className={`form-select${errors.warehouseId ? ' form-input--error' : ''}`} value={form.warehouseId} onChange={handleChange}>
                        <option value="">Choose a warehouse…</option>
                        {SAMPLE_WAREHOUSES.map((w) => <option key={w.id} value={w.id}>{w.name} — {w.location}</option>)}
                      </select>
                      {errors.warehouseId && <span className="form-error">{errors.warehouseId}</span>}
                    </div>

                    {selectedWh && (
                      <div style={{ padding: '0.75rem', background: 'var(--color-primary-subtle)', borderRadius: 8, fontSize: '0.8rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ color: 'var(--color-gray-600)' }}>Capacity Used</span>
                          <span style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>{usedPct}%</span>
                        </div>
                        <div className="capacity-indicator">
                          <div className={`capacity-indicator__fill ${usedPct < 50 ? 'capacity-indicator__fill--low' : usedPct < 80 ? 'capacity-indicator__fill--mid' : 'capacity-indicator__fill--high'}`} style={{ width: `${usedPct}%` }} />
                        </div>
                        <div style={{ marginTop: 8, color: 'var(--color-gray-600)' }}>
                          Available: <strong>{selectedWh.available} kg</strong> of {selectedWh.capacity} kg • {formatCurrency(selectedWh.pricePerDay)}/kg/day
                        </div>
                      </div>
                    )}

                    <div className="form-group">
                      <label className="form-label form-label--required">Crop Name</label>
                      <input name="crop" type="text" className={`form-input${errors.crop ? ' form-input--error' : ''}`} placeholder="Wheat, Onion, etc." value={form.crop} onChange={handleChange} />
                      {errors.crop && <span className="form-error">{errors.crop}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label form-label--required">Quantity (kg)</label>
                      <input name="quantity" type="number" min="1" className={`form-input${errors.quantity ? ' form-input--error' : ''}`} placeholder="200" value={form.quantity} onChange={handleChange} />
                      {errors.quantity && <span className="form-error">{errors.quantity}</span>}
                    </div>
                    <div className="form-grid form-grid--2">
                      <div className="form-group">
                        <label className="form-label form-label--required">Storage Start</label>
                        <input name="startDate" type="date" className={`form-input${errors.startDate ? ' form-input--error' : ''}`} value={form.startDate} onChange={handleChange} />
                        {errors.startDate && <span className="form-error">{errors.startDate}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label form-label--required">Expected Release</label>
                        <input name="endDate" type="date" className={`form-input${errors.endDate ? ' form-input--error' : ''}`} value={form.endDate} onChange={handleChange} />
                        {errors.endDate && <span className="form-error">{errors.endDate}</span>}
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Notes</label>
                      <textarea name="notes" className="form-textarea" rows={2} placeholder="Temperature requirements, handling notes…" value={form.notes} onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn btn--primary" disabled={submitting}>
                      {submitting ? 'Sending…' : <><Warehouse size={16} /> Book Storage</>}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Warehouses list + my bookings */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="card">
                <div className="card__header"><span className="card__title">Available Warehouses</span></div>
                <div className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {SAMPLE_WAREHOUSES.map((w) => {
                    const used = Math.round(((w.capacity - w.available) / w.capacity) * 100);
                    return (
                      <div key={w.id} style={{ padding: '0.75rem', border: '1px solid var(--color-gray-200)', borderRadius: 10, background: '#fff' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{w.name}</span>
                          <span style={{ fontSize: '0.75rem', background: 'var(--color-primary-subtle)', color: 'var(--color-primary-dark)', padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>⭐ {w.rating}</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)', marginBottom: 6 }}>
                          <MapPin size={11} style={{ display: 'inline', marginRight: 3 }} />{w.location} • {w.type} • {formatCurrency(w.pricePerDay)}/kg/day
                        </div>
                        <div className="capacity-indicator">
                          <div className={`capacity-indicator__fill ${used < 50 ? 'capacity-indicator__fill--low' : used < 80 ? 'capacity-indicator__fill--mid' : 'capacity-indicator__fill--high'}`} style={{ width: `${used}%` }} />
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', marginTop: 4 }}>{used}% used • {w.available} kg available</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="card">
                <div className="card__header"><span className="card__title">My Bookings</span></div>
                <div className="card__body">
                  {BOOKED.map((b) => (
                    <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{b.warehouse}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)' }}>{b.crop} • {b.qty} • {formatDate(b.start)} – {formatDate(b.end)}</div>
                      </div>
                      <span className="badge badge--active">{b.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WarehouseBooking;
