import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Search } from 'lucide-react';
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, BarChart, Bar
} from 'recharts';
import Sidebar from '../../components/common/Sidebar';
import { formatCurrency, percentageChange } from '../../utils/helpers';

const MARKET_DATA = [
  { crop: 'Wheat', price: 2620, prev: 2480, market: 'Ludhiana', unit: 'quintal', trend: 'up' },
  { crop: 'Rice (Basmati)', price: 3750, prev: 3900, market: 'Dehradun', unit: 'quintal', trend: 'down' },
  { crop: 'Tomato', price: 32, prev: 24, market: 'Nashik', unit: 'kg', trend: 'up' },
  { crop: 'Onion', price: 22, prev: 25, market: 'Nashik', unit: 'kg', trend: 'down' },
  { crop: 'Cotton', price: 6280, prev: 6100, market: 'Guntur', unit: 'quintal', trend: 'up' },
  { crop: 'Soybean', price: 4500, prev: 4350, market: 'Indore', unit: 'quintal', trend: 'up' },
  { crop: 'Potato', price: 14, prev: 18, market: 'Agra', unit: 'kg', trend: 'down' },
  { crop: 'Maize', price: 1980, prev: 1860, market: 'Davangere', unit: 'quintal', trend: 'up' },
];

const HISTORY_DATA = {
  Wheat: [
    { date: 'Feb', price: 2300 }, { date: 'Mar', price: 2380 }, { date: 'Apr', price: 2420 },
    { date: 'May', price: 2480 }, { date: 'Jun', price: 2510 }, { date: 'Jul', price: 2550 },
    { date: 'Aug', price: 2620 },
  ],
  Tomato: [
    { date: 'Feb', price: 18 }, { date: 'Mar', price: 22 }, { date: 'Apr', price: 28 },
    { date: 'May', price: 20 }, { date: 'Jun', price: 25 }, { date: 'Jul', price: 24 },
    { date: 'Aug', price: 32 },
  ],
};

const COMPARE_DATA = [
  { market: 'Delhi', wheat: 2680, rice: 3800, tomato: 34 },
  { market: 'Mumbai', wheat: 2720, rice: 3850, tomato: 38 },
  { market: 'Kolkata', wheat: 2580, rice: 3650, tomato: 29 },
  { market: 'Hyderabad', wheat: 2600, rice: 3700, tomato: 31 },
  { market: 'Chennai', wheat: 2640, rice: 3780, tomato: 35 },
];

const MarketPrices = () => {
  const [search, setSearch] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('Wheat');

  const filtered = MARKET_DATA.filter((m) =>
    m.crop.toLowerCase().includes(search.toLowerCase()) ||
    m.market.toLowerCase().includes(search.toLowerCase())
  );

  const history = HISTORY_DATA[selectedCrop] || HISTORY_DATA['Wheat'];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Market Prices</h1>
              <p>Live crop prices across major markets in India</p>
            </div>
          </div>

          {/* Search */}
          <div className="search-filters" style={{ marginBottom: '1.5rem' }}>
            <div className="search-box" style={{ flex: 1, maxWidth: 360 }}>
              <Search size={16} className="search-box__icon" />
              <input className="form-input" placeholder="Search crop or market…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>

          {/* Price Table */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="card__header"><span className="card__title">Current Prices</span><span style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)' }}>Updated: Today, 10:00 AM</span></div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr><th>Crop</th><th>Market</th><th>Current Price</th><th>Previous Price</th><th>Change</th><th>Trend</th></tr>
                </thead>
                <tbody>
                  {filtered.map((m) => {
                    const change = percentageChange(m.price, m.prev);
                    const isUp = m.trend === 'up';
                    return (
                      <tr key={m.crop} style={{ cursor: 'pointer' }} onClick={() => setSelectedCrop(m.crop)}>
                        <td style={{ fontWeight: 600 }}>{m.crop}</td>
                        <td>{m.market}</td>
                        <td style={{ fontWeight: 700, color: 'var(--color-gray-900)' }}>₹{m.price}/{m.unit}</td>
                        <td style={{ color: 'var(--color-gray-500)' }}>₹{m.prev}/{m.unit}</td>
                        <td style={{ fontWeight: 600, color: isUp ? 'var(--color-success)' : 'var(--color-danger)' }}>
                          {isUp ? '+' : ''}{change}%
                        </td>
                        <td>{isUp ? <TrendingUp size={18} color="var(--color-success)" /> : <TrendingDown size={18} color="var(--color-danger)" />}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="charts-grid">
            {/* Price History */}
            <div className="card">
              <div className="card__header">
                <span className="card__title">Price History — {selectedCrop}</span>
                <select className="form-select" style={{ width: 140 }} value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)}>
                  {Object.keys(HISTORY_DATA).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={history}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
                    <Tooltip formatter={(v) => `₹${v}`} />
                    <Line type="monotone" dataKey="price" name="Price" stroke="#16a34a" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Market Comparison */}
            <div className="card">
              <div className="card__header"><span className="card__title">Market Comparison (Wheat)</span></div>
              <div className="card__body">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={COMPARE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="market" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}`} />
                    <Tooltip formatter={(v) => `₹${v}`} />
                    <Bar dataKey="wheat" name="Wheat ₹/q" fill="#16a34a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MarketPrices;
