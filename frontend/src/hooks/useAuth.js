import { useAuthContext } from '../context/AuthContext';

/**
 * Convenience hook to access authentication state and actions.
 *
 * Returns:
 *   user          — current user object or null
 *   loading       — true while session is being restored / request is in flight
 *   authError     — last authentication error message
 *   isAuthenticated — boolean
 *   userRole      — string ('FARMER' | 'BUYER' | 'TRANSPORTER' | 'WAREHOUSE_OWNER' | 'ADMIN')
 *   login(credentials) — async function
 *   register(userData) — async function
 *   logout()      — clears session
 *   getDashboardPath() — returns the correct dashboard route for the current role
 *   clearError()  — clears authError
 */
const useAuth = () => useAuthContext();

export default useAuth;
