import api from './api';
import { TOKEN_KEY, USER_KEY } from '../utils/constants';

/**
 * Login user with email and password.
 * Expected response: { token, user: { id, name, email, role } }
 */
export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  const { token, user } = response.data;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return response.data;
};

/**
 * Register a new user account.
 */
export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

/**
 * Logout the current user — clears local storage.
 */
export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

/**
 * Get the currently authenticated user from local storage.
 */
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

/**
 * Get the stored JWT token.
 */
export const getToken = () => localStorage.getItem(TOKEN_KEY);

/**
 * Request a password reset link.
 */
export const forgotPassword = async (email) => {
  const response = await api.post('/auth/forgot-password', { email });
  return response.data;
};

/**
 * Reset password using the token from email.
 */
export const resetPassword = async (token, newPassword) => {
  const response = await api.post('/auth/reset-password', { token, newPassword });
  return response.data;
};

/**
 * Fetch full profile of authenticated user.
 */
export const getProfile = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

/**
 * Update authenticated user profile.
 */
export const updateProfile = async (profileData) => {
  const response = await api.put('/auth/me', profileData);
  return response.data;
};
