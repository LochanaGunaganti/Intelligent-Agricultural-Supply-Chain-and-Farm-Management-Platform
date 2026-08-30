import api from './api';

/**
 * Get price prediction from AI service.
 * @param {{ crop: string, location: string, quantity: number, season: string }} params
 */
export const getPricePrediction = async (params) => {
  const response = await api.post('/predictions/price', params);
  return response.data;
};

/**
 * Get demand prediction from AI service.
 * @param {{ crop: string, location: string, timePeriod: string }} params
 */
export const getDemandPrediction = async (params) => {
  const response = await api.post('/predictions/demand', params);
  return response.data;
};

/**
 * Get AI-powered recommendations for a farmer.
 */
export const getRecommendations = async () => {
  const response = await api.get('/predictions/recommendations');
  return response.data;
};

/**
 * Get market trend analysis.
 */
export const getMarketTrends = async (params = {}) => {
  const response = await api.get('/predictions/market-trends', { params });
  return response.data;
};

/**
 * Get current market prices for crops.
 */
export const getMarketPrices = async (params = {}) => {
  const response = await api.get('/market/prices', { params });
  return response.data;
};

/**
 * Get price history for a specific crop.
 */
export const getPriceHistory = async (cropName, location) => {
  const response = await api.get('/market/price-history', {
    params: { cropName, location },
  });
  return response.data;
};
