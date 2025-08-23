import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DeliveryTimeSelector } from '../components/DeliveryTimeSelector';
import { authService } from '../services/authService';
import './DeliverySchedulePage.css';

export const DeliverySchedulePage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedPlan = location.state?.selectedPlan;
  
  // Redirect if no plan was selected
  React.useEffect(() => {
    if (!selectedPlan) {
      navigate('/subscriptions');
    }
  }, [selectedPlan, navigate]);
  
  // If no plan data, show loading or redirect prompt
  if (!selectedPlan) {
    return (
      <div className="delivery-schedule-page">
        <div className="delivery-schedule-page__loading">
          <p>Please select a subscription plan first.</p>
          <button 
            onClick={() => navigate('/subscriptions')}
            className="delivery-schedule-page__redirect-btn"
          >
            View Subscription Plans
          </button>
        </div>
      </div>
    );
  }
  
  const handleDeliveryScheduleComplete = (schedule: any) => {
    // Save the selected schedule with the plan
    const combinedData = {
      plan: selectedPlan,
      schedule: schedule
    };
    
    // In a real app, you'd send this to your API
    console.log('Completed schedule:', combinedData);
    
    // For demo, just store in localStorage
    localStorage.setItem('selectedDeliverySchedule', JSON.stringify(combinedData));
    
    // Navigate to checkout or confirmation
    navigate('/checkout');
  };
  
  return (
    <div className="delivery-schedule-page">
      <div className="delivery-schedule-page__header">
        <h1 className="delivery-schedule-page__title">Schedule Your Deliveries</h1>
        <p className="delivery-schedule-page__description">
          Choose when you'd like to receive your {selectedPlan.name} deliveries.
        </p>
      </div>
      
      <DeliveryTimeSelector
        onComplete={handleDeliveryScheduleComplete}
        packageName={selectedPlan.name}
        totalDeliveries={selectedPlan.flowersPerDelivery || selectedPlan.deliveries || 8}
        duration="4 Weeks"
        bouquetName={selectedPlan.bouquetType || 'Seasonal Bouquet'}
      />
    </div>
  );
};