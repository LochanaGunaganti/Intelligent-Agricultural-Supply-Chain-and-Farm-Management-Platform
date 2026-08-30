import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Wheat, MapPin, ShoppingCart, Eye, Star } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { CROP_CATEGORIES, QUALITY_GRADES } from '../../utils/constants';
import { formatCurrency } from '../../utils/helpers';
import toast from 'react-hot-toast';

const PRODUCTS = [
  { id: 1, name: 'Basmati Rice', category: 'Grains & Cereals', farmer: 'Gurpreet Singh', location: 'Dehradun, UK', qty: 300, unit: 'quintal', price: 3750, quality: 'Premium', rating: 4.9, harvest: '2026-10-01' },
  { id: 2, name: 'Organic Wheat', category: 'Grains & Cereals', farmer: 'Amarjeet Farm', location: 'Ludhiana, Punjab', qty: 500, unit: 'quintal', price: 2700, quality: 'Grade A', rating: 4.7, harvest: '2026-09-15' },
  { id: 3, name: 'Cherry Tomato', category: 'Vegetables', farmer: 'GreenField Co.', location: 'Nashik, MH', qty: 200, unit: 'kg', price: 45, quality: 'Premium', rating: 4.9, harvest: '2026-09-01' },
  { id: 4, name: 'Red Onion', category: 'Vegetables', farmer: 'Patil Farms', location: 'Nashik, MH', qty: 1000, unit: 'kg', price: 22, quality: 'Grade B', rating: 4.5, harvest: '2026-08-20' },
  { id: 5, name: 'Toor Dal', category: 'Pulses & Legumes', farmer: 'Ramesh Kumar', location: 'Gulbarga, KA', qty: 150, unit: 'quintal', price: 7200, quality: 'Grade A', rating: 4.6, harvest: '2026-11-10' },
  { id: 6, name: 'Cotton', category: 'Cotton & Fiber', farmer: 'Srinivas Rao', location: 'Guntur, AP', qty: 100, unit: 'quintal', price: 6280, quality: 'Grade A', rating: 4.4, harvest: '2026-11-20' },
  { id: 7, name: 'Maize', category: 'Grains & Cereals', farmer: 'Devraj Farms', location: 'Davangere, KA', qty: 800, unit: 'quintal', price: 1980, quality: 'Grade B', rating: 4.3, harvest: '2026-10-15' },
  { id: 8, name: 'Chilly (Dry)', category: 'Spices & Herbs', farmer: 'Naidu Farms', location: 'Guntur, AP', qty: 50, unit: 'quintal', price: 18500, quality: 'Premium', rating: 4.8, harvest: '2026-10-30' },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const BrowseProducts = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [quality, setQuality] = useState('');
  const [sort, setSort] = useState('newest');
  const [cart, setCart] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => {
      if (prev.find((p) => p.id === product.id)) {
        toast('Already in cart!', { icon: '🛒' });
        return prev;
      }
      toast.success(`${product.name} added to cart!`);
      return [...prev, { ...product, cartQty: 1 }];
    });
  };

  const filtered = PRODUCTS
    .filter((p) => {
      const ms = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.farmer.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase());
      const mc = !category || p.category === category;
      const mq = !quality || p.quality === quality;
      return ms && mc && mq;
    })
    .sort((a, b) => {
      if (sort === 'price_asc') return a.price - b.price;
      if (sort === 'price_desc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return b.id - a.id;
    });

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Browse Products</h1>
              <p>Fresh produce directly from verified Indian farmers</p>
            </div>
            <div className="page-header__right">
              <Link to="/buyer/cart" className="btn btn--primary" style={{ position: 'relative' }}>
                <ShoppingCart size={16} /> Cart {cart.length > 0 && <span style={{ background: '#ef4444', color: '#fff', borderRadius: '50%', width: 18, height: 18, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700, marginLeft: 2 }}>{cart.length}</span>}
              </Link>
            </div>
          </div>

          {/* Filters */}
          <div className="search-filters">
            <div className="search-box" style={{ flex: 1 }}>
              <Search size={16} className="search-box__icon" />
              <input className="form-input" placeholder="Search crops, farmers, locations…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="form-select" style={{ width: 180 }} value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All Categories</option>
              {CROP_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="form-select" style={{ width: 150 }} value={quality} onChange={(e) => setQuality(e.target.value)}>
              <option value="">All Quality</option>
              {QUALITY_GRADES.map((q) => <option key={q} value={q}>{q}</option>)}
            </select>
            <select className="form-select" style={{ width: 180 }} value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--color-gray-400)', marginBottom: '1rem' }}>
            Showing {filtered.length} products
          </p>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon"><Wheat size={52} /></div>
              <p className="empty-state__title">No products found</p>
              <p className="empty-state__sub">Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((p) => (
                <div key={p.id} className="product-card">
                  <div className="product-card__image-placeholder">
                    <Wheat size={40} />
                  </div>
                  <div className="product-card__body">
                    <p className="product-card__category">{p.category}</p>
                    <p className="product-card__name">{p.name}</p>
                    <div className="product-card__meta">
                      <span>👨‍🌾 {p.farmer}</span>
                      <span><MapPin size={11} /> {p.location}</span>
                      <span>📦 {p.qty} {p.unit} available</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Star size={11} fill="#f59e0b" color="#f59e0b" /> {p.rating} · {p.quality}
                      </span>
                    </div>
                    <div className="product-card__footer">
                      <div>
                        <span className="product-card__price">₹{p.price}</span>
                        <span className="product-card__price-unit">/{p.unit}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <Link to={`/buyer/products/${p.id}`} className="btn btn--ghost btn--sm"><Eye size={13} /></Link>
                        <button className="btn btn--primary btn--sm" onClick={() => addToCart(p)}><ShoppingCart size={13} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default BrowseProducts;
