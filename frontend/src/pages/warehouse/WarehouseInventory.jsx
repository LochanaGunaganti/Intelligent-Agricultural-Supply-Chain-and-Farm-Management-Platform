import React, { useState } from 'react';
import { Search, Package } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatDate } from '../../utils/helpers';

const INVENTORY = [
  { id: 1, crop: 'Wheat', farmer: 'Gurpreet Singh', qty: 800, unit: 'kg', start: '2026-08-01', end: '2026-09-01', status: 'ACTIVE', slot: 'A-12' },
  { id: 2, crop: 'Onion', farmer: 'Patil Farms', qty: 500, unit: 'kg', start: '2026-08-10', end: '2026-09-15', status: 'ACTIVE', slot: 'B-05' },
  { id: 3, crop: 'Basmati Rice', farmer: 'Gurpreet Singh', qty: 300, unit: 'quintal', start: '2026-07-20', end: '2026-08-20', status: 'RELEASED', slot: 'A-08' },
  { id: 4, crop: 'Tomato', farmer: 'GreenField Co.', qty: 150, unit: 'kg', start: '2026-08-25', end: '2026-09-10', status: 'ACTIVE', slot: 'C-02' },
  { id: 5, crop: 'Potato', farmer: 'Ramesh Sharma', qty: 600, unit: 'kg', start: '2026-08-15', end: '2026-09-30', status: 'ACTIVE', slot: 'B-11' },
];

const STATUS_MAP = {
  ACTIVE: 'badge--active',
  RELEASED: 'badge--delivered',
  PENDING: 'badge--pending',
};

const WarehouseInventory = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = INVENTORY.filter((i) => {
    const ms = i.crop.toLowerCase().includes(search.toLowerCase()) || i.farmer.toLowerCase().includes(search.toLowerCase()) || i.slot.toLowerCase().includes(search.toLowerCase());
    const mf = !statusFilter || i.status === statusFilter;
    return ms && mf;
  });

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Warehouse Inventory</h1>
              <p>Track all crops currently in your storage facility</p>
            </div>
          </div>

          <div className="search-filters">
            <div className="search-box" style={{ flex: 1 }}>
              <Search size={16} className="search-box__icon" />
              <input className="form-input" placeholder="Search by crop, farmer, or slot…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="form-select" style={{ width: 160 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="RELEASED">Released</option>
              <option value="PENDING">Pending</option>
            </select>
          </div>

          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr><th>Slot</th><th>Crop</th><th>Farmer</th><th>Quantity</th><th>Storage Start</th><th>Expected Release</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={7} className="table__empty">No inventory items found.</td></tr>
                  ) : filtered.map((i) => (
                    <tr key={i.id}>
                      <td style={{ fontWeight: 700, color: 'var(--color-primary-dark)' }}>{i.slot}</td>
                      <td style={{ fontWeight: 600 }}>{i.crop}</td>
                      <td>{i.farmer}</td>
                      <td>{i.qty} {i.unit}</td>
                      <td>{formatDate(i.start)}</td>
                      <td>{formatDate(i.end)}</td>
                      <td><span className={`badge ${STATUS_MAP[i.status]}`}>{i.status}</span></td>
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

export default WarehouseInventory;
