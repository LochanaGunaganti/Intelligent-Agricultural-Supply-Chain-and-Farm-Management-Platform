import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Wheat, PlusCircle, ShoppingBag, Truck, Warehouse,
  TrendingUp, BrainCircuit, Users, Package, ClipboardList, BarChart2,
  LogOut, ChevronLeft, ChevronRight, User, Menu, X, Leaf
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';

const farmerLinks = [
  { to: '/farmer/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/farmer/crops', icon: Wheat, label: 'My Crops' },
  { to: '/farmer/crops/add', icon: PlusCircle, label: 'Add Crop' },
  { to: '/farmer/orders', icon: ShoppingBag, label: 'Orders' },
  { to: '/farmer/transport', icon: Truck, label: 'Transport' },
  { to: '/farmer/warehouse', icon: Warehouse, label: 'Warehouse' },
  { to: '/farmer/market-prices', icon: TrendingUp, label: 'Market Prices' },
  { to: '/farmer/predictions', icon: BrainCircuit, label: 'AI Predictions' },
];

const buyerLinks = [
  { to: '/buyer/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/buyer/products', icon: Package, label: 'Browse Products' },
  { to: '/buyer/cart', icon: ShoppingBag, label: 'Cart' },
  { to: '/buyer/orders', icon: ClipboardList, label: 'My Orders' },
];

const transporterLinks = [
  { to: '/transporter/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transporter/requests', icon: ClipboardList, label: 'Available Requests' },
  { to: '/transporter/deliveries', icon: Truck, label: 'My Deliveries' },
];

const warehouseLinks = [
  { to: '/warehouse/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/warehouse/inventory', icon: Package, label: 'Inventory' },
  { to: '/warehouse/bookings', icon: ClipboardList, label: 'Booking Requests' },
];

const adminLinks = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/users', icon: Users, label: 'Manage Users' },
  { to: '/admin/products', icon: Package, label: 'Manage Products' },
  { to: '/admin/orders', icon: ShoppingBag, label: 'Manage Orders' },
  { to: '/admin/reports', icon: BarChart2, label: 'Reports' },
];

const ROLE_LINKS = {
  [ROLES.FARMER]: farmerLinks,
  [ROLES.BUYER]: buyerLinks,
  [ROLES.TRANSPORTER]: transporterLinks,
  [ROLES.WAREHOUSE_OWNER]: warehouseLinks,
  [ROLES.ADMIN]: adminLinks,
};

const ROLE_LABELS = {
  [ROLES.FARMER]: 'Farmer',
  [ROLES.BUYER]: 'Buyer',
  [ROLES.TRANSPORTER]: 'Transporter',
  [ROLES.WAREHOUSE_OWNER]: 'Warehouse',
  [ROLES.ADMIN]: 'Admin',
};

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, userRole, logout } = useAuth();
  const navigate = useNavigate();

  const links = ROLE_LINKS[userRole] || [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const sidebarContent = (
    <div className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      {/* Header */}
      <div className="sidebar__header">
        <div className="sidebar__brand">
          <div className="sidebar__brand-icon"><Leaf size={18} /></div>
          {!collapsed && <span className="sidebar__brand-text">AgriChain</span>}
        </div>
        <button
          className="sidebar__collapse-btn"
          onClick={() => setCollapsed((p) => !p)}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* User info */}
      <div className="sidebar__user">
        <div className="sidebar__avatar">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
        {!collapsed && (
          <div className="sidebar__user-info">
            <p className="sidebar__user-name">{user?.name}</p>
            <span className="sidebar__user-role">{ROLE_LABELS[userRole]}</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="sidebar__link-icon" />
            {!collapsed && <span className="sidebar__link-label">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar__footer">
        <NavLink
          to={`/${userRole?.toLowerCase()}/profile`}
          className="sidebar__link"
          title={collapsed ? 'Profile' : undefined}
        >
          <User size={18} className="sidebar__link-icon" />
          {!collapsed && <span className="sidebar__link-label">Profile</span>}
        </NavLink>
        <button className="sidebar__link sidebar__link--logout" onClick={handleLogout} title={collapsed ? 'Logout' : undefined}>
          <LogOut size={18} className="sidebar__link-icon" />
          {!collapsed && <span className="sidebar__link-label">Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button className="sidebar__mobile-toggle" onClick={() => setMobileOpen(true)}>
        <Menu size={20} />
      </button>

      {/* Desktop sidebar */}
      <div className="sidebar__desktop">{sidebarContent}</div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="sidebar__overlay" onClick={() => setMobileOpen(false)}>
          <div className="sidebar__drawer" onClick={(e) => e.stopPropagation()}>
            <button className="sidebar__drawer-close" onClick={() => setMobileOpen(false)}>
              <X size={20} />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
