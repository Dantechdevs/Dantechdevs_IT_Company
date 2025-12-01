import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost/backend';

const api = axios.create({
    baseURL: API_BASE + '/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// request interceptor to add token
api.interceptors.request.use(
    (config) => {
        try {
            const raw = localStorage.getItem('dantech_token');
            if (raw) {
                config.headers.Authorization = `Bearer ${raw}`;
            }
        } catch (err) {
            // ignore
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
