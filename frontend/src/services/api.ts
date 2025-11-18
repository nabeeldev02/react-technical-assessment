import axios, { AxiosInstance, AxiosError } from 'axios';
import toast from 'react-hot-toast';
import {
  ApiResponse,
  LoginResponse,
  ProductsResponse,
  ProductResponse,
  CartResponse,
  CartItem,
  User,
  Category,
} from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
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

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<null>>) => {
    if (error.response) {
      const message = error.response.data?.message || 'An error occurred';
      
      if (error.response.status === 401) {
        // Unauthorized - clear token and redirect to login
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
      
      // Don't show toast for 401 errors as we're redirecting
      if (error.response.status !== 401) {
        toast.error(message);
      }
    } else if (error.request) {
      toast.error('Network error. Please check your connection.');
    } else {
      toast.error('An unexpected error occurred');
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: async (email: string, password: string): Promise<ApiResponse<LoginResponse>> => {
    const response = await api.post<ApiResponse<LoginResponse>>('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  register: async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    role: 'buyer' | 'seller' = 'buyer'
  ): Promise<ApiResponse<LoginResponse>> => {
    const response = await api.post<ApiResponse<LoginResponse>>('/auth/register', {
      email,
      password,
      firstName,
      lastName,
      role,
    });
    return response.data;
  },

  getProfile: async (): Promise<ApiResponse<User>> => {
    const response = await api.get<ApiResponse<User>>('/auth/profile');
    return response.data;
  },

  updateProfile: async (updates: Partial<User>): Promise<ApiResponse<User>> => {
    const response = await api.put<ApiResponse<User>>('/auth/profile', updates);
    return response.data;
  },
};

// Product APIs
export const productAPI = {
  getProducts: async (params?: {
    category?: string;
    search?: string;
    featured?: boolean;
    minPrice?: number;
    maxPrice?: number;
    sort?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<ProductsResponse>> => {
    const response = await api.get<ApiResponse<ProductsResponse>>('/products', { params });
    return response.data;
  },

  getProduct: async (id: string): Promise<ApiResponse<ProductResponse>> => {
    const response = await api.get<ApiResponse<ProductResponse>>(`/products/${id}`);
    return response.data;
  },
};

// Cart APIs
export const cartAPI = {
  getCart: async (): Promise<ApiResponse<CartResponse>> => {
    const response = await api.get<ApiResponse<CartResponse>>('/cart');
    return response.data;
  },

  addToCart: async (productId: string, quantity: number): Promise<ApiResponse<{ item: CartItem }>> => {
    const response = await api.post<ApiResponse<{ item: CartItem }>>('/cart', {
      productId,
      quantity,
    });
    return response.data;
  },

  updateCartItem: async (productId: string, quantity: number): Promise<ApiResponse<{ item: CartItem }>> => {
    const response = await api.put<ApiResponse<{ item: CartItem }>>(`/cart/${productId}`, {
      quantity,
    });
    return response.data;
  },

  removeFromCart: async (productId: string): Promise<ApiResponse<{ message: string }>> => {
    const response = await api.delete<ApiResponse<{ message: string }>>(`/cart/${productId}`);
    return response.data;
  },

  clearCart: async (): Promise<ApiResponse<{ message: string }>> => {
    const response = await api.delete<ApiResponse<{ message: string }>>('/cart');
    return response.data;
  },
};

// Category APIs
export const categoryAPI = {
  getCategories: async (): Promise<ApiResponse<{ categories: Category[] }>> => {
    const response = await api.get<ApiResponse<{ categories: Category[] }>>('/categories');
    return response.data;
  },

  getCategory: async (id: string): Promise<ApiResponse<{ category: Category }>> => {
    const response = await api.get<ApiResponse<{ category: Category }>>(`/categories/${id}`);
    return response.data;
  },
};

export default api;

