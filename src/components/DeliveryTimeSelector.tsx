import React, { useState } from 'react';
import { SlCalender, SlClock, SlCheck, SlArrowRight } from 'react-icons/sl';
import './DeliveryTimeSelector.css';

interface DeliveryTimeProps {
  onComplete: (schedule: DeliveryScheduleItem[]) => void;
  packageName: string;
  totalDeliveries: number;
  duration: string;
  bouquetName: string;
}

interface DeliveryScheduleItem {
  week: number;
  day: string;
  time: string;
}

export const DeliveryTimeSelector: React.FC<DeliveryTimeProps> = ({
  onComplete,
  packageName = 'Plus Package',
  totalDeliveries = 10,
  duration = '1 Month',
  bouquetName = 'Summer Bouquet'
}) => {
  const [activeWeek, setActiveWeek] = useState<number>(1);
  const [schedule, setSchedule] = useState<DeliveryScheduleItem[]>([]);
  
  // Calculate deliveries per week (evenly across 4 weeks)
  const weeksInMonth = 4;
  const deliveriesPerWeek: number[] = Array(weeksInMonth).fill(0);
  
  // Calculate base deliveries per week (integer division)
  const baseDeliveriesPerWeek = Math.floor(totalDeliveries / weeksInMonth);
  
  // Calculate remaining deliveries to distribute
  let remainingDeliveries = totalDeliveries - (baseDeliveriesPerWeek * weeksInMonth);
  
  // Fill in the base amount for each week
  deliveriesPerWeek.fill(baseDeliveriesPerWeek);
  
  // Distribute the remaining deliveries, one per week until none remain
  for (let i = 0; i < remainingDeliveries; i++) {
    deliveriesPerWeek[i]++;
  }
  
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  
  const timeSlots = [
    '9:00 AM - 11:00 AM',
    '11:00 AM - 1:00 PM',
    '1:00 PM - 3:00 PM',
    '3:00 PM - 5:00 PM',
    '5:00 PM - 7:00 PM'
  ];
  
  const handleTimeSelection = (week: number, day: string, time: string) => {
    // Check if this time slot is already selected
    if (isTimeSelected(week, day, time)) {
      return;
    }
    
    // Check if we've reached the limit for this week
    const weekSchedule = schedule.filter(item => item.week === week);
    if (weekSchedule.length >= deliveriesPerWeek[week-1]) {
      return;
    }
    
    const newSchedule = [...schedule, { week, day, time }];
    setSchedule(newSchedule);
    
    // Auto-advance to next week if this week is complete
    if (weekSchedule.length + 1 === deliveriesPerWeek[week-1] && week < weeksInMonth) {
      setTimeout(() => setActiveWeek(week + 1), 300);
    }
  };
  
  const removeTimeSelection = (index: number) => {
    const newSchedule = [...schedule];
    newSchedule.splice(index, 1);
    setSchedule(newSchedule);
  };
  
  const isTimeSelected = (week: number, day: string, time: string) => {
    return schedule.some(item => item.week === week && item.day === day && item.time === time);
  };
  
  const getWeekSelectedCount = (week: number) => {
    return schedule.filter(item => item.week === week).length;
  };
  
  const isWeekComplete = (week: number) => {
    return getWeekSelectedCount(week) === deliveriesPerWeek[week-1];
  };
  
  const getTotalSelectedCount = () => {
    return schedule.length;
  };
  
  const isAllComplete = () => {
    return getTotalSelectedCount() === totalDeliveries;
  };

  return (
    <div className="delivery-time-selector">
      {/* Package Summary */}
      <div className="delivery-time-selector__package">
        <div className="delivery-time-selector__package-icon">
          <SlCalender />
        </div>
        <div className="delivery-time-selector__package-details">
          <h3 className="delivery-time-selector__package-name">{packageName}</h3>
          <p className="delivery-time-selector__package-info">
            {bouquetName} • {totalDeliveries} deliveries in {duration}
          </p>
        </div>
        <div className="delivery-time-selector__progress">
          <span className="delivery-time-selector__progress-count">
            {getTotalSelectedCount()}/{totalDeliveries}
          </span>
          <span className="delivery-time-selector__progress-label">Selected</span>
        </div>
      </div>
      
      {/* Week Navigation */}
      <div className="delivery-time-selector__tabs">
        {Array.from({ length: weeksInMonth }, (_, i) => i + 1).map(week => (
          <button 
            key={week} 
            className={`delivery-time-selector__tab ${activeWeek === week ? 'delivery-time-selector__tab--active' : ''} ${isWeekComplete(week) ? 'delivery-time-selector__tab--complete' : ''}`}
            onClick={() => setActiveWeek(week)}
          >
            {isWeekComplete(week) ? (
              <SlCheck className="delivery-time-selector__tab-check" />
            ) : (
              <>Week {week}</>
            )}
            <div className="delivery-time-selector__tab-progress">
              {getWeekSelectedCount(week)}/{deliveriesPerWeek[week-1]}
            </div>
          </button>
        ))}
      </div>
      
      {/* Active Week Selection */}
      <div className="delivery-time-selector__week">
        <div className="delivery-time-selector__week-header">
          <h3 className="delivery-time-selector__week-title">
            <SlCalender className="delivery-time-selector__week-icon" />
            Week {activeWeek}
          </h3>
          <div className="delivery-time-selector__week-counter">
            {getWeekSelectedCount(activeWeek)}/{deliveriesPerWeek[activeWeek-1]} selected
          </div>
        </div>
        
        {/* Selected Times */}
        {getWeekSelectedCount(activeWeek) > 0 && (
          <div className="delivery-time-selector__selected-times">
            <h4 className="delivery-time-selector__selected-title">Selected times:</h4>
            <div className="delivery-time-selector__selected-list">
              {schedule
                .filter(item => item.week === activeWeek)
                .map((item, index) => (
                  <div key={index} className="delivery-time-selector__selected-item">
                    <span>{item.day}, {item.time}</span>
                    <button 
                      onClick={() => removeTimeSelection(
                        schedule.findIndex(s => 
                          s.week === item.week && s.day === item.day && s.time === item.time
                        )
                      )}
                      className="delivery-time-selector__remove-btn"
                    >
                      ×
                    </button>
                  </div>
                ))}
            </div>
          </div>
        )}
        
        {/* Time Selection Grid - Only show if week isn't complete */}
        {!isWeekComplete(activeWeek) && (
          <div className="delivery-time-selector__time-grid">
            <h4 className="delivery-time-selector__time-title">
              <SlClock className="delivery-time-selector__time-icon" />
              Choose {deliveriesPerWeek[activeWeek-1] - getWeekSelectedCount(activeWeek)} more delivery time(s):
            </h4>
            
            <div className="delivery-time-selector__calendar">
              {daysOfWeek.map(day => (
                <div key={day} className="delivery-time-selector__day-column">
                  <div className="delivery-time-selector__day-header">{day}</div>
                  <div className="delivery-time-selector__time-slots">
                    {timeSlots.map(time => (
                      <button
                        key={`${day}-${time}`}
                        className={`delivery-time-selector__time-slot ${
                          isTimeSelected(activeWeek, day, time) ? 'delivery-time-selector__time-slot--selected' : ''
                        }`}
                        onClick={() => handleTimeSelection(activeWeek, day, time)}
                        disabled={isTimeSelected(activeWeek, day, time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Continue Button */}
      <div className="delivery-time-selector__actions">
        <button 
          className="delivery-time-selector__continue-btn"
          disabled={!isAllComplete()}
          onClick={() => onComplete(schedule)}
        >
          Continue to Payment <SlArrowRight className="delivery-time-selector__btn-icon" />
        </button>
      </div>
    </div>
  );
};