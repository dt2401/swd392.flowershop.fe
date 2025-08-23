import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage } from './pages/LoginPage';
import { BouquetStorePage } from './pages/BouquetStorePage'; // Ensure this import is correct
import { DeliverySchedulePage } from './pages/DeliverySchedulePage';
import { Layout } from './components/layout/Layout';
import { authService } from './services/authService';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { DetailPage } from './pages/DetailPage';

const App: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  const handleLoginSuccess = () => {
    setShowLoginModal(false);
  };

  const handleProfileClick = () => {
    window.location.href = '/profile';
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/" 
          element={
            <Layout 
              onLoginClick={handleLoginClick}
              onProfileClick={handleProfileClick}
            >
              <HomePage />
            </Layout>
          } 
        />
        <Route 
          path="/profile" 
          element={
            authService.isLoggedIn() ? (
              <Layout 
                onLoginClick={handleLoginClick}
                onProfileClick={handleProfileClick}
              >
                <ProfilePage />
              </Layout>
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
        {/* Make sure this route is properly defined */}
        <Route 
          path="/bouquet-store" 
          element={
            <Layout 
              onLoginClick={handleLoginClick}
              onProfileClick={handleProfileClick}
            >
              <BouquetStorePage />
            </Layout>
          } 
        />
        <Route 
          path="/delivery-schedule" 
          element={
            <Layout 
              onLoginClick={handleLoginClick}
              onProfileClick={handleProfileClick}
            >
              <DeliverySchedulePage />
            </Layout>
          } 
        />
        <Route 
          path="/blog" 
          element={
            <Layout 
              onLoginClick={handleLoginClick}
              onProfileClick={handleProfileClick}
            >
              <BlogPage />
            </Layout>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <Layout 
              onLoginClick={handleLoginClick}
              onProfileClick={handleProfileClick}
            >
              <ContactPage />
            </Layout>
          } 
        />
        <Route 
          path="/about" 
          element={
            <Layout 
              onLoginClick={handleLoginClick}
              onProfileClick={handleProfileClick}
            >
              <AboutUsPage />
            </Layout>
          } 
        />
        <Route 
          path="/detail/:id" 
          element={
            <Layout 
              onLoginClick={handleLoginClick}
              onProfileClick={handleProfileClick}
            >
              <DetailPage />
            </Layout>
          } 
        />
      </Routes>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="home-page__login-modal">
          <div className="home-page__login-modal-overlay" onClick={() => setShowLoginModal(false)}></div>
          <div className="home-page__login-modal-content">
            <button className="home-page__login-modal-close" onClick={() => setShowLoginModal(false)}>×</button>
            <LoginPage onLoginSuccess={handleLoginSuccess} />
          </div>
        </div>
      )}
    </BrowserRouter>
  );
};

export default App;
