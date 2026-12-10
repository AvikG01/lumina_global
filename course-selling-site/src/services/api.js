import axios from 'axios';
import { BASE_URL } from '../config';

export { BASE_URL };

// ----------------------------------------------------
// Token Sanitization & Key Management
// Key conventions:
//   Admin: 'access_token' and 'username'
//   Student: 'token' and 'user'
// ----------------------------------------------------

export const cleanToken = (val) => {
  if (!val) return null;
  let str = String(val).trim();
  // Strip enclosing quotes if stored as JSON string
  if (
    (str.startsWith('"') && str.endsWith('"')) ||
    (str.startsWith("'") && str.endsWith("'"))
  ) {
    str = str.slice(1, -1).trim();
  }
  return str && str !== 'null' && str !== 'undefined' ? str : null;
};

export const getAdminToken = () => {
  try {
    const raw = localStorage.getItem('access_token');
    return cleanToken(raw);
  } catch {
    return null;
  }
};

export const getUserToken = () => {
  try {
    const raw = localStorage.getItem('token');
    return cleanToken(raw);
  } catch {
    return null;
  }
};

export const getAdminUsername = () => {
  try {
    const raw = localStorage.getItem('username');
    return cleanToken(raw);
  } catch {
    return null;
  }
};

export const getUserUsername = () => {
  try {
    const raw = localStorage.getItem('user');
    return cleanToken(raw);
  } catch {
    return null;
  }
};

export const getStoredUsername = () => {
  return getAdminUsername() || getUserUsername() || null;
};

// ----------------------------------------------------
// JWT Payload Decoding & Expiration Checks
// ----------------------------------------------------
export const decodeJwt = (token) => {
  try {
    const cleaned = cleanToken(token);
    if (!cleaned) return null;
    const parts = cleaned.split('.');
    if (parts.length !== 3) return null;
    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};

export const isTokenValid = (token) => {
  const payload = decodeJwt(token);
  if (!payload) return false;
  if (payload.exp && typeof payload.exp === 'number') {
    const nowInSeconds = Math.floor(Date.now() / 1000);
    if (nowInSeconds >= payload.exp) {
      return false; // Expired
    }
  }
  return true;
};

export const hasValidAdminSession = () => {
  const token = getAdminToken();
  return Boolean(token && isTokenValid(token));
};

export const hasValidUserSession = () => {
  const token = getUserToken();
  return Boolean(token && isTokenValid(token));
};

// ----------------------------------------------------
// Unified Session Management
// ----------------------------------------------------
export const clearAdminSession = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('username');
  window.dispatchEvent(new Event('lumina-auth-change'));
};

export const clearUserSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.dispatchEvent(new Event('lumina-auth-change'));
};

export const clearSession = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('username');
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.dispatchEvent(new Event('lumina-auth-change'));
};

// ----------------------------------------------------
// Centralized Axios HTTP Client
// Base URL pointing to Port 3000
// ----------------------------------------------------
export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Centralized Request Interceptor
// Automatically attaches appropriate Bearer token based on endpoint & active role
apiClient.interceptors.request.use(
  (config) => {
    // If Authorization header is already explicitly provided, respect it
    if (config.headers?.Authorization) {
      return config;
    }

    const url = config.url || '';

    // Route: /admin/* (exclude auth routes)
    if (url.startsWith('/admin') && !url.includes('/login') && !url.includes('/signup')) {
      const adminToken = getAdminToken();
      if (adminToken) {
        config.headers.Authorization = `Bearer ${adminToken}`;
      }
    }
    // Route: /users/* (exclude auth routes)
    else if (url.startsWith('/users') && !url.includes('/login') && !url.includes('/signup')) {
      const userToken = getUserToken();
      if (userToken) {
        config.headers.Authorization = `Bearer ${userToken}`;
      }
    }
    // Fallback: attach whichever active token is found
    else if (!url.includes('/login') && !url.includes('/signup')) {
      const token = getAdminToken() || getUserToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Centralized Response Interceptor
// Detects 401/403 authorization failures on protected resources and cleans session
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      const url = error.config?.url || '';
      // Don't auto-redirect on login or signup errors so user sees specific invalid credential message
      if (!url.includes('/login') && !url.includes('/signup')) {
        clearSession();
        if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/login')) {
          window.location.href = '/login?alert=session_expired';
        }
      }
    }
    return Promise.reject(error);
  }
);

// ----------------------------------------------------
// Authentication Service (dual-role & dual-param compatibility)
// ----------------------------------------------------
export const authService = {
  // Admin Signup: POST /admin/signup
  signupAdmin: async (username, password) => {
    return apiClient.post(
      '/admin/signup',
      { username, password },
      {
        headers: {
          username,
          password,
        },
      }
    );
  },

  // Admin Login: POST /admin/login
  loginAdmin: async (username, password) => {
    return apiClient.post(
      '/admin/login',
      { username, password },
      {
        headers: {
          username,
          password,
        },
      }
    );
  },

  // User / Student Signup: POST /users/signup
  signupUser: async (username, password) => {
    return apiClient.post(
      '/users/signup',
      { username, password },
      {
        headers: {
          username,
          password,
        },
      }
    );
  },

  // User / Student Login: POST /users/login
  loginUser: async (username, password) => {
    return apiClient.post(
      '/users/login',
      { username, password },
      {
        headers: {
          username,
          password,
        },
      }
    );
  },

  // Unified Logout
  logout: () => {
    clearSession();
  },
};

// ----------------------------------------------------
// Course Service (Admin & Student endpoints)
// ----------------------------------------------------
export const courseService = {
  // Admin Operations
  // GET /admin/courses
  getAdminCourses: async () => {
    return apiClient.get('/admin/courses');
  },

  // GET /admin/courses/:id
  getAdminCourseById: async (id) => {
    return apiClient.get(`/admin/courses/${id}`);
  },

  // POST /admin/courses
  createCourse: async (courseData) => {
    return apiClient.post('/admin/courses', courseData);
  },

  // PUT /admin/courses/:id
  updateCourse: async (id, courseData) => {
    return apiClient.put(`/admin/courses/${id}`, courseData);
  },

  // DELETE /admin/courses/:id
  deleteCourse: async (id) => {
    return apiClient.delete(`/admin/courses/${id}`);
  },

  // Student / User Operations
  // GET /users/courses
  getUserCourses: async () => {
    return apiClient.get('/users/courses');
  },

  // POST /users/courses/:courseId
  purchaseCourse: async (courseId) => {
    return apiClient.post(`/users/courses/${courseId}`, {});
  },

  // GET /users/courses/:courseId
  getUserCourseById: async (courseId) => {
    return apiClient.get(`/users/courses/${courseId}`);
  },

  // GET /users/purchasedCourses (Note exact casing of endpoint)
  getPurchasedCourses: async () => {
    return apiClient.get('/users/purchasedCourses');
  },
};
