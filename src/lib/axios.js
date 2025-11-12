import axios from 'axios';
import { API_CONFIG } from '../config/api';

/**
 * Axios instance yang sudah dikonfigurasi dengan base URL dari environment variable
 */
const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (untuk menambahkan token, dll)
apiClient.interceptors.request.use(
  (config) => {
    // Contoh: Tambahkan token jika ada di localStorage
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

// Response interceptor (untuk handle error global)
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle error global di sini
    if (error.response?.status === 401) {
      // Unauthorized - bisa redirect ke login
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;

