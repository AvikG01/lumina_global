import { Navigate, useLocation } from 'react-router-dom';
import { 
  getAdminToken, 
  getUserToken, 
  isTokenValid, 
  clearAdminSession, 
  clearUserSession 
} from '../services/api';

/**
 * AdminProtectedRoute
 * Guards all institutional admin routes: /courses, /createCourse, /courses/:id
 * Enforces valid 'access_token' in localStorage and checks JWT expiration.
 */
export function AdminProtectedRoute({ children }) {
  const location = useLocation();
  const adminToken = getAdminToken();
  const userToken = getUserToken();

  // If no admin token is present
  if (!adminToken) {
    // If the user has an active student token instead, flag unauthorized cross-role access
    if (userToken && isTokenValid(userToken)) {
      return (
        <Navigate
          to="/login"
          state={{
            from: location,
            alert: 'Access Denied: You are signed in as a Global Scholar. Institutional Administrator credentials are required for this management studio.',
            alertType: 'error',
            roleRequired: 'admin',
          }}
          replace
        />
      );
    }

    // General unauthenticated redirect
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          alert: 'Institutional Administrator credentials required to access this console. Please sign in.',
          alertType: 'warning',
          roleRequired: 'admin',
        }}
        replace
      />
    );
  }

  // If admin token is present but expired
  if (!isTokenValid(adminToken)) {
    clearAdminSession();
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          alert: 'Your Administrator session has expired. Please sign in again to continue.',
          alertType: 'warning',
          roleRequired: 'admin',
        }}
        replace
      />
    );
  }

  return children;
}

/**
 * UserProtectedRoute
 * Guards all student learning routes: /user/courses, /user/purchasedcourses, /user/courses/:id
 * Enforces valid 'token' in localStorage and checks JWT expiration.
 */
export function UserProtectedRoute({ children }) {
  const location = useLocation();
  const userToken = getUserToken();
  const adminToken = getAdminToken();

  // If no student token is present
  if (!userToken) {
    // If the user is currently signed in as an admin, alert that scholar credentials are required
    if (adminToken && isTokenValid(adminToken)) {
      return (
        <Navigate
          to="/login"
          state={{
            from: location,
            alert: 'Scholar Account Required: You are signed in as an Institutional Admin. Please authenticate with a Global Scholar account to access learning views.',
            alertType: 'info',
            roleRequired: 'student',
          }}
          replace
        />
      );
    }

    // General unauthenticated redirect
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          alert: 'UNESCO Global Scholar authentication required. Please sign in to access your learning modules.',
          alertType: 'warning',
          roleRequired: 'student',
        }}
        replace
      />
    );
  }

  // If student token is present but expired
  if (!isTokenValid(userToken)) {
    clearUserSession();
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          alert: 'Your Scholar learning session has expired. Please sign in again to continue.',
          alertType: 'warning',
          roleRequired: 'student',
        }}
        replace
      />
    );
  }

  return children;
}
