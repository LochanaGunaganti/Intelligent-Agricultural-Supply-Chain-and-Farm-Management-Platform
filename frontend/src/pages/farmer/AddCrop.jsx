import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Upload, X } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { CROP_CATEGORIES, CROP_UNITS, QUALITY_GRADES } from '../../utils/constants';
import toast from 'react-hot-toast';

const INITIAL_FORM = {
  name: '', category: '', quantity: '', unit: 'kg', price: '',
  harvestDate: '', location: '', quality: '', description: '', image: null,
};

const AddCrop = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Crop name is required';
    if (!form.category) e.category = 'Category is required';
    if (!form.quantity || isNaN(form.quantity) || Number(form.quantity) <= 0) e.quantity = 'Enter a valid quantity';
    if (!form.unit) e.unit = 'Unit is required';
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) e.price = 'Enter a valid price';
    if (!form.harvestDate) e.harvestDate = 'Harvest date is required';
    if (!form.location.trim()) e.location = 'Location is required';
    if (!form.quality) e.quality = 'Quality grade is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return; }
    setForm((p) => ({ ...p, image: file }));
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }

    setIsLoading(true);
    try {
      // API call: await cropService.createCrop(form) — wired after backend
      // If image: await cropService.uploadCropImage(newCrop.id, form.image)
      await new Promise((r) => setTimeout(r, 800)); // Simulated network delay
      toast.success('Crop listing created successfully!');
      navigate('/farmer/crops');
    } catch {
      toast.error('Failed to create crop. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const Field = ({ label, name, required, error, children }) => (
    <div className="form-group">
      <label className={`form-label${required ? ' form-label--required' : ''}`} htmlFor={name}>{label}</label>
      {children}
      {error && <span className="form-error">{error}</span>}
    </div>
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <Link to="/farmer/crops" className="btn btn--ghost btn--sm" style={{ marginBottom: '0.5rem' }}>
                <ArrowLeft size={14} /> Back to My Crops
              </Link>
              <h1>Add New Crop</h1>
              <p>Create a new crop listing to sell on the marketplace</p>
            </div>
          </div>

          <div style={{ maxWidth: 720 }}>
            <div className="card">
              <div className="card__body">
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                    {/* Crop Name + Category */}
                    <div className="form-grid form-grid--2">
                      <Field label="Crop Name" name="name" required error={errors.name}>
                        <input id="name" name="name" type="text" className={`form-input${errors.name ? ' form-input--error' : ''}`} placeholder="e.g. Wheat, Tomato, Rice" value={form.name} onChange={handleChange} />
                      </Field>
                      <Field label="Category" name="category" required error={errors.category}>
                        <select id="category" name="category" className={`form-select${errors.category ? ' form-input--error' : ''}`} value={form.category} onChange={handleChange}>
                          <option value="">Select category</option>
                          {CROP_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </Field>
                    </div>

                    {/* Quantity + Unit + Price */}
                    <div className="form-grid form-grid--3">
                      <Field label="Quantity" name="quantity" required error={errors.quantity}>
                        <input id="quantity" name="quantity" type="number" min="1" className={`form-input${errors.quantity ? ' form-input--error' : ''}`} placeholder="500" value={form.quantity} onChange={handleChange} />
                      </Field>
                      <Field label="Unit" name="unit" required error={errors.unit}>
                        <select id="unit" name="unit" className="form-select" value={form.unit} onChange={handleChange}>
                          {CROP_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                        </select>
                      </Field>
                      <Field label="Expected Price (₹)" name="price" required error={errors.price}>
                        <input id="price" name="price" type="number" min="1" className={`form-input${errors.price ? ' form-input--error' : ''}`} placeholder="2600" value={form.price} onChange={handleChange} />
                      </Field>
                    </div>

                    {/* Harvest Date + Quality */}
                    <div className="form-grid form-grid--2">
                      <Field label="Harvest Date" name="harvestDate" required error={errors.harvestDate}>
                        <input id="harvestDate" name="harvestDate" type="date" className={`form-input${errors.harvestDate ? ' form-input--error' : ''}`} value={form.harvestDate} onChange={handleChange} />
                      </Field>
                      <Field label="Quality Grade" name="quality" required error={errors.quality}>
                        <select id="quality" name="quality" className={`form-select${errors.quality ? ' form-input--error' : ''}`} value={form.quality} onChange={handleChange}>
                          <option value="">Select quality</option>
                          {QUALITY_GRADES.map((q) => <option key={q} value={q}>{q}</option>)}
                        </select>
                      </Field>
                    </div>

                    {/* Location */}
                    <Field label="Farm Location" name="location" required error={errors.location}>
                      <input id="location" name="location" type="text" className={`form-input${errors.location ? ' form-input--error' : ''}`} placeholder="City, State" value={form.location} onChange={handleChange} />
                    </Field>

                    {/* Description */}
                    <Field label="Description" name="description" error={errors.description}>
                      <textarea id="description" name="description" className="form-textarea" placeholder="Describe your crop quality, growing practices, certifications, etc." value={form.description} onChange={handleChange} rows={4} />
                    </Field>

                    {/* Image Upload */}
                    <div className="form-group">
                      <label className="form-label">Crop Image</label>
                      {imagePreview ? (
                        <div style={{ position: 'relative', display: 'inline-block' }}>
                          <img src={imagePreview} alt="Preview" style={{ width: 160, height: 120, objectFit: 'cover', borderRadius: 10, border: '2px solid var(--color-gray-200)' }} />
                          <button type="button" style={{ position: 'absolute', top: -8, right: -8, background: '#ef4444', color: '#fff', border: 'none', borderRadius: '50%', width: 24, height: 24, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => { setImagePreview(null); setForm((p) => ({ ...p, image: null })); }}><X size={12} /></button>
                        </div>
                      ) : (
                        <label htmlFor="crop-image" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--color-gray-300)', borderRadius: 10, padding: '2rem', cursor: 'pointer', gap: '0.5rem', background: 'var(--color-gray-50)', transition: 'border-color 0.15s' }}>
                          <Upload size={28} color="var(--color-gray-400)" />
                          <span style={{ fontSize: '0.875rem', color: 'var(--color-gray-500)', fontWeight: 500 }}>Click to upload crop image</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)' }}>PNG, JPG, WEBP up to 5MB</span>
                          <input id="crop-image" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageChange} />
                        </label>
                      )}
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '1rem', paddingTop: '0.5rem' }}>
                      <button type="submit" className="btn btn--primary btn--lg" disabled={isLoading}>
                        {isLoading ? 'Creating…' : 'Create Listing'}
                      </button>
                      <Link to="/farmer/crops" className="btn btn--ghost btn--lg">Cancel</Link>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddCrop;
