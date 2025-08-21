import React, { useState, useRef, useEffect } from 'react';
import { SlUser, SlLogin, SlLogout, SlUserFollow } from 'react-icons/sl';
import { authService } from '../../services/authService';
import './UserAccountDropdown.css';

interface UserAccountDropdownProps {
  onLoginClick: () => void;
  onProfileClick: () => void;
}

export const UserAccountDropdown: React.FC<UserAccountDropdownProps> = ({ 
  onLoginClick,
  onProfileClick
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const user = authService.getCurrentUser();
  
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  
  const handleLogout = () => {
    authService.logout();
    setIsOpen(false);
    window.location.reload(); // Refresh to update UI
  };
  
  const handleProfileClick = () => {
    setIsOpen(false);
    onProfileClick(); // Call the passed in function
  };
  
  const handleLoginClick = () => {
    setIsOpen(false);
    onLoginClick();
  };
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  return (
    <div className="user-account-dropdown" ref={dropdownRef}>
      <button 
        className={`home-page__account ${isOpen ? 'home-page__account--active' : ''}`} 
        onClick={toggleDropdown}
        aria-label="Account"
        aria-expanded={isOpen}
      >
        <SlUser />
      </button>
      
      {isOpen && (
        <div className="user-account-dropdown__menu">
          {user ? (
            <>
              <div className="user-account-dropdown__user-info">
                <span className="user-account-dropdown__greeting">
                  Hello, {user.name}
                </span>
                <span className="user-account-dropdown__email">{user.email}</span>
              </div>
              <button 
                className="user-account-dropdown__item" 
                onClick={handleProfileClick}
              >
                <SlUserFollow className="user-account-dropdown__icon" />
                <span>My Profile</span>
              </button>
              <button 
                className="user-account-dropdown__item" 
                onClick={handleLogout}
              >
                <SlLogout className="user-account-dropdown__icon" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <button 
              className="user-account-dropdown__item" 
              onClick={handleLoginClick}
            >
              <SlLogin className="user-account-dropdown__icon" />
              <span>Login / Register</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};