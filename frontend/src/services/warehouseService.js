import api from './api';
import { buildQueryString } from '../utils/helpers';

/**
 * Farmer — book warehouse storage.
 */
export const bookWarehouse = async (data) => {
  const response = await api.post('/warehouse/bookings', data);
  return response.data;
};

/**
 * Get all warehouses (for farmer browsing).
 */
export const getWarehouses = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/warehouses${qs}`);
  return response.data;
};

/**
 * Get a warehouse by ID.
 */
export const getWarehouseById = async (id) => {
  const response = await api.get(`/warehouses/${id}`);
  return response.data;
};

/**
 * Warehouse owner — get incoming booking requests.
 */
export const getBookingRequests = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/warehouse/bookings/requests${qs}`);
  return response.data;
};

/**
 * Warehouse owner — accept a booking request.
 */
export const acceptBooking = async (id) => {
  const response = await api.post(`/warehouse/bookings/${id}/accept`);
  return response.data;
};

/**
 * Warehouse owner — reject a booking request.
 */
export const rejectBooking = async (id, reason) => {
  const response = await api.post(`/warehouse/bookings/${id}/reject`, { reason });
  return response.data;
};

/**
 * Get current inventory for the warehouse owner.
 */
export const getWarehouseInventory = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/warehouse/inventory${qs}`);
  return response.data;
};

/**
 * Get warehouse dashboard stats.
 */
export const getWarehouseStats = async () => {
  const response = await api.get('/warehouse/stats');
  return response.data;
};

/**
 * Farmer — get their warehouse booking history.
 */
export const getMyWarehouseBookings = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/warehouse/bookings/my${qs}`);
  return response.data;
};
