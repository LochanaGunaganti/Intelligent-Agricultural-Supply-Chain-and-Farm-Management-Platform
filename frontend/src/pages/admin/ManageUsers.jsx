import React, { useState } from 'react';
import { Search, Eye, UserCheck, UserX } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { formatDate, getInitials } from '../../utils/helpers';
import { ROLES } from '../../utils/constants';
import toast from 'react-hot-toast';

const USERS = [
  { id: 1, name: 'Gurpreet Singh', email: 'gurpreet@example.com', phone: '+91 98001 23456', role: 'FARMER', status: 'ACTIVE', joined: '2026-03-15' },
  { id: 2, name: 'Vikram Traders', email: 'vikram@traders.com', phone: '+91 88001 23456', role: 'BUYER', status: 'ACTIVE', joined: '2026-04-02' },
  { id: 3, name: 'Ram Logistics', email: 'ram@logistics.com', phone: '+91 77001 23456', role: 'TRANSPORTER', status: 'ACTIVE', joined: '2026-04-10' },
  { id: 4, name: 'Cold Storage PVT', email: 'cold@storage.in', phone: '+91 66001 23456', role: 'WAREHOUSE_OWNER', status: 'ACTIVE', joined: '2026-05-01' },
  { id: 5, name: 'Ramesh Kumar', email: 'ramesh@example.com', phone: '+91 55001 23456', role: 'FARMER', status: 'INACTIVE', joined: '2026-02-20' },
  { id: 6, name: 'FreshMart Pvt Ltd', email: 'freshmart@example.com', phone: '+91 44001 23456', role: 'BUYER', status: 'ACTIVE', joined: '2026-05-20' },
];

const ROLE_LABELS = { FARMER: 'Farmer', BUYER: 'Buyer', TRANSPORTER: 'Transporter', WAREHOUSE_OWNER: 'Warehouse', ADMIN: 'Admin' };
const ROLE_COLORS = { FARMER: '#dcfce7', BUYER: '#dbeafe', TRANSPORTER: '#fef3c7', WAREHOUSE_OWNER: '#ede9fe', ADMIN: '#fce7f3' };
const ROLE_TEXT = { FARMER: '#15803d', BUYER: '#1d4ed8', TRANSPORTER: '#92400e', WAREHOUSE_OWNER: '#5b21b6', ADMIN: '#be185d' };

const ManageUsers = () => {
  const [users, setUsers] = useState(USERS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = users.filter((u) => {
    const ms = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const mr = !roleFilter || u.role === roleFilter;
    return ms && mr;
  });

  const toggleStatus = (id) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: u.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' } : u));
    // API: adminService.toggleUserStatus(id)
    toast.success('User status updated.');
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <div className="page-header__left">
              <h1>Manage Users</h1>
              <p>View and manage all registered platform users</p>
            </div>
          </div>

          <div className="search-filters">
            <div className="search-box" style={{ flex: 1 }}>
              <Search size={16} className="search-box__icon" />
              <input className="form-input" placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="form-select" style={{ width: 180 }} value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
              <option value="">All Roles</option>
              {Object.entries(ROLE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>

          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th>User</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={7} className="table__empty">No users found.</td></tr>
                  ) : filtered.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div style={{ width: 34, height: 34, background: ROLE_COLORS[u.role], color: ROLE_TEXT[u.role], borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.75rem', flexShrink: 0 }}>
                            {getInitials(u.name)}
                          </div>
                          <span style={{ fontWeight: 600 }}>{u.name}</span>
                        </div>
                      </td>
                      <td style={{ color: 'var(--color-gray-600)' }}>{u.email}</td>
                      <td style={{ color: 'var(--color-gray-600)' }}>{u.phone}</td>
                      <td>
                        <span style={{ background: ROLE_COLORS[u.role], color: ROLE_TEXT[u.role], padding: '0.2rem 0.6rem', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600 }}>
                          {ROLE_LABELS[u.role]}
                        </span>
                      </td>
                      <td><span className={`badge ${u.status === 'ACTIVE' ? 'badge--active' : 'badge--inactive'}`}>{u.status}</span></td>
                      <td>{formatDate(u.joined)}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button className="btn btn--ghost btn--sm" onClick={() => setSelected(u)}><Eye size={13} /></button>
                          <button className={`btn btn--sm ${u.status === 'ACTIVE' ? 'btn--danger' : 'btn--primary'}`} onClick={() => toggleStatus(u.id)}>
                            {u.status === 'ACTIVE' ? <><UserX size={13} /> Deactivate</> : <><UserCheck size={13} /> Activate</>}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {selected && (
            <div className="modal-overlay" onClick={() => setSelected(null)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header"><span className="modal__title">User Details</span><button className="modal__close" onClick={() => setSelected(null)}>✕</button></div>
                <div className="modal__body">
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
                    <div style={{ width: 52, height: 52, background: ROLE_COLORS[selected.role], color: ROLE_TEXT[selected.role], borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1rem' }}>{getInitials(selected.name)}</div>
                    <div><div style={{ fontWeight: 700, fontSize: '1.125rem' }}>{selected.name}</div><div style={{ fontSize: '0.8rem', color: 'var(--color-gray-400)' }}>{ROLE_LABELS[selected.role]}</div></div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    {[['Email', selected.email], ['Phone', selected.phone], ['Role', ROLE_LABELS[selected.role]], ['Status', selected.status], ['Joined', formatDate(selected.joined)]].map(([k, v]) => (
                      <div key={k}><div style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', marginBottom: 2 }}>{k}</div><div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{v}</div></div>
                    ))}
                  </div>
                </div>
                <div className="modal__footer">
                  <button className="btn btn--ghost" onClick={() => setSelected(null)}>Close</button>
                  <button className={`btn ${selected.status === 'ACTIVE' ? 'btn--danger' : 'btn--primary'}`} onClick={() => { toggleStatus(selected.id); setSelected(null); }}>
                    {selected.status === 'ACTIVE' ? 'Deactivate User' : 'Activate User'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ManageUsers;
