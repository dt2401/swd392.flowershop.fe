// Subscription Plan Card Component (Presentational Component Pattern)
import React from 'react';
import type { SubscriptionPlan } from '../types';
import { Button } from './UI/Button';
import './SubscriptionCard.css';

interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  onSelect: (plan: SubscriptionPlan) => void;
  isSelected?: boolean;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  plan,
  onSelect,
  isSelected = false
}) => {
  // Calculate total deliveries based on interval
  const getDeliveriesText = () => {
    if (plan.interval === 'weekly') {
      return '4 deliveries per month';
    } else if (plan.interval === 'biweekly') {
      return '2 deliveries per month';
    } else {
      return '1 delivery per month';
    }
  };

  return (
    <div className={`subscription-card ${isSelected ? 'subscription-card--selected' : ''}`}>
      <div className="subscription-card__header">
        <h3 className="subscription-card__title">{plan.name}</h3>
        <div className="subscription-card__price">
          <span className="subscription-card__amount">${plan.price}</span>
          <span className="subscription-card__period">/{plan.interval}</span>
        </div>
      </div>
      
      <div className="subscription-card__content">
        <p className="subscription-card__description">{plan.description}</p>
        
        <div className="subscription-card__delivery">
          <strong>{plan.flowersPerDelivery} flowers</strong> per delivery
        </div>
        
        <div className="subscription-card__delivery-schedule">
          {getDeliveriesText()}
        </div>
        
        <div className="subscription-card__bouquet-type">
          Bouquet: <strong>{plan.bouquetType || 'Seasonal Mix'}</strong>
        </div>
        
        <ul className="subscription-card__features">
          {plan.features.map((feature: string, index: number) => (
            <li key={index} className="subscription-card__feature">
              {feature}
            </li>
          ))}
        </ul>
      </div>
      
      <div className="subscription-card__footer">
        <Button
          onClick={() => onSelect(plan)}
          variant={isSelected ? 'secondary' : 'primary'}
        >
          {isSelected ? 'Selected' : 'Choose Plan'}
        </Button>
      </div>
    </div>
  );
};
