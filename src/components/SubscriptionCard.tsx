// Subscription Plan Card Component (Presentational Component Pattern)
import React from 'react';
import type { SubscriptionPlan } from '../types';
import { Button } from './UI/Button';
import './SubscriptionCard.css';

interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  onSelect: (planId: string) => void;
  isSelected?: boolean;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  plan,
  onSelect,
  isSelected = false
}) => {
  return (
    <div className={`subscription-card ${isSelected ? 'subscription-card--selected' : ''}`}>
      <div className="subscription-card__header">
        <h3 className="subscription-card__title">{plan.name}</h3>
        <div className="subscription-card__price">
          <span className="subscription-card__amount">${plan.price}</span>
          <span className="subscription-card__period">/{plan.duration}</span>
        </div>
      </div>
      
      <div className="subscription-card__content">
        <p className="subscription-card__description">{plan.description}</p>
        <div className="subscription-card__delivery">
          <strong>{plan.flowersPerDelivery} flowers</strong> per delivery
        </div>
        
        <ul className="subscription-card__features">
          {plan.features.map((feature: string, index: number) => (
            <li key={index} className="subscription-card__feature">
              ✓ {feature}
            </li>
          ))}
        </ul>
      </div>
      
      <div className="subscription-card__footer">
        <Button
          onClick={() => onSelect(plan.id)}
          variant={isSelected ? 'secondary' : 'primary'}
        >
          {isSelected ? 'Selected' : 'Choose Plan'}
        </Button>
      </div>
    </div>
  );
};
