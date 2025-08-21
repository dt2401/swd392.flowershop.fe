import React from 'react';
import { authService } from '../../services/authService';

export const UserStatus: React.FC = () => {
  const user = authService.getCurrentUser();
  
  const handleLogout = () => {
    authService.logout();
    window.location.reload(); // Force reload to update UI
  };
  
  if (!user) {
    return null;
  }
  
  return (
    <div className="user-status">
      <span className="user-status__welcome">Welcome, {user.name}!</span>
      <button className="user-status__logout" onClick={handleLogout}>
        Logout
      </button>
      
      <style>{`
        .user-status {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          background-color: #f9f7f4;
          border-radius: 30px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }
        
        .user-status__welcome {
          font-size: 14px;
          color: #333;
        }
        
        .user-status__logout {
          background: none;
          border: none;
          color: #78716c;
          font-size: 13px;
          cursor: pointer;
          text-decoration: underline;
        }
        
        .user-status__logout:hover {
          color: #57534e;
        }
      `}</style>
    </div>
  );
};