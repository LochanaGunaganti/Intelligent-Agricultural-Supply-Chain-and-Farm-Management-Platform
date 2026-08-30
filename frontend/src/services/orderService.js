import api from './api';
import { buildQueryString } from '../utils/helpers';

/**
 * Place a new order (buyer).
 */
export const placeOrder = async (orderData) => {
  const response = await api.post('/orders', orderData);
  return response.data;
};

/**
 * Get orders for the authenticated user.
 */
export const getMyOrders = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/orders/my${qs}`);
  return response.data;
};

/**
 * Get a single order by ID.
 */
export const getOrderById = async (id) => {
  const response = await api.get(`/orders/${id}`);
  return response.data;
};

/**
 * Farmer — get incoming orders for their crops.
 */
export const getIncomingOrders = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/orders/incoming${qs}`);
  return response.data;
};

/**
 * Update order status (farmer confirm/cancel, etc.).
 */
export const updateOrderStatus = async (id, status) => {
  const response = await api.patch(`/orders/${id}/status`, { status });
  return response.data;
};

/**
 * Cancel an order.
 */
export const cancelOrder = async (id) => {
  const response = await api.post(`/orders/${id}/cancel`);
  return response.data;
};

/**
 * Admin — get all orders.
 */
export const getAllOrders = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/orders${qs}`);
  return response.data;
};

/**
 * Get order statistics (for dashboard).
 */
export const getOrderStats = async () => {
  const response = await api.get('/orders/stats');
  return response.data;
};
