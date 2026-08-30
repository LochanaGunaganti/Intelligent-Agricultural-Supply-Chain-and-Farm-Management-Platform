import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, PlusCircle, Edit2, Trash2, Eye, Wheat, Filter } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { CROP_CATEGORIES } from '../../utils/constants';
import toast from 'react-hot-toast';

const SAMPLE_CROPS = [
  { id: 1, name: 'Wheat', category: 'Grains & Cereals', quantity: 500, unit: 'quintal', price: 2600, harvestDate: '2026-09-15', location: 'Ludhiana, Punjab', quality: 'Grade A', status: 'ACTIVE' },
  { id: 2, name: 'Tomato', category: 'Vegetables', quantity: 200, unit: 'kg', price: 28, harvestDate: '2026-09-01', location: 'Nashik, Maharashtra', quality: 'Premium', status: 'ACTIVE' },
  { id: 3, name: 'Basmati Rice', category: 'Grains & Cereals', quantity: 300, unit: 'quintal', price: 3700, harvestDate: '2026-10-20', location: 'Dehradun, Uttarakhand', quality: 'Premium', status: 'ACTIVE' },
  { id: 4, name: 'Onion', category: 'Vegetables', quantity: 1000, unit: 'kg', price: 18, harvestDate: '2026-08-10', location: 'Nashik, Maharashtra', quality: 'Grade B', status: 'SOLD' },
  { id: 5, name: 'Cotton', category: 'Cotton & Fiber', quantity: 100, unit: 'quintal', price: 6200, harvestDate: '2026-11-01', location: 'Guntur, AP', quality: 'Grade A', status: 'ACTIVE' },
];

const STATUS_BADGE = {
  ACTIVE: 'badge--active',
  SOLD: 'badge--delivered',
  PENDING: 'badge--pending',
};

const MyCrops = () => {
  const [crops, setCrops] = useState(SAMPLE_CROPS);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = crops.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.location.toLowerCase().includes(search.toLowerCase());
    const matchCat = !categoryFilter || c.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const handleDelete = (id) => {
    // API call: cropService.deleteCrop(id) — wired after backend
    setCrops((prev) => prev.filter((c) => c.id !== id));
    setDeleteConfirm(null);
    toast.success('Crop listing deleted.');
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>My Crops</h1>
              <p>Manage your crop listings and inventory</p>
            </div>
            <div className="page-header__right">
              <Link to="/farmer/crops/add" className="btn btn--primary">
                <PlusCircle size={16} /> Add New Crop
              </Link>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="search-filters">
            <div className="search-box" style={{ flex: 1 }}>
              <Search size={16} className="search-box__icon" />
              <input className="form-input" placeholder="Search by crop name or location…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="form-select" style={{ width: 200 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All Categories</option>
              {CROP_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Crop Cards Grid */}
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon"><Wheat size={52} /></div>
              <p className="empty-state__title">No crops found</p>
              <p className="empty-state__sub">{search || categoryFilter ? 'Try adjusting your filters.' : 'No crops added yet. Add your first crop to start selling.'}</p>
              {!search && !categoryFilter && (
                <Link to="/farmer/crops/add" className="btn btn--primary">Add First Crop</Link>
              )}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
              {filtered.map((crop) => (
                <div key={crop.id} className="crop-card">
                  <div className="crop-card__header">
                    <div className="crop-card__icon"><Wheat size={20} /></div>
                    <div>
                      <div className="crop-card__name">{crop.name}</div>
                      <div className="crop-card__category">{crop.category}</div>
                    </div>
                    <span className={`badge ${STATUS_BADGE[crop.status]} `} style={{ marginLeft: 'auto' }}>{crop.status}</span>
                  </div>
                  <div className="crop-card__body">
                    <div>
                      <div className="crop-card__field-label">Quantity</div>
                      <div className="crop-card__field-value">{crop.quantity} {crop.unit}</div>
                    </div>
                    <div>
                      <div className="crop-card__field-label">Price</div>
                      <div className="crop-card__field-value">{formatCurrency(crop.price)}/{crop.unit}</div>
                    </div>
                    <div>
                      <div className="crop-card__field-label">Harvest Date</div>
                      <div className="crop-card__field-value">{formatDate(crop.harvestDate)}</div>
                    </div>
                    <div>
                      <div className="crop-card__field-label">Quality</div>
                      <div className="crop-card__field-value">{crop.quality}</div>
                    </div>
                  </div>
                  <div style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', color: 'var(--color-gray-500)', borderTop: '1px solid var(--color-gray-100)' }}>
                    📍 {crop.location}
                  </div>
                  <div className="crop-card__footer">
                    <Link to={`/farmer/crops/${crop.id}`} className="btn btn--ghost btn--sm"><Eye size={14} /> View</Link>
                    <Link to={`/farmer/crops/edit/${crop.id}`} className="btn btn--ghost btn--sm"><Edit2 size={14} /> Edit</Link>
                    <button className="btn btn--danger btn--sm" onClick={() => setDeleteConfirm(crop.id)}><Trash2 size={14} /> Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Delete confirmation modal */}
          {deleteConfirm && (
            <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
              <div className="modal" style={{ maxWidth: 380 }} onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                  <span className="modal__title">Confirm Delete</span>
                </div>
                <div className="modal__body">
                  <p>Are you sure you want to delete this crop listing? This action cannot be undone.</p>
                </div>
                <div className="modal__footer">
                  <button className="btn btn--ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
                  <button className="btn btn--danger" onClick={() => handleDelete(deleteConfirm)}>Delete</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MyCrops;
