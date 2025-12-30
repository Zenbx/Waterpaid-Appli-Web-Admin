import axios from 'axios';
import { storage } from '../utils/storage';

// Replace with your actual API URL
// For Android Emulator use: http://10.0.2.2:8000
// For iOS Simulator use: http://localhost:8000
// For Physical Device use your machine's IP: http://192.168.x.x:8000
const BASE_URL = 'https://waterpaid-api.onrender.com';

const client = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor to add token to requests
client.interceptors.request.use(async (config) => {
    const token = await storage.getItem('user_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authApi = {
    signup: (data: any) => client.post('/auth/signup', data),
    login: (data: any) => client.post('/auth/login', data),
};

export const userApi = {
    linkMeter: (id_meter: string) => client.post(`/u/meter/${id_meter}`), // Assuming body might be needed or just ID in path? Prompt said POST /u/meter/{id_meter}
    createRefill: (id_meter: string, data: any) => client.post(`/u/refill/${id_meter}`, data),
    getHistory: (id_user: string) => client.get(`/u/history/${id_user}`),
    getDashboard: (id_user: string) => client.get(`/u/dashboard/${id_user}`),
    getMeter: (id_meter: string) => client.get(`/a/meters/${id_meter}`), // The prompt lists GET/a/meters/{id_meter} under Admin, but user might need it? 
    // Wait, User section has: POST/u/meter/{id_meter}, DELETE/u/meter/{id_meter}, GET/u/dashboard/{id_user}, GET/u/history/{id_user}, POST/u/refill/{id_meter}

    unlinkMeter: (id_meter: string) => client.delete(`/u/meter/${id_meter}`),
};

export default client;
