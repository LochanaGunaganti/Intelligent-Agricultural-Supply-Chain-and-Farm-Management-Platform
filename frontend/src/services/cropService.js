import api from './api';
import { buildQueryString } from '../utils/helpers';

/**
 * Get all crops for the authenticated farmer.
 */
export const getMyCrops = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/crops/my${qs}`);
  return response.data;
};

/**
 * Get a single crop by ID.
 */
export const getCropById = async (id) => {
  const response = await api.get(`/crops/${id}`);
  return response.data;
};

/**
 * Create a new crop listing.
 */
export const createCrop = async (cropData) => {
  const response = await api.post('/crops', cropData);
  return response.data;
};

/**
 * Update an existing crop listing.
 */
export const updateCrop = async (id, cropData) => {
  const response = await api.put(`/crops/${id}`, cropData);
  return response.data;
};

/**
 * Delete a crop listing.
 */
export const deleteCrop = async (id) => {
  const response = await api.delete(`/crops/${id}`);
  return response.data;
};

/**
 * Upload a crop image.
 */
export const uploadCropImage = async (id, file) => {
  const formData = new FormData();
  formData.append('image', file);
  const response = await api.post(`/crops/${id}/image`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

/**
 * Get all available crops (public / buyer browsing).
 */
export const getAllCrops = async (params = {}) => {
  const qs = buildQueryString(params);
  const response = await api.get(`/crops${qs}`);
  return response.data;
};

/**
 * Get farmer crop statistics.
 */
export const getCropStats = async () => {
  const response = await api.get('/crops/stats');
  return response.data;
};
