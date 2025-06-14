import axios from 'axios';
import type { Product, Review } from '../types';

const api = axios.create({
  baseURL: 'http://localhost:3000',
});

export const productService = {
  getAll: async (): Promise<Product[]> => {
    const response = await api.get('/products');
    return response.data;
  },

  getById: async (id: string): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  create: async (product: Omit<Product, '_id' | 'createdAt'>): Promise<Product> => {
    const response = await api.post('/products', product);
    return response.data;
  },

  update: async (id: string, product: Partial<Product>): Promise<Product> => {
    const response = await api.patch(`/products/${id}`, product);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};

export const reviewService = {
  getByProduct: async (productId: string): Promise<Review[]> => {
    const response = await api.get(`/reviews/product/${productId}`);
    return response.data;
  },

  create: async (review: Omit<Review, '_id' | 'createdAt'>): Promise<Review> => {
    const response = await api.post('/reviews', review);
    return response.data;
  },

  update: async (id: string, review: Partial<Review>): Promise<Review> => {
    const response = await api.patch(`/reviews/${id}`, review);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/reviews/${id}`);
  },

  getAverageRating: async (productId: string): Promise<{ averageRating: number; totalReviews: number }> => {
    const response = await api.get(`/reviews/product/${productId}/average`);
    return response.data;
  },
}; 