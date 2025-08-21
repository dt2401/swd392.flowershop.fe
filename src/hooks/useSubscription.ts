import { useState } from 'react';
import type { User, Subscription } from '../types';

// Custom Hook Pattern - Encapsulates stateful logic
export const useSubscription = () => {
  const [user, setUser] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(false);

  // Simulate API calls - you'll replace these with real API calls later
  const login = async (email: string, _password: string) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockUser: User = {
        id: '1',
        email,
        name: 'John Doe',
        isAuthenticated: true
      };
      setUser(mockUser);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const createSubscription = async (planId: string, _paymentInfo: any) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      const mockSubscription: Subscription = {
        id: 'sub-1',
        userId: user?.id || '1',
        planId,
        startDate: new Date(),
        nextDeliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        status: 'active',
        deliveryAddress: {
          street: '123 Main St',
          city: 'Anytown',
          state: 'CA',
          zipCode: '12345',
          country: 'USA'
        }
      };
      setSubscription(mockSubscription);
      return mockSubscription;
    } catch (error) {
      console.error('Subscription creation failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateDeliveryDate = async (newDate: Date) => {
    if (!subscription) return;
    
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubscription(prev => prev ? {
        ...prev,
        nextDeliveryDate: newDate
      } : null);
    } catch (error) {
      console.error('Failed to update delivery date:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    subscription,
    loading,
    login,
    createSubscription,
    updateDeliveryDate,
    logout: () => {
      setUser(null);
      setSubscription(null);
    }
  };
};
