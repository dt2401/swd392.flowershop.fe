import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { SubscriptionPlan } from '../types';
import { SubscriptionCard } from '../components/SubscriptionCard';
import { Button } from '../components/UI/Button';
import './SubscriptionPage.css';

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'weekly-basic',
    name: 'Fresh Weekly',
    price: 29.99,
    duration: 'weekly',
    flowersPerDelivery: 5,
    description: 'Perfect for keeping your home fresh with weekly flower deliveries',
    features: [
      'Fresh seasonal flowers',
      'Free delivery',
      'Flexible scheduling',
      'Cancel anytime'
    ]
  },
  {
    id: 'monthly-premium',
    name: 'Monthly Bouquet',
    price: 89.99,
    duration: 'monthly',
    flowersPerDelivery: 15,
    description: 'Premium monthly arrangements for special occasions',
    features: [
      'Premium flower selection',
      'Designer arrangements',
      'Personalized notes',
      'Priority delivery',
      'Cancel anytime'
    ]
  },
  {
    id: 'quarterly-luxury',
    name: 'Seasonal Luxury',
    price: 199.99,
    duration: 'quarterly',
    flowersPerDelivery: 25,
    description: 'Luxury seasonal collections delivered quarterly',
    features: [
      'Rare & exotic flowers',
      'Professional arrangements',
      'Ceramic vases included',
      'White-glove delivery',
      'Personal florist consultation',
      'Cancel anytime'
    ]
  }
];

interface SubscriptionPageProps {
  onPlanSelect: (planId: string) => void;
}

export const SubscriptionPage: React.FC<SubscriptionPageProps> = ({ onPlanSelect }) => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
  };

  const handleContinue = () => {
    if (selectedPlan) {
      onPlanSelect(selectedPlan);
    }
  };

  return (
    <div className="subscription-page">
      {/* Navigation Header */}
      <nav className="subscription-page__nav">
        <div className="subscription-page__nav-container">
          <div className="subscription-page__logo">
            <span className="subscription-page__logo-icon">🌸</span>
            <span className="subscription-page__logo-text">ROSAA</span>
          </div>
          <div className="subscription-page__nav-links">
            <a href="#home" className="subscription-page__nav-link">HOME</a>
            <a href="#shop" className="subscription-page__nav-link">SHOP</a>
            <a href="#pages" className="subscription-page__nav-link">PAGES</a>
            <a href="#blog" className="subscription-page__nav-link">BLOG</a>
            <a href="#contact" className="subscription-page__nav-link">CONTACT</a>
          </div>
          <div className="subscription-page__nav-actions">
            <button className="subscription-page__search">🔍</button>
            <button className="subscription-page__account">👤</button>
            <button className="subscription-page__cart">🛒</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="subscription-page__hero">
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
      </section>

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
                  isSelected={selectedPlan === plan.id}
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
              <Button onClick={handleContinue} size="large">
                Continue to Payment →
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};