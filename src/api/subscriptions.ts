import apiClient from './client';

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'weekly' | 'biweekly' | 'monthly';
  description: string;
  features: string[];
}

interface Subscription {
  id: string;
  planId: string;
  userId: string;
  status: 'active' | 'paused' | 'cancelled';
  nextDeliveryDate: string;
  createdAt: string;
}

export const subscriptionsApi = {
  // Get all available subscription plans
  getPlans: async (): Promise<SubscriptionPlan[]> => {
    try {
      const response = await apiClient.get('/subscriptions/plans');
      return response.data;
    } catch (error) {
      console.error('Error fetching subscription plans:', error);
      return mockSubscriptionPlans;
    }
  },
  
  // Get user's active subscriptions
  getUserSubscriptions: async (): Promise<Subscription[]> => {
    try {
      const response = await apiClient.get('/subscriptions/user');
      return response.data;
    } catch (error) {
      console.error('Error fetching user subscriptions:', error);
      return [];
    }
  },
  
  // Create a new subscription
  createSubscription: async (planId: string, deliveryDate: string): Promise<Subscription> => {
    try {
      const response = await apiClient.post('/subscriptions', { planId, deliveryDate });
      return response.data;
    } catch (error) {
      console.error('Error creating subscription:', error);
      // Mock response for demo
      return {
        id: 'new-subscription-id',
        planId,
        userId: 'current-user-id',
        status: 'active',
        nextDeliveryDate: deliveryDate,
        createdAt: new Date().toISOString()
      };
    }
  },
  
  // Update subscription status
  updateSubscriptionStatus: async (id: string, status: 'active' | 'paused' | 'cancelled'): Promise<Subscription> => {
    try {
      const response = await apiClient.patch(`/subscriptions/${id}/status`, { status });
      return response.data;
    } catch (error) {
      console.error(`Error updating subscription ${id}:`, error);
      throw new Error('Failed to update subscription status');
    }
  },
  
  // Update next delivery date
  updateDeliveryDate: async (id: string, nextDeliveryDate: string): Promise<Subscription> => {
    try {
      const response = await apiClient.patch(`/subscriptions/${id}/delivery-date`, { nextDeliveryDate });
      return response.data;
    } catch (error) {
      console.error(`Error updating delivery date for subscription ${id}:`, error);
      throw new Error('Failed to update delivery date');
    }
  }
};

// Mock data for development/testing
const mockSubscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'weekly',
    name: 'Weekly Fresh',
    price: 49.99,
    interval: 'weekly',
    description: 'Fresh flowers delivered to your door every week',
    features: [
      'Fresh bouquet weekly',
      'Free delivery',
      'Premium selection'
    ]
  },
  {
    id: 'biweekly',
    name: 'Bi-Weekly Delight',
    price: 59.99,
    interval: 'biweekly',
    description: 'Elegant arrangement delivered every two weeks',
    features: [
      'Larger bouquet bi-weekly',
      'Free delivery',
      'Seasonal flowers'
    ]
  },
  {
    id: 'monthly',
    name: 'Monthly Luxury',
    price: 79.99,
    interval: 'monthly',
    description: 'Premium luxury arrangement delivered monthly',
    features: [
      'Premium luxury arrangement',
      'Free priority delivery',
      'Exotic flower selection'
    ]
  }
];