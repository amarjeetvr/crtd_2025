
import axios from 'axios';

const api = axios.create({
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue = [];

function isTokenExpired(token) {
  if (!token) return true;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(token);
  });
  failedQueue = [];
};

function logoutUser() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  window.location.href = '/login';
}

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    // Always attach token if present, even if expired
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Only skip refresh for refresh endpoint itself
    const isRefreshEndpoint = originalRequest.url && originalRequest.url.includes('/refresh-Token');

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      localStorage.getItem('refreshToken') &&
      !isRefreshEndpoint
    ) {
      console.warn('[AXIOS] 401 detected, attempting token refresh...');
      if (isRefreshing) {
        console.warn('[AXIOS] Already refreshing, queueing request.');
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        console.warn('[AXIOS] Sending refresh request with token:', refreshToken);
        // Debug: log refreshToken before sending
        if (!refreshToken) {
          console.error('[AXIOS] No refresh token in localStorage!');
        }
        const response = await axios.post('/api/users/refresh-Token',
          { refreshToken },
          { withCredentials: true }
        );

        const newAccessToken = response.data.accessToken;
        console.warn('[AXIOS] Received new access token:', newAccessToken);
        if (!newAccessToken) {
          console.error('[AXIOS] No access token returned from refresh endpoint!');
          throw new Error('No access token returned');
        }
        localStorage.setItem('accessToken', newAccessToken);

        processQueue(null, newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        console.warn('[AXIOS] Retrying original request with new token.');
        return api(originalRequest);
      } catch (refreshError) {
        console.error('[AXIOS] Refresh token request failed:', refreshError);
        // Debug: log refreshError response if available
        if (refreshError.response) {
          console.error('[AXIOS] Backend error response:', refreshError.response.data);
        }
        processQueue(refreshError, null);
        logoutUser();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    if (error.response?.status === 401) {
      console.error('[AXIOS] 401 error not handled by refresh logic:', error);
    }

    return Promise.reject(error);
  }
);

export default api;
