import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { SubscriptionPlan } from '../types';
import { SubscriptionCard } from '../components/SubscriptionCard';
import { Button } from '../components/UI/Button';
import './SubscriptionPage.css';

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'Basic Package',
    price: 49.99,
    interval: 'monthly',
    description: 'Perfect for flower enthusiasts',
    features: [
      '1 delivery per week',
      'Seasonal flowers',
      'Free delivery'
    ],
    flowersPerDelivery: 4, // This will be passed to DeliveryTimeSelector
    bouquetType: 'Seasonal Mix'
  },
  {
    id: 'plus',
    name: 'Plus Package',
    price: 79.99,
    interval: 'monthly',
    description: 'Our most popular package',
    features: [
      '2 deliveries per week',
      'Premium seasonal flowers',
      'Free delivery',
      'Flower care guide'
    ],
    flowersPerDelivery: 8, // This will be passed to DeliveryTimeSelector
    bouquetType: 'Premium Mix'
  },
  {
    id: 'premium',
    name: 'Premium Package',
    price: 129.99,
    interval: 'monthly',
    description: 'The ultimate flower experience',
    features: [
      '3 deliveries per week',
      'Exotic flowers',
      'Free priority delivery',
      'Personal florist consultation'
    ],
    flowersPerDelivery: 12, // This will be passed to DeliveryTimeSelector
    bouquetType: 'Exotic Selection'
  }
];

interface SubscriptionPageProps {
  onPlanSelect: (planId: string) => void;
}

export const SubscriptionPage: React.FC<SubscriptionPageProps> = ({ onPlanSelect }) => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);

  const handlePlanSelect = (plan: SubscriptionPlan) => {
    setSelectedPlan(plan);
  };

  const handlePlanSelectAndNavigate = (plan: SubscriptionPlan) => {
    if (onPlanSelect) {
      onPlanSelect(plan.id);
    }
    navigate('/delivery-schedule', { state: { selectedPlan: plan } });
  };

  return (
    <div className="subscription-page">
      {/* Hero Section */}
      {/* <section className="subscription-page__hero">
        <div className="subscription-page__hero-container">
          <motion.div
            className="subscription-page__hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="subscription-page__hero-title">
              Choose Your <span className="subscription-page__hero-title--accent">Perfect</span> Plan
            </h1>
            <p className="subscription-page__hero-subtitle">
              Fresh flowers delivered to your door on your schedule
            </p>
          </motion.div>
        </div>
      </section> */}

      {/* Subscription Plans */}
      <section className="subscription-page__plans">
        <div className="subscription-page__plans-container">
          <motion.div
            className="subscription-page__plans-grid"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <SubscriptionCard
                  plan={plan}
                  onSelect={handlePlanSelect}
                  isSelected={selectedPlan?.id === plan.id}
                />
              </motion.div>
            ))}
          </motion.div>

          {selectedPlan && (
            <motion.div
              className="subscription-page__continue"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Button 
                onClick={() => handlePlanSelectAndNavigate(selectedPlan)} 
                size="large"
              >
                Continue to Delivery Schedule →
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};