// Delivery Scheduler Component (Form Component Pattern)
import React, { useState } from 'react';
import { Button } from '../components/UI/Button';
import './DeliveryScheduler.css';

interface DeliverySchedulerProps {
  onSchedule: (date: Date) => void;
  currentDate?: Date;
}

export const DeliveryScheduler: React.FC<DeliverySchedulerProps> = ({ 
  onSchedule, 
  currentDate 
}) => {
  const [selectedDate, setSelectedDate] = useState<string>(
    currentDate ? currentDate.toISOString().split('T')[0] : ''
  );

  // Get next 30 days for delivery options
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Skip Sundays (delivery not available)
      if (date.getDay() !== 0) {
        dates.push(date);
      }
    }
    
    return dates;
  };

  const availableDates = getAvailableDates();

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
  };

  const handleSchedule = () => {
    if (selectedDate) {
      onSchedule(new Date(selectedDate));
    }
  };

  const formatDateForDisplay = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="delivery-scheduler">
      <div className="delivery-scheduler__header">
        <h2 className="delivery-scheduler__title">Schedule Your Delivery</h2>
        <p className="delivery-scheduler__subtitle">
          Choose your preferred delivery date. We deliver Monday through Saturday.
        </p>
      </div>

      <div className="delivery-scheduler__dates">
        {availableDates.slice(0, 14).map((date) => {
          const dateString = date.toISOString().split('T')[0];
          const isSelected = selectedDate === dateString;
          
          return (
            <button
              key={dateString}
              className={`delivery-scheduler__date ${isSelected ? 'delivery-scheduler__date--selected' : ''}`}
              onClick={() => handleDateSelect(dateString)}
            >
              <div className="delivery-scheduler__day">
                {formatDateForDisplay(date)}
              </div>
            </button>
          );
        })}
      </div>

      <div className="delivery-scheduler__custom">
        <label className="delivery-scheduler__label">
          Or select a custom date:
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="delivery-scheduler__input"
          />
        </label>
      </div>

      <div className="delivery-scheduler__actions">
        <Button 
          onClick={handleSchedule} 
          disabled={!selectedDate}
          size="large"
        >
          Schedule Delivery
        </Button>
      </div>
    </div>
  );
};
