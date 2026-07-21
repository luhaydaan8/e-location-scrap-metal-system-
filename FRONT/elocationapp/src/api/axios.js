import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api/', // Assuming our API runs on port 8000
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request interceptor to add the auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken = localStorage.getItem('refresh');
                if (!refreshToken) {
                    throw new Error("No refresh token");
                }
                const response = await axios.post('http://localhost:8000/api/token/refresh/', {
                    refresh: refreshToken
                });
                
                const { access } = response.data;
                localStorage.setItem('access', access);
                originalRequest.headers['Authorization'] = `Bearer ${access}`;
                return api(originalRequest);
            } catch (err) {
                // Refresh failed, clear tokens and let UI handle unauthenticated state
                localStorage.removeItem('access');
                localStorage.removeItem('refresh');
                localStorage.removeItem('role');
                localStorage.removeItem('user');
                window.location.href = '/login';
                return Promise.reject(err);
            }
        }
        return Promise.reject(error);
    }
);

export default api;
