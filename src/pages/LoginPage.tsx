import React, { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { authService } from '../services/authService';
import './LoginPage.css';

interface LoginPageProps {
  onLoginSuccess?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Check if user is already logged in
  useEffect(() => {
    if (authService.isLoggedIn()) {
      setSuccessMessage('You are already logged in');
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await authService.login({ email, password });
      
      if (response.success) {
        setSuccessMessage(`Login successful! Welcome, ${response.user?.name}`);
        
        // Clear form
        setEmail('');
        setPassword('');
        
        // Optional callback
        if (onLoginSuccess) {
          setTimeout(() => onLoginSuccess(), 1000);
        }
      } else {
        setError(response.error || 'Login failed');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    setError(null);
    setSuccessMessage('Google authentication is not implemented in this demo');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-form-section">
          <div className="login-form-wrapper">
            <div className="leaf-decoration leaf-top-left"></div>
            <div className="leaf-decoration leaf-bottom-right"></div>

            <h1 className="login-title">Welcome back</h1>
            <p className="login-subtitle">Welcome back! Please enter your details</p>

            <div className="login-notifications">
              {error && (
                <div className="login-message login-error">
                  <button className="login-message-close" onClick={() => setError(null)}>×</button>
                  {error}
                </div>
              )}
              
              {successMessage && (
                <div className="login-message login-success">
                  <button className="login-message-close" onClick={() => setSuccessMessage(null)}>×</button>
                  {successMessage}
                </div>
              )}
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>

              <div className="forgot-password">
                <a href="/forgot-password">Forgot password</a>
              </div>

              <button 
                type="submit" 
                className={`signin-button ${loading ? 'signin-button--loading' : ''}`}
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>

              <button 
                type="button" 
                className="google-signin-button"
                onClick={handleGoogleSignIn}
                disabled={loading}
              >
                <FcGoogle className="google-icon" />
                Sign in with Google
              </button>

              <div className="signup-prompt">
                Don't have an account? <a href="/signup">Sign up for free</a>
              </div>
            </form>
          </div>
        </div>

        <div className="login-image-section">
          {/* Image is applied via CSS background */}
        </div>
      </div>
    </div>
  );
};