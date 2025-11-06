import axios from 'axios';

// Create main axios instance with baseURL
const axiosInstance = axios.create({
  baseURL: window.location.origin, // Use current origin for API calls
  withCredentials: true, // Important: send cookies with requests
  headers: {
    'Content-Type': 'application/json',
  },
});

// Flag to prevent multiple refresh token requests
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

// Request interceptor - Add auth token to requests
axiosInstance.interceptors.request.use(
  (config) => {
    // ✅ CRITICAL FIX: If Authorization header is ALREADY SET (e.g., otpToken for OTP verification),
    // DON'T override it! This allows explicit token passing for special endpoints.
    if (config.headers.Authorization) {
      console.log('✅ Request interceptor: Authorization already set for', config.url, '- skipping auto-token');
      return config;
    }

    // Only add token from localStorage if Authorization header is NOT already set
    const adminToken = localStorage.getItem('adminToken');
    const subAdminToken = localStorage.getItem('subAdmintoken');

    if (adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
      console.log('📎 Request interceptor: Adding admin token to', config.url);
    } else if (subAdminToken) {
      config.headers.Authorization = `Bearer ${subAdminToken}`;
      console.log('📎 Request interceptor: Adding subadmin token to', config.url);
    } else {
      console.log('⚠️ Request interceptor: No token found for', config.url);
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle token refresh
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    console.log('Response interceptor caught error:', error.response?.status, error.config?.url);

    // If error is not 401 or request already retried, reject
    if (error.response?.status !== 401 || originalRequest._retry) {
      console.log('Not a 401 or already retried, rejecting');
      return Promise.reject(error);
    }

    // Check if user is logged in (has token)
    const adminToken = localStorage.getItem('adminToken');
    const subAdminToken = localStorage.getItem('subAdmintoken');
    const refreshToken = localStorage.getItem('refreshToken');

    console.log('Tokens:', { hasAdminToken: !!adminToken, hasSubAdminToken: !!subAdminToken, hasRefreshToken: !!refreshToken });

    // If no refresh token, we can't refresh - redirect to login
    if (!refreshToken) {
      console.log('❌ No refresh token, redirecting to login');
      clearAuthTokens();
      redirectToLogin();
      return Promise.reject(error);
    }

    // If no access token exists at all, something is wrong - redirect
    if (!adminToken && !subAdminToken) {
      console.log('❌ No access token found, redirecting to login');
      clearAuthTokens();
      redirectToLogin();
      return Promise.reject(error);
    }

    if (isRefreshing) {
      console.log(' Already refreshing, queueing request');
      // If already refreshing, queue this request
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then(token => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return axiosInstance(originalRequest);
        })
        .catch(err => {
          return Promise.reject(err);
        });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // Determine which refresh endpoint to call
      let refreshEndpoint;
      let tokenKey;

      if (adminToken) {
        refreshEndpoint = '/api/admin/refresh-Admin-Token';
        tokenKey = 'adminToken';
        console.log('Refreshing admin token...', { url: refreshEndpoint, hasRefreshToken: !!refreshToken });
      } else if (subAdminToken) {
        refreshEndpoint = '/api/subAdminAuth/refresh-subAdmin-Token';
        tokenKey = 'subAdmintoken';
        console.log('Refreshing subadmin token...', { url: refreshEndpoint, hasRefreshToken: !!refreshToken });
      } else {
        throw new Error('No valid token found');
      }

      // Call refresh token API
      // Backend accepts refreshToken from cookies OR body
      // We send in body as backup and also withCredentials for cookies
      console.log('Calling refresh API:', `${window.location.origin}${refreshEndpoint}`);
      const response = await axios.post(
        `${window.location.origin}${refreshEndpoint}`,
        { refreshToken }, // Send in body as backup
        {
          withCredentials: true, // Send cookies (refreshToken cookie)
          headers: {
            'Content-Type': 'application/json',
          }
        }
      );

      console.log('✅ Token refresh response:', response.data);

      if (response.data.success) {
        // Backend returns tokens directly in response (not nested in data)
        const newAccessToken = response.data.accessToken;
        const newRefreshToken = response.data.refreshToken;

        if (!newAccessToken) {
          throw new Error('No access token in refresh response');
        }

        console.log('✅ New access token received, updating storage...');

        // Update tokens in localStorage
        localStorage.setItem(tokenKey, newAccessToken);
        if (newRefreshToken) {
          localStorage.setItem('refreshToken', newRefreshToken);
        }

        // Update authorization header
        axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // Process queued requests
        processQueue(null, newAccessToken);
        isRefreshing = false;

        console.log('✅ Token refreshed successfully, retrying original request');

        // Retry original request
        return axiosInstance(originalRequest);
      } else {
        throw new Error('Token refresh failed');
      }
    } catch (refreshError) {
      console.error('❌ Token refresh failed:', refreshError.response?.data || refreshError.message);
      processQueue(refreshError, null);
      isRefreshing = false;

      // Clear tokens and redirect to login
      clearAuthTokens();
      redirectToLogin();

      return Promise.reject(refreshError);
    }
  }
);

// Helper functions
const clearAuthTokens = () => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('subAdmintoken');
  localStorage.removeItem('refreshToken');
};

const redirectToLogin = () => {
  // Check which token was present BEFORE clearing
  const adminToken = localStorage.getItem('adminToken');
  const subAdminToken = localStorage.getItem('subAdmintoken');

  console.log('Redirecting to login...', { hadAdminToken: !!adminToken, hadSubAdminToken: !!subAdminToken });

  clearAuthTokens();

  // Redirect based on which token was present
  if (subAdminToken || window.location.pathname.includes('subadmin')) {
    console.log('Redirecting to subadmin login');
    window.location.href = '/admin/subadminsignin';
  } else {
    console.log('Redirecting to admin login');
    window.location.href = '/admin/signin';
  }
};

export default axiosInstance;
