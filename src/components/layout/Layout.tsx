import React from 'react';
import { 
  SlMagnifier, 
  SlHandbag, 
  SlEye,
  SlSocialFacebook,
  SlSocialInstagram,
  SlSocialPintarest,
  SlSocialYoutube,
  SlCreditCard
} from "react-icons/sl";
import { UserAccountDropdown } from '../UI/UserAccountDropdown';

interface LayoutProps {
  children: React.ReactNode;
  onLoginClick: () => void;
  onProfileClick: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  onLoginClick,
  onProfileClick 
}) => {
  return (
    <>
      {/* Navigation Header */}
      <nav className="home-page__nav">
        <div className="home-page__nav-container">
          <div className="home-page__logo">
            <SlEye className="home-page__logo-icon" />
            <span className="home-page__logo-text">ROSAA</span>
          </div>
          <div className="home-page__nav-links">
            <a href="/" className="home-page__nav-link">HOME</a>
            <a href="/shop" className="home-page__nav-link">SHOP</a>
            <a href="/create-bouquet" className="home-page__nav-link">CREATE BOUQUET</a>
            <a href="/blog" className="home-page__nav-link">BLOG</a>
            <a href="/contact" className="home-page__nav-link">CONTACT</a>
          </div>
          <div className="home-page__nav-actions">
            <button className="home-page__search">
              <SlMagnifier />
            </button>
            <UserAccountDropdown 
              onLoginClick={onLoginClick} 
              onProfileClick={onProfileClick} 
            />
            <button className="home-page__cart">
              <SlHandbag />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="home-page__footer">
        <div className="home-page__footer-container">
          <div className="home-page__footer-content">
            <div className="home-page__footer-brand">
              <div className="home-page__footer-logo">
                <SlEye className="home-page__footer-logo-icon" />
                <span className="home-page__footer-logo-text">ROSAA</span>
                <span className="home-page__footer-established">ESTD 1969</span>
              </div>
              <p className="home-page__footer-tagline">Follow us on social media</p>
              <div className="home-page__footer-social">
                <a href="#" className="home-page__footer-social-link">
                  <SlSocialFacebook />
                </a>
                <a href="#" className="home-page__footer-social-link">
                  <SlSocialInstagram />
                </a>
                <a href="#" className="home-page__footer-social-link">
                  <SlSocialPintarest />
                </a>
                <a href="#" className="home-page__footer-social-link">
                  <SlSocialYoutube />
                </a>
              </div>
            </div>

            <div className="home-page__footer-column">
              <h3 className="home-page__footer-column-title">INFORMATION</h3>
              <ul className="home-page__footer-links">
                <li><a href="#" className="home-page__footer-link">About Us</a></li>
                <li><a href="#" className="home-page__footer-link">Contact</a></li>
                <li><a href="#" className="home-page__footer-link">Careers</a></li>
                <li><a href="#" className="home-page__footer-link">Blog</a></li>
                <li><a href="#" className="home-page__footer-link">Privacy Policy</a></li>
                <li><a href="#" className="home-page__footer-link">Terms & Conditions</a></li>
              </ul>
            </div>

            <div className="home-page__footer-column">
              <h3 className="home-page__footer-column-title">COMMUNITY</h3>
              <ul className="home-page__footer-links">
                <li><a href="#" className="home-page__footer-link">Flower Care</a></li>
                <li><a href="#" className="home-page__footer-link">Help Center</a></li>
                <li><a href="#" className="home-page__footer-link">Shipping</a></li>
                <li><a href="#" className="home-page__footer-link">Account</a></li>
                <li><a href="#" className="home-page__footer-link">Accessibility</a></li>
              </ul>
            </div>

            <div className="home-page__footer-column">
              <h3 className="home-page__footer-column-title">SHOP</h3>
              <ul className="home-page__footer-links">
                <li><a href="#" className="home-page__footer-link">All Products</a></li>
                <li><a href="#" className="home-page__footer-link">Flowers</a></li>
                <li><a href="#" className="home-page__footer-link">Plants</a></li>
                <li><a href="#" className="home-page__footer-link">Gifts</a></li>
                <li><a href="#" className="home-page__footer-link">Spring Flowers</a></li>
                <li><a href="#" className="home-page__footer-link">Mother's Day</a></li>
              </ul>
            </div>

            <div className="home-page__footer-column">
              <h3 className="home-page__footer-column-title">&nbsp;</h3>
              <ul className="home-page__footer-links">
                <li><a href="#" className="home-page__footer-link">Same Day Flowers</a></li>
                <li><a href="#" className="home-page__footer-link">Spring Flowers</a></li>
                <li><a href="#" className="home-page__footer-link">Easter Sunday</a></li>
                <li><a href="#" className="home-page__footer-link">Admin Day</a></li>
                <li><a href="#" className="home-page__footer-link">Discounts and Coupons</a></li>
              </ul>
            </div>
          </div>

          <div className="home-page__footer-bottom">
            <div className="home-page__footer-copyright">
              <span>@Copyright © 2023 </span>
              <span className="home-page__footer-brand-name">Ap Rosaa</span>
              <span>. All rights reserved.</span>
            </div>
            <div className="home-page__footer-payments">
              <SlCreditCard className="home-page__payment-icon" />
              <SlCreditCard className="home-page__payment-icon" />
              <SlCreditCard className="home-page__payment-icon" />
              <SlCreditCard className="home-page__payment-icon" />
              <SlCreditCard className="home-page__payment-icon" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};