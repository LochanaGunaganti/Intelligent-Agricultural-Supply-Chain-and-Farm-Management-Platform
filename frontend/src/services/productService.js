import api from './api';
import { buildQueryString } from '../utils/helpers';

/**
 * Browse all available products (crops listed for sale).
 */
export const getProducts = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/products${qs}`);
  return response.data;
};

/**
 * Get a single product by ID.
 */
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

/**
 * Get product categories with counts.
 */
export const getProductCategories = async () => {
  const response = await api.get('/products/categories');
  return response.data;
};

/**
 * Get featured / recommended products.
 */
export const getFeaturedProducts = async () => {
  const response = await api.get('/products/featured');
  return response.data;
};

/**
 * Search products by keyword.
 */
export const searchProducts = async (query) => {
  const response = await api.get(`/products/search?q=${encodeURIComponent(query)}`);
  return response.data;
};

/**
 * Admin — approve a product listing.
 */
export const approveProduct = async (id) => {
  const response = await api.post(`/products/${id}/approve`);
  return response.data;
};

/**
 * Admin — reject a product listing.
 */
export const rejectProduct = async (id, reason) => {
  const response = await api.post(`/products/${id}/reject`, { reason });
  return response.data;
};

/**
 * Admin — remove a product listing.
 */
export const removeProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
