import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Wheat } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency } from '../../utils/helpers';
import toast from 'react-hot-toast';

const INITIAL_CART = [
  { id: 1, name: 'Basmati Rice', farmer: 'Gurpreet Singh', unit: 'quintal', price: 3750, cartQty: 2 },
  { id: 3, name: 'Cherry Tomato', farmer: 'GreenField Co.', unit: 'kg', price: 45, cartQty: 50 },
];

const Cart = () => {
  const [items, setItems] = useState(INITIAL_CART);

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, cartQty: Math.max(1, item.cartQty + delta) } : item
      )
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success('Item removed from cart.');
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.cartQty, 0);
  const delivery = 250;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;

  const handleCheckout = () => {
    toast('Checkout initiated. Payment gateway integration coming soon.', { icon: '💳', duration: 4000 });
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>My Cart</h1>
              <p>{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
            </div>
            <div className="page-header__right">
              <Link to="/buyer/products" className="btn btn--ghost">Continue Shopping</Link>
            </div>
          </div>

          {items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon"><ShoppingBag size={52} /></div>
              <p className="empty-state__title">Your cart is empty</p>
              <p className="empty-state__sub">Browse our marketplace and add fresh produce to your cart.</p>
              <Link to="/buyer/products" className="btn btn--primary">Browse Products</Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
              {/* Cart items */}
              <div className="card">
                {items.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item__image"><Wheat size={28} /></div>
                    <div className="cart-item__info">
                      <div className="cart-item__name">{item.name}</div>
                      <div className="cart-item__meta">{item.farmer} · {formatCurrency(item.price)}/{item.unit}</div>
                    </div>
                    <div className="cart-qty">
                      <button className="cart-qty__btn" onClick={() => updateQty(item.id, -1)}><Minus size={12} /></button>
                      <span className="cart-qty__val">{item.cartQty}</span>
                      <button className="cart-qty__btn" onClick={() => updateQty(item.id, 1)}><Plus size={12} /></button>
                    </div>
                    <div style={{ minWidth: 90, textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, color: 'var(--color-gray-900)' }}>{formatCurrency(item.price * item.cartQty)}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)' }}>{item.cartQty} {item.unit}</div>
                    </div>
                    <button className="btn btn--danger btn--icon btn--sm" onClick={() => removeItem(item.id)} title="Remove"><Trash2 size={14} /></button>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div>
                <div className="cart-summary">
                  <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>Order Summary</h3>
                  <div className="cart-summary__row"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                  <div className="cart-summary__row"><span>Delivery</span><span>{formatCurrency(delivery)}</span></div>
                  <div className="cart-summary__row"><span>GST (5%)</span><span>{formatCurrency(tax)}</span></div>
                  <div className="cart-summary__row cart-summary__row--total"><span>Total</span><span>{formatCurrency(total)}</span></div>
                  <button className="btn btn--primary btn--full btn--lg" style={{ marginTop: '1rem' }} onClick={handleCheckout}>
                    Proceed to Checkout <ArrowRight size={16} />
                  </button>
                  <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--color-gray-400)', marginTop: '0.75rem' }}>🔒 Secure checkout · Payment gateway coming soon</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Cart;
