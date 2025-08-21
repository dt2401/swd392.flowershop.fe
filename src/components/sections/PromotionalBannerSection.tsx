import React from 'react';
import { SlStar } from "react-icons/sl";
import './PromotionalBannerSection.css';

export const PromotionalBannerSection: React.FC = () => {
  return (
    <section className="home-page__promotional-banners">
      <div className="home-page__banners-grid">
        <div className="home-page__promo-card home-page__promo-card--large">
          <div className="home-page__promo-image">
            <div className="home-page__promo-placeholder">
              <SlStar className="home-page__flower-icon" />
              Beautiful Mixed Bouquet
            </div>
          </div>
          <div className="home-page__promo-content">
            <span className="home-page__promo-label">UP TO 15% OFF</span>
            <h3 className="home-page__promo-title">
              <span className="home-page__promo-title--accent">Beautiful</span><br/>
              Bouquets
            </h3>
            <button className="home-page__promo-btn">SHOP NOW ›</button>
          </div>
        </div>

        <div className="home-page__promo-card">
          <div className="home-page__promo-image">
            <div className="home-page__promo-placeholder">
              <SlStar className="home-page__flower-icon" />
              Red Tulips
            </div>
          </div>
          <div className="home-page__promo-content">
            <span className="home-page__promo-label">FLOWERING ELEGANCE</span>
            <h3 className="home-page__promo-title">
              <span className="home-page__promo-title--accent">New Season</span><br/>
              Tulips
            </h3>
            <button className="home-page__promo-btn">SHOP NOW ›</button>
          </div>
        </div>

        <div className="home-page__promo-card">
          <div className="home-page__promo-image">
            <div className="home-page__promo-placeholder">
              <SlStar className="home-page__flower-icon" />
              Yellow Flowers
            </div>
          </div>
          <div className="home-page__promo-content">
            <span className="home-page__promo-label">SPECIAL OFFER</span>
            <h3 className="home-page__promo-title">
              For the<br/>
              <span className="home-page__promo-title--accent">Flower Lover</span>
            </h3>
            <button className="home-page__promo-btn">SHOP NOW ›</button>
          </div>
        </div>
      </div>
    </section>
  );
};