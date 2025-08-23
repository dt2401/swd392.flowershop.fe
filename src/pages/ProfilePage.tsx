import React, { useState, useEffect } from 'react';
import { SlUser, SlEnvolope, SlPhone, SlLocationPin, SlBasket, SlLogout } from 'react-icons/sl';
import { motion, AnimatePresence } from 'framer-motion'; // Add this import
import { authService } from '../services/authService';
import './ProfilePage.css';

export const ProfilePage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('personal');
  const [user, setUser] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  useEffect(() => {
    // Get user from auth service
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setFormData({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        address: currentUser.address || '',
      });
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = () => {
    // In a real app, you would save to your backend here
    // setUser(prev => ({
    //   ...prev,
    //   ...formData
    // }));
    setIsEditing(false);
  };

  const handleLogout = () => {
    authService.logout();
    window.location.href = '/'; // Redirect to home page
  };

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-loading">Loading user profile...</div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-sidebar">
          <div className="profile-avatar-container">
            <div className="profile-avatar">
              {user.name?.charAt(0) || user.email?.charAt(0) || 'U'}
            </div>
            <h3 className="profile-name">{user.name || user.email?.split('@')[0]}</h3>
            <p className="profile-member-since">Member since August 2023</p>
          </div>

          <nav className="profile-nav">
            <button 
              className={`profile-nav-item ${activeSection === 'personal' ? 'profile-nav-item--active' : ''}`}
              onClick={() => setActiveSection('personal')}
            >
              <SlUser className="profile-nav-icon" />
              <span>Personal Info</span>
            </button>
            <button 
              className={`profile-nav-item ${activeSection === 'orders' ? 'profile-nav-item--active' : ''}`}
              onClick={() => setActiveSection('orders')}
            >
              <SlBasket className="profile-nav-icon" />
              <span>My Orders</span>
            </button>
          </nav>

          <div className="profile-sidebar-footer">
            <button className="profile-logout-btn" onClick={handleLogout}>
              <SlLogout className="profile-logout-icon" />
              <span>Sign Out</span>
            </button>
          </div>

          <div className="leaf-decoration leaf-top-left"></div>
          <div className="leaf-decoration leaf-bottom-right"></div>
        </div>
        
        <div className="profile-content">
          {activeSection === 'personal' && (
            <div className="profile-section profile-personal">
              <div className="profile-section-header">
                <h2 className="profile-section-title">Personal Information</h2>
                <button 
                  className="profile-edit-btn" 
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>

              {/* Add AnimatePresence to handle the animation of components that are added/removed */}
              <AnimatePresence mode="wait">
                {isEditing ? (
                  <motion.div 
                    className="profile-edit-form"
                    key="edit-form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="profile-form-row">
                      <div className="profile-form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="profile-form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="profile-form-row">
                      <div className="profile-form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Your phone number"
                        />
                      </div>
                      <div className="profile-form-group">
                        <label htmlFor="address">Default Address</label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="Your address"
                        />
                      </div>
                    </div>
                    <motion.button 
                      className="profile-save-btn" 
                      onClick={handleSaveProfile}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Save Changes
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div 
                    className="profile-info"
                    key="info-cards"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div 
                      className="profile-info-card"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <div className="profile-info-icon">
                        <SlUser />
                      </div>
                      <div className="profile-info-content">
                        <h4>Full Name</h4>
                        <p>{user.name || 'Not set'}</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="profile-info-card"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="profile-info-icon">
                        <SlEnvolope />
                      </div>
                      <div className="profile-info-content">
                        <h4>Email Address</h4>
                        <p>{user.email}</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="profile-info-card"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="profile-info-icon">
                        <SlPhone />
                      </div>
                      <div className="profile-info-content">
                        <h4>Phone Number</h4>
                        <p>{user.phone || 'Not set'}</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="profile-info-card"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="profile-info-icon">
                        <SlLocationPin />
                      </div>
                      <div className="profile-info-content">
                        <h4>Default Address</h4>
                        <p>{user.address || 'Not set'}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {activeSection === 'orders' && (
            <div className="profile-section profile-orders">
              <div className="profile-section-header">
                <h2 className="profile-section-title">My Orders</h2>
                <div className="profile-order-filters">
                  <select className="profile-order-select">
                    <option value="all">All Orders</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>
              </div>

              <div className="profile-empty-state">
                <div className="profile-empty-icon">
                  <SlBasket />
                </div>
                <h3>No Orders Yet</h3>
                <p>You haven't placed any orders yet.</p>
                <button className="profile-shop-btn">Shop Now</button>
              </div>
            </div>
          )}

          {/* {activeSection === 'favorites' && (
            <div className="profile-section profile-favorites">
              <div className="profile-section-header">
                <h2 className="profile-section-title">My Favorites</h2>
              </div>

              <div className="profile-empty-state">
                <div className="profile-empty-icon">
                  <SlHeart />
                </div>
                <h3>No Favorites Yet</h3>
                <p>You haven't added any flowers to your favorites yet.</p>
                <button className="profile-shop-btn">Explore Flowers</button>
              </div>
            </div>
          )}
        
          {activeSection === 'addresses' && (
            <div className="profile-section profile-addresses">
              <div className="profile-section-header">
                <h2 className="profile-section-title">Saved Addresses</h2>
                <button className="profile-add-btn">Add New Address</button>
              </div>

              <div className="profile-empty-state">
                <div className="profile-empty-icon">
                  <SlLocationPin />
                </div>
                <h3>No Saved Addresses</h3>
                <p>You haven't saved any delivery addresses yet.</p>
                <button className="profile-add-btn">Add Address</button>
              </div>
            </div>
          )}
          
          {activeSection === 'password' && (
            <div className="profile-section profile-password">
              <div className="profile-section-header">
                <h2 className="profile-section-title">Change Password</h2>
              </div>

              <div className="profile-password-form">
                <div className="profile-form-group">
                  <label htmlFor="currentPassword">Current Password</label>
                  <input
                    type="password"
                    id="currentPassword"
                    name="currentPassword"
                    placeholder="Enter your current password"
                  />
                </div>
                <div className="profile-form-group">
                  <label htmlFor="newPassword">New Password</label>
                  <input
                    type="password"
                    id="newPassword"
                    name="newPassword"
                    placeholder="Enter new password"
                  />
                </div>
                <div className="profile-form-group">
                  <label htmlFor="confirmPassword">Confirm New Password</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm new password"
                  />
                </div>
                <button className="profile-save-btn">Update Password</button>
              </div>
            </div>
          )}

          {activeSection === 'preferences' && (
            <div className="profile-section profile-preferences">
              <div className="profile-section-header">
                <h2 className="profile-section-title">Account Preferences</h2>
              </div>

              <div className="profile-preferences-options">
                <div className="profile-preference-card">
                  <div className="profile-preference-header">
                    <h3>Email Notifications</h3>
                  </div>
                  <div className="profile-preference-item">
                    <label className="profile-toggle">
                      <input type="checkbox" />
                      <span className="profile-toggle-slider"></span>
                    </label>
                    <div className="profile-preference-text">
                      <h4>Order Updates</h4>
                      <p>Receive notifications about your orders</p>
                    </div>
                  </div>
                  <div className="profile-preference-item">
                    <label className="profile-toggle">
                      <input type="checkbox" />
                      <span className="profile-toggle-slider"></span>
                    </label>
                    <div className="profile-preference-text">
                      <h4>Promotions</h4>
                      <p>Receive special offers and discounts</p>
                    </div>
                  </div>
                  <div className="profile-preference-item">
                    <label className="profile-toggle">
                      <input type="checkbox" />
                      <span className="profile-toggle-slider"></span>
                    </label>
                    <div className="profile-preference-text">
                      <h4>Newsletter</h4>
                      <p>Receive our monthly newsletter</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};