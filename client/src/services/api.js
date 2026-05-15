import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include JWT token if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const diseaseService = {
    predict: async (formData) => {
        const response = await api.post('/diseases/predict', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
    getHistory: async () => {
        const response = await api.get('/diseases/history'); // Note: Endpoint needs to be added to Express
        return response.data;
    },
    getDiseaseInfo: async () => {
        const response = await api.get('/diseases/info');
        return response.data;
    },
    getStats: async () => {
        const response = await api.get('/diseases/stats');
        return response.data;
    },
};

export const authService = {
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },
    register: async (userData) => {
        const response = await api.post('/auth/register', userData);
        return response.data;
    },
};

export const adminService = {
    getStats: async () => {
        const response = await api.get('/admin/stats');
        return response.data;
    },
    getUsers: async () => {
        const response = await api.get('/admin/users');
        return response.data;
    },
    deleteUser: async (userId) => {
        const response = await api.delete(`/admin/users/${userId}`);
        return response.data;
    },
    updateUserRole: async (userId, isAdmin) => {
        const response = await api.put(`/admin/users/${userId}/role`, { isAdmin });
        return response.data;
    },
    getAllPredictions: async () => {
        const response = await api.get('/admin/predictions');
        return response.data;
    },
    clearPredictions: async () => {
        const response = await api.delete('/admin/predictions');
        return response.data;
    },
};

export default api;
