import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Loader from './components/common/Loader';
import { ROLES } from './utils/constants';

// ── Public pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

// ── Farmer pages
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import MyCrops from './pages/farmer/MyCrops';
import AddCrop from './pages/farmer/AddCrop';
import FarmerOrders from './pages/farmer/MyOrders';
import TransportBooking from './pages/farmer/TransportBooking';
import WarehouseBooking from './pages/farmer/WarehouseBooking';
import MarketPrices from './pages/farmer/MarketPrices';
import Predictions from './pages/farmer/Predictions';

// ── Buyer pages
import BuyerDashboard from './pages/buyer/BuyerDashboard';
import BrowseProducts from './pages/buyer/BrowseProducts';
import ProductDetails from './pages/buyer/ProductDetails';
import Cart from './pages/buyer/Cart';
import BuyerOrders from './pages/buyer/MyOrders';

// ── Transporter pages
import TransporterDashboard from './pages/transporter/TransporterDashboard';
import AvailableRequests from './pages/transporter/AvailableRequests';
import MyDeliveries from './pages/transporter/MyDeliveries';

// ── Warehouse pages
import WarehouseDashboard from './pages/warehouse/WarehouseDashboard';
import WarehouseInventory from './pages/warehouse/WarehouseInventory';
import BookingRequests from './pages/warehouse/BookingRequests';

// ── Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageProducts from './pages/admin/ManageProducts';
import ManageOrders from './pages/admin/ManageOrders';
import Reports from './pages/admin/Reports';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: { fontSize: '0.875rem', borderRadius: '10px', fontFamily: 'Inter, sans-serif' },
            success: { iconTheme: { primary: '#16a34a', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
        <Suspense fallback={<Loader fullPage text="Loading…" />}>
          <Routes>
            {/* ── Public Routes ─────────────────────────────── */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* ── Farmer Routes ─────────────────────────────── */}
            <Route path="/farmer/dashboard" element={
              <ProtectedRoute allowedRoles={[ROLES.FARMER]}><FarmerDashboard /></ProtectedRoute>
            } />
            <Route path="/farmer/crops" element={
              <ProtectedRoute allowedRoles={[ROLES.FARMER]}><MyCrops /></ProtectedRoute>
            } />
            <Route path="/farmer/crops/add" element={
              <ProtectedRoute allowedRoles={[ROLES.FARMER]}><AddCrop /></ProtectedRoute>
            } />
            <Route path="/farmer/orders" element={
              <ProtectedRoute allowedRoles={[ROLES.FARMER]}><FarmerOrders /></ProtectedRoute>
            } />
            <Route path="/farmer/transport" element={
              <ProtectedRoute allowedRoles={[ROLES.FARMER]}><TransportBooking /></ProtectedRoute>
            } />
            <Route path="/farmer/warehouse" element={
              <ProtectedRoute allowedRoles={[ROLES.FARMER]}><WarehouseBooking /></ProtectedRoute>
            } />
            <Route path="/farmer/market-prices" element={
              <ProtectedRoute allowedRoles={[ROLES.FARMER]}><MarketPrices /></ProtectedRoute>
            } />
            <Route path="/farmer/predictions" element={
              <ProtectedRoute allowedRoles={[ROLES.FARMER]}><Predictions /></ProtectedRoute>
            } />

            {/* ── Buyer Routes ───────────────────────────────── */}
            <Route path="/buyer/dashboard" element={
              <ProtectedRoute allowedRoles={[ROLES.BUYER]}><BuyerDashboard /></ProtectedRoute>
            } />
            <Route path="/buyer/products" element={
              <ProtectedRoute allowedRoles={[ROLES.BUYER]}><BrowseProducts /></ProtectedRoute>
            } />
            <Route path="/buyer/products/:id" element={
              <ProtectedRoute allowedRoles={[ROLES.BUYER]}><ProductDetails /></ProtectedRoute>
            } />
            <Route path="/buyer/cart" element={
              <ProtectedRoute allowedRoles={[ROLES.BUYER]}><Cart /></ProtectedRoute>
            } />
            <Route path="/buyer/orders" element={
              <ProtectedRoute allowedRoles={[ROLES.BUYER]}><BuyerOrders /></ProtectedRoute>
            } />

            {/* ── Transporter Routes ────────────────────────── */}
            <Route path="/transporter/dashboard" element={
              <ProtectedRoute allowedRoles={[ROLES.TRANSPORTER]}><TransporterDashboard /></ProtectedRoute>
            } />
            <Route path="/transporter/requests" element={
              <ProtectedRoute allowedRoles={[ROLES.TRANSPORTER]}><AvailableRequests /></ProtectedRoute>
            } />
            <Route path="/transporter/deliveries" element={
              <ProtectedRoute allowedRoles={[ROLES.TRANSPORTER]}><MyDeliveries /></ProtectedRoute>
            } />

            {/* ── Warehouse Routes ──────────────────────────── */}
            <Route path="/warehouse/dashboard" element={
              <ProtectedRoute allowedRoles={[ROLES.WAREHOUSE_OWNER]}><WarehouseDashboard /></ProtectedRoute>
            } />
            <Route path="/warehouse/inventory" element={
              <ProtectedRoute allowedRoles={[ROLES.WAREHOUSE_OWNER]}><WarehouseInventory /></ProtectedRoute>
            } />
            <Route path="/warehouse/bookings" element={
              <ProtectedRoute allowedRoles={[ROLES.WAREHOUSE_OWNER]}><BookingRequests /></ProtectedRoute>
            } />

            {/* ── Admin Routes ──────────────────────────────── */}
            <Route path="/admin/dashboard" element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><AdminDashboard /></ProtectedRoute>
            } />
            <Route path="/admin/users" element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><ManageUsers /></ProtectedRoute>
            } />
            <Route path="/admin/products" element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><ManageProducts /></ProtectedRoute>
            } />
            <Route path="/admin/orders" element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><ManageOrders /></ProtectedRoute>
            } />
            <Route path="/admin/reports" element={
              <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><Reports /></ProtectedRoute>
            } />

            {/* ── Fallback ───────────────────────────────────── */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
