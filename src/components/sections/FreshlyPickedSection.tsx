import React from 'react';
import { SlHeart, SlHandbag } from "react-icons/sl";
import './FreshlyPickedSection.css';

interface FreshlyPickedFlower {
  id: string;
  name: string;
  price: number;
  placeholderText: string;
  isSoldOut: boolean;
  icon: React.ComponentType<any>;
}

interface FreshlyPickedSectionProps {
  flowers: FreshlyPickedFlower[];
  onAddToCart: (flowerId: string) => void;
}

export const FreshlyPickedSection: React.FC<FreshlyPickedSectionProps> = ({ flowers, onAddToCart }) => {
  return (
    <section className="home-page__freshly-picked">
      <div className="home-page__freshly-picked-container">
        <div className="home-page__section-header">
          <span className="home-page__section-label">OUR FLOWERS</span>
          <h2 className="home-page__section-title">Freshly Picked</h2>
        </div>
        
        <div className="home-page__freshly-picked-grid">
          {flowers.map((flower, index) => (
            <div key={flower.id} className="home-page__freshly-picked-item">
              <div className="home-page__freshly-picked-image">
                <div className={`home-page__freshly-picked-placeholder ${index === 1 ? 'home-page__freshly-picked-placeholder--white' : index === 2 ? 'home-page__freshly-picked-placeholder--purple' : ''}`}>
                  {React.createElement(flower.icon, { className: "home-page__flower-icon" })}
                  {flower.placeholderText}
                </div>

              </div>
              <div className="home-page__freshly-picked-content">
                <h3 className="home-page__freshly-picked-name">{flower.name}</h3>
                <div className="home-page__freshly-picked-price-container">
                    <p className="home-page__freshly-picked-price">${flower.price.toFixed(2)}</p>
                    <button className="home-page__freshly-picked-add-to-cart-btn">
                        🛒 ADD TO CART
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};