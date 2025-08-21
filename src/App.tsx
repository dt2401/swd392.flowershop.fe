import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage } from './pages/LoginPage';
import { BouquetCreatorPage } from './pages/BouquetCreatorPage'; // Ensure this import is correct
import { Layout } from './components/layout/Layout';
import { authService } from './services/authService';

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
          path="/create-bouquet" 
          element={
            <Layout 
              onLoginClick={handleLoginClick}
              onProfileClick={handleProfileClick}
            >
              <BouquetCreatorPage />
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
