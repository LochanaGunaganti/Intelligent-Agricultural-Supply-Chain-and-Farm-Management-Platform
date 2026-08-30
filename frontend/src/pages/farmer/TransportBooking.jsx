import React, { useState } from 'react';
import { Truck, MapPin, Calendar, Package } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { CROP_CATEGORIES } from '../../utils/constants';
import { formatCurrency } from '../../utils/helpers';
import toast from 'react-hot-toast';

const SAMPLE_REQUESTS = [
  { id: 'TR-001', from: 'Ludhiana, Punjab', to: 'Delhi NCR', vehicle: 'Truck (10 ton)', date: '2026-09-01', price: 18000 },
  { id: 'TR-002', from: 'Nashik, Maharashtra', to: 'Mumbai', vehicle: 'Mini Truck', date: '2026-09-03', price: 8500 },
  { id: 'TR-003', from: 'Guntur, AP', to: 'Hyderabad', vehicle: 'Tempo', date: '2026-09-05', price: 5200 },
];

const BOOKED = [
  { id: 'TR-B01', from: 'Dehradun', to: 'Lucknow', vehicle: 'Truck', date: '2026-08-20', price: 15000, status: 'DELIVERED', transporter: 'Ram Logistics' },
];

const TransportBooking = () => {
  const [form, setForm] = useState({ crop: '', category: '', quantity: '', unit: 'kg', pickupLocation: '', deliveryLocation: '', requiredDate: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.crop.trim()) e.crop = 'Crop name is required';
    if (!form.quantity || Number(form.quantity) <= 0) e.quantity = 'Quantity required';
    if (!form.pickupLocation.trim()) e.pickupLocation = 'Pickup location required';
    if (!form.deliveryLocation.trim()) e.deliveryLocation = 'Delivery location required';
    if (!form.requiredDate) e.requiredDate = 'Required date is needed';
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
    // API: transportService.requestTransport(form)
    toast.success('Transport request submitted! Transporters will be notified.');
    setForm({ crop: '', category: '', quantity: '', unit: 'kg', pickupLocation: '', deliveryLocation: '', requiredDate: '', notes: '' });
    setSubmitting(false);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Transport Booking</h1>
              <p>Request transport for your crops or view available transporters</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Request form */}
            <div className="card">
              <div className="card__header"><span className="card__title">New Transport Request</span></div>
              <div className="card__body">
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="form-grid form-grid--2">
                      <div className="form-group">
                        <label className="form-label form-label--required">Crop Name</label>
                        <input name="crop" type="text" className={`form-input${errors.crop ? ' form-input--error' : ''}`} placeholder="e.g. Wheat" value={form.crop} onChange={handleChange} />
                        {errors.crop && <span className="form-error">{errors.crop}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label form-label--required">Quantity (kg)</label>
                        <input name="quantity" type="number" min="1" className={`form-input${errors.quantity ? ' form-input--error' : ''}`} placeholder="500" value={form.quantity} onChange={handleChange} />
                        {errors.quantity && <span className="form-error">{errors.quantity}</span>}
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label form-label--required">Pickup Location</label>
                      <input name="pickupLocation" type="text" className={`form-input${errors.pickupLocation ? ' form-input--error' : ''}`} placeholder="City, State" value={form.pickupLocation} onChange={handleChange} />
                      {errors.pickupLocation && <span className="form-error">{errors.pickupLocation}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label form-label--required">Delivery Location</label>
                      <input name="deliveryLocation" type="text" className={`form-input${errors.deliveryLocation ? ' form-input--error' : ''}`} placeholder="City, State" value={form.deliveryLocation} onChange={handleChange} />
                      {errors.deliveryLocation && <span className="form-error">{errors.deliveryLocation}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label form-label--required">Required by Date</label>
                      <input name="requiredDate" type="date" className={`form-input${errors.requiredDate ? ' form-input--error' : ''}`} value={form.requiredDate} onChange={handleChange} />
                      {errors.requiredDate && <span className="form-error">{errors.requiredDate}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Additional Notes</label>
                      <textarea name="notes" className="form-textarea" rows={3} placeholder="Special handling requirements, temperature control, etc." value={form.notes} onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn btn--primary" disabled={submitting}>
                      {submitting ? 'Submitting…' : <><Truck size={16} /> Submit Request</>}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Available transporters panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="card">
                <div className="card__header"><span className="card__title">Available Transporters</span></div>
                <div className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {SAMPLE_REQUESTS.map((r) => (
                    <div key={r.id} className="delivery-card">
                      <div className="delivery-card__header">
                        <span style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--color-primary-dark)' }}>{r.id}</span>
                        <span style={{ fontWeight: 700, color: 'var(--color-gray-800)' }}>{formatCurrency(r.price)}</span>
                      </div>
                      <div className="delivery-route">
                        <MapPin size={14} color="var(--color-success)" />
                        <span className="delivery-route__location">{r.from}</span>
                        <span className="delivery-route__arrow">→</span>
                        <MapPin size={14} color="var(--color-danger)" />
                        <span className="delivery-route__location">{r.to}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--color-gray-500)', alignItems: 'center' }}>
                        <span><Truck size={12} style={{ display: 'inline', marginRight: 4 }} />{r.vehicle}</span>
                        <span><Calendar size={12} style={{ display: 'inline', marginRight: 4 }} />{r.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* My bookings */}
              <div className="card">
                <div className="card__header"><span className="card__title">My Bookings</span></div>
                <div className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {BOOKED.map((b) => (
                    <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--color-gray-50)', borderRadius: 8 }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{b.from} → {b.to}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)' }}>{b.transporter} • {b.date}</div>
                      </div>
                      <span className="badge badge--delivered">{b.status}</span>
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

export default TransportBooking;
