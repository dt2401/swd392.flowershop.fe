import apiClient from './client';
import { Product } from '../types';

export const productsApi = {
  // Get all products with optional filtering
  getProducts: async (filters?: {
    types?: string[];
    priceRange?: { min: number; max: number };
    inStock?: boolean;
    subscriptionType?: string;
  }): Promise<Product[]> => {
    try {
      // In a real app, you'd send these filters as query parameters
      const response = await apiClient.get('/products', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      // For demo purposes, return mock data
      return mockProducts;
    }
  },
  
  // Get product by ID
  getProduct: async (id: string): Promise<Product> => {
    try {
      const response = await apiClient.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      return mockProducts.find(product => product.id === id) || mockProducts[0];
    }
  },
  
  // Get featured products
  getFeaturedProducts: async (): Promise<Product[]> => {
    try {
      const response = await apiClient.get('/products/featured');
      return response.data;
    } catch (error) {
      console.error('Error fetching featured products:', error);
      return mockProducts.filter(product => product.featured);
    }
  }
};

// Mock data for development/testing
const mockProducts = [
  {
    id: '1',
    name: 'Breath of Spring Bouquet',
    price: 32.0,
    originalPrice: 40.0,
    image: 'https://images.unsplash.com/photo-1561181286-d5b40900762f',
    type: ['Roses', 'Tulips'],
    subscriptionType: 'free',
    inStock: true,
    featured: true,
    description: 'A beautiful arrangement of spring flowers including roses and tulips'
  },
  {
    id: '2',
    name: 'Lily Bouquet',
    price: 30.0,
    image: 'https://images.unsplash.com/photo-1599733589089-30ed8acee55b',
    type: ['Lilies'],
    subscriptionType: 'free',
    inStock: true,
    description: 'Elegant arrangement of fresh lilies'
  },
  {
    id: '3',
    name: 'Pink Lily Bouquet',
    price: 25.0,
    originalPrice: 30.0,
    image: 'https://images.unsplash.com/photo-1596438459194-f275413d6ff',
    type: ['Lilies', 'Roses'],
    subscriptionType: 'free',
    inStock: true,
    description: 'Beautiful pink lilies arranged with complementary foliage'
  },
  {
    id: '4',
    name: 'Premium Rose Collection',
    price: 65.0,
    image: 'https://images.unsplash.com/photo-1595280102482-65d3cf5c1253',
    type: ['Roses', 'Mixed'],
    subscriptionType: 'premium',
    inStock: true,
    description: 'Our premium selection of long-lasting roses'
  },
  {
    id: '5',
    name: 'Seasonal Bouquet',
    price: 45.0,
    image: 'https://images.unsplash.com/photo-1556807182-1a41132de9d3',
    type: ['Mixed'],
    subscriptionType: 'premium',
    inStock: true,
    featured: true,
    description: 'Handpicked selection of the best seasonal flowers'
  }
];