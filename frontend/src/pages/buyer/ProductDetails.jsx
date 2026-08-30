import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Calendar, Star, ShoppingCart, Zap, ArrowLeft, Wheat } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const PRODUCTS = {
  1: { id: 1, name: 'Basmati Rice', category: 'Grains & Cereals', farmer: 'Gurpreet Singh', farmerPhone: '+91 98001 23456', location: 'Dehradun, Uttarakhand', qty: 300, unit: 'quintal', price: 3750, quality: 'Premium', rating: 4.9, harvest: '2026-10-01', desc: 'Aged Basmati rice from the foothills of Dehradun. Long grain, aromatic, and organically grown using traditional methods. Perfect for restaurants and bulk buyers.' },
  3: { id: 3, name: 'Cherry Tomato', category: 'Vegetables', farmer: 'GreenField Co.', farmerPhone: '+91 88001 23456', location: 'Nashik, Maharashtra', qty: 200, unit: 'kg', price: 45, quality: 'Premium', rating: 4.9, harvest: '2026-09-01', desc: 'Sun-ripened cherry tomatoes grown using drip irrigation. Consistent size and sweetness. Ideal for supermarkets and processing units.' },
};

const ProductDetails = () => {
  const { id } = useParams();
  const product = PRODUCTS[id] || {
    id, name: 'Product #' + id, category: 'General', farmer: 'Verified Farmer',
    farmerPhone: '+91 00000 00000', location: 'India', qty: 100, unit: 'kg',
    price: 1000, quality: 'Grade A', rating: 4.5, harvest: '2026-12-01',
    desc: 'Product details will be loaded from the backend API.',
  };

  const handleAddToCart = () => toast.success(`${product.name} added to cart!`);
  const handleBuyNow = () => toast('Redirecting to checkout… (Backend integration pending)', { icon: '🛒' });

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <Link to="/buyer/products" className="btn btn--ghost btn--sm" style={{ marginBottom: '1rem' }}>
            <ArrowLeft size={14} /> Back to Products
          </Link>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
            {/* Image */}
            <div className="card" style={{ overflow: 'hidden' }}>
              <div style={{ height: 320, background: 'linear-gradient(135deg, var(--color-primary-subtle), var(--color-primary-xlight))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                <Wheat size={80} />
              </div>
              <div className="card__body">
                <span className={`badge badge--success`}>{product.quality}</span>
              </div>
            </div>

            {/* Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{product.category}</p>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--color-gray-900)', margin: '0.25rem 0' }}>{product.name}</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{product.rating}</span>
                  <span style={{ color: 'var(--color-gray-400)', fontSize: '0.8rem' }}>· Verified Farmer</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                {[
                  ['Farmer', product.farmer],
                  ['Phone', product.farmerPhone],
                  ['Location', product.location],
                  ['Harvest Date', formatDate(product.harvest)],
                  ['Available Qty', `${product.qty} ${product.unit}`],
                  ['Quality', product.quality],
                ].map(([k, v]) => (
                  <div key={k} style={{ padding: '0.6rem', background: 'var(--color-gray-50)', borderRadius: 8 }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', fontWeight: 600, marginBottom: 2 }}>{k}</div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-gray-800)' }}>{v}</div>
                  </div>
                ))}
              </div>

              <div style={{ padding: '1rem', border: '2px solid var(--color-primary)', borderRadius: 12, background: 'var(--color-primary-subtle)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', marginBottom: 2 }}>Price per {product.unit}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-primary-dark)' }}>{formatCurrency(product.price)}</div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn--outline-primary btn--lg" style={{ flex: 1 }} onClick={handleAddToCart}>
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                <button className="btn btn--primary btn--lg" style={{ flex: 1 }} onClick={handleBuyNow}>
                  <Zap size={18} /> Buy Now
                </button>
              </div>

              <div className="card">
                <div className="card__body">
                  <h3 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Description</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.7 }}>{product.desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetails;
