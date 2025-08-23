// Type definitions for the flower subscription app

export interface User {
  id: string;
  email: string;
  name: string;
  isAuthenticated: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: string;
  description: string;
  features: string[];
  flowersPerDelivery: number;
  bouquetType: string;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  startDate: Date;
  nextDeliveryDate: Date;
  status: 'active' | 'paused' | 'cancelled';
  deliveryAddress: Address;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface DeliverySchedule {
  id: string;
  subscriptionId: string;
  deliveryDate: Date;
  status: 'scheduled' | 'delivered' | 'cancelled';
  flowerSelection?: string[];
}

export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
  billingAddress: Address;
}
