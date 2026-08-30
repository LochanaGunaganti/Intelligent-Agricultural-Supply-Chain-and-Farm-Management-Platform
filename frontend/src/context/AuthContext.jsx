import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as authService from '../services/authService';
import { ROLE_REDIRECTS, TOKEN_KEY, USER_KEY } from '../utils/constants';
import { isTokenExpired } from '../utils/helpers';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // ── Bootstrap: restore session from localStorage ──────────────────────
  useEffect(() => {
    const restoreSession = () => {
      try {
        const token = localStorage.getItem(TOKEN_KEY);
        const storedUser = localStorage.getItem(USER_KEY);

        if (token && storedUser && !isTokenExpired(token)) {
          setUser(JSON.parse(storedUser));
        } else {
          // Token missing or expired — clear stale data
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);
        }
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // ── Login ────────────────────────────────────────────────────────────
  const login = useCallback(async (credentials) => {
    setAuthError(null);
    setLoading(true);
    try {
      const data = await authService.login(credentials);
      setUser(data.user);
      return data.user;
    } catch (err) {
      const message =
        err?.response?.data?.message || 'Login failed. Please check your credentials.';
      setAuthError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Register ─────────────────────────────────────────────────────────
  const register = useCallback(async (userData) => {
    setAuthError(null);
    setLoading(true);
    try {
      const data = await authService.register(userData);
      return data;
    } catch (err) {
      const message =
        err?.response?.data?.message || 'Registration failed. Please try again.';
      setAuthError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Logout ───────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  // ── Helpers ──────────────────────────────────────────────────────────
  const isAuthenticated = !!user;
  const userRole = user?.role || null;
  const getDashboardPath = () => ROLE_REDIRECTS[userRole] || '/login';

  const value = {
    user,
    loading,
    authError,
    isAuthenticated,
    userRole,
    login,
    register,
    logout,
    getDashboardPath,
    setUser,
    clearError: () => setAuthError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return ctx;
};

export default AuthContext;
