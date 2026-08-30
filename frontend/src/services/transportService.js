import api from './api';
import { buildQueryString } from '../utils/helpers';

/**
 * Farmer — request transport for a crop.
 */
export const requestTransport = async (data) => {
  const response = await api.post('/transport/requests', data);
  return response.data;
};

/**
 * Get all available transport requests (for transporter).
 */
export const getAvailableRequests = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/transport/requests/available${qs}`);
  return response.data;
};

/**
 * Transporter — accept a transport request.
 */
export const acceptRequest = async (id) => {
  const response = await api.post(`/transport/requests/${id}/accept`);
  return response.data;
};

/**
 * Transporter — reject a transport request.
 */
export const rejectRequest = async (id) => {
  const response = await api.post(`/transport/requests/${id}/reject`);
  return response.data;
};

/**
 * Get deliveries for the authenticated transporter.
 */
export const getMyDeliveries = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/transport/deliveries${qs}`);
  return response.data;
};

/**
 * Update delivery status.
 */
export const updateDeliveryStatus = async (id, status) => {
  const response = await api.patch(`/transport/deliveries/${id}/status`, { status });
  return response.data;
};

/**
 * Farmer — get their transport booking history.
 */
export const getMyTransportBookings = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/transport/bookings/my${qs}`);
  return response.data;
};

/**
 * Get transport dashboard stats.
 */
export const getTransportStats = async () => {
  const response = await api.get('/transport/stats');
  return response.data;
};
