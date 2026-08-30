import React, { useState } from 'react';
import { Search, CheckCircle, XCircle, Trash2, Eye, Wheat } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency } from '../../utils/helpers';
import { CROP_CATEGORIES } from '../../utils/constants';
import toast from 'react-hot-toast';

const PRODUCTS = [
  { id: 1, name: 'Basmati Rice', category: 'Grains & Cereals', farmer: 'Gurpreet Singh', price: 3750, unit: 'quintal', qty: 300, status: 'APPROVED', date: '2026-08-01' },
  { id: 2, name: 'Organic Wheat', category: 'Grains & Cereals', farmer: 'Amarjeet Farm', price: 2700, unit: 'quintal', qty: 500, status: 'PENDING', date: '2026-08-28' },
  { id: 3, name: 'Cherry Tomato', category: 'Vegetables', farmer: 'GreenField Co.', price: 45, unit: 'kg', qty: 200, status: 'APPROVED', date: '2026-08-20' },
  { id: 4, name: 'Unknown Crop X', category: 'Other', farmer: 'Anonymous', price: 999, unit: 'kg', qty: 5000, status: 'PENDING', date: '2026-08-27' },
  { id: 5, name: 'Cotton Premium', category: 'Cotton & Fiber', farmer: 'Naidu Farms', price: 6280, unit: 'quintal', qty: 100, status: 'APPROVED', date: '2026-08-15' },
  { id: 6, name: 'Low-grade Maize', category: 'Grains & Cereals', farmer: 'Devraj Farms', price: 1500, unit: 'quintal', qty: 200, status: 'REJECTED', date: '2026-08-10' },
];

const STATUS_MAP = {
  APPROVED: 'badge--active',
  PENDING:  'badge--pending',
  REJECTED: 'badge--cancelled',
};

const ManageProducts = () => {
  const [products, setProducts] = useState(PRODUCTS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const filtered = products.filter((p) => {
    const ms = p.name.toLowerCase().includes(search.toLowerCase()) || p.farmer.toLowerCase().includes(search.toLowerCase());
    const mf = !statusFilter || p.status === statusFilter;
    const mc = !categoryFilter || p.category === categoryFilter;
    return ms && mf && mc;
  });

  const updateStatus = (id, status) => {
    setProducts((prev) => prev.map((p) => p.id === id ? { ...p, status } : p));
    // API: productService.approveProduct(id) or rejectProduct(id)
    toast.success(`Product ${status === 'APPROVED' ? 'approved' : 'rejected'}.`);
  };

  const removeProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    // API: productService.removeProduct(id)
    toast.success('Product removed.');
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Manage Products</h1>
              <p>Review and approve crop listings on the marketplace</p>
            </div>
          </div>

          <div className="search-filters">
            <div className="search-box" style={{ flex: 1 }}>
              <Search size={16} className="search-box__icon" />
              <input className="form-input" placeholder="Search by product or farmer…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="form-select" style={{ width: 160 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
            <select className="form-select" style={{ width: 200 }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All Categories</option>
              {CROP_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th>Product</th><th>Category</th><th>Farmer</th><th>Price</th><th>Qty</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={7} className="table__empty">No products found.</td></tr>
                  ) : filtered.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div style={{ width: 32, height: 32, background: 'var(--color-primary-subtle)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', flexShrink: 0 }}><Wheat size={14} /></div>
                          <span style={{ fontWeight: 600 }}>{p.name}</span>
                        </div>
                      </td>
                      <td>{p.category}</td>
                      <td>{p.farmer}</td>
                      <td style={{ fontWeight: 600 }}>{formatCurrency(p.price)}/{p.unit}</td>
                      <td>{p.qty} {p.unit}</td>
                      <td><span className={`badge ${STATUS_MAP[p.status]}`}>{p.status}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          {p.status === 'PENDING' && <>
                            <button className="btn btn--primary btn--sm" onClick={() => updateStatus(p.id, 'APPROVED')}><CheckCircle size={13} /> Approve</button>
                            <button className="btn btn--danger btn--sm" onClick={() => updateStatus(p.id, 'REJECTED')}><XCircle size={13} /> Reject</button>
                          </>}
                          <button className="btn btn--ghost btn--sm btn--icon" onClick={() => removeProduct(p.id)} title="Remove"><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManageProducts;
