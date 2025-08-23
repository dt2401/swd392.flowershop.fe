// Home Page Component (Page-level Component Pattern)
import React, { useState } from 'react';
import { Button } from '../components/UI/Button';
import FlowerCarousel from '../components/FlowerCarousel';
import { HeroSection } from '../components/sections/HeroSection';
import { PromotionalBannerSection } from '../components/sections/PromotionalBannerSection';
import { SpringCollectionSection } from '../components/sections/SpringCollectionSection';
import { FreshlyPickedSection } from '../components/sections/FreshlyPickedSection';
import './HomePage.css';
import { 
  SlBubble,
  SlPhone,
  SlEnvolope,
  SlCreditCard,
  SlStar,
  SlHeart,
  SlHandbag
} from "react-icons/sl";
import { SubscriptionCard } from '../components/SubscriptionCard';
import { SubscriptionPage } from './SubscriptionPage';

interface HomePageProps {}

export const HomePage: React.FC<HomePageProps> = () => {
  const [email, setEmail] = useState<string>('');

  const heroSlides = [
    {
      id: 'mothers-day',
      title: "It's Almost Mom's Day",
      subtitle: "Celebrate Mom with Beautiful Flowers.",
      buttonText: "SHOP MOTHER'S DAY ›",
      theme: 'mothers-day',
      placeholderText: "Beautiful Mother's Day Flowers"
    },
    {
      id: 'queen',
      title: "For the Queen of Our Lives",
      subtitle: "Celebrate Mom with Beautiful Flowers.",
      buttonText: "PLAN YOUR SURPRISE ›",
      theme: 'queen',
      placeholderText: "Purple Flower Arrangements"
    }
  ];

  const featuredFlowers = [
    {
      id: 'summer-bouquet-1',
      name: 'Summer Bouquet',
      price: 30.00,
      placeholderText: 'Summer Bouquet',
      isSoldOut: false
    },
    {
      id: 'pretty-pink-rose',
      name: 'Pretty Pink Rose',
      price: 25.00,
      placeholderText: 'Pretty Pink Rose',
      isSoldOut: false
    },
    {
      id: 'summer-bouquet-2',
      name: 'Summer Bouquet',
      price: 20.00,
      placeholderText: 'Summer Bouquet',
      isSoldOut: true
    },
    {
      id: 'lily-bouquet',
      name: 'Lily Bouquet',
      price: 30.00,
      placeholderText: 'Lily Bouquet',
      isSoldOut: false
    },
    {
      id: 'white-elegance',
      name: 'White Elegance',
      price: 35.00,
      placeholderText: 'White Elegance',
      isSoldOut: false
    },
    {
      id: 'mixed-colors',
      name: 'Mixed Colors',
      price: 28.00,
      placeholderText: 'Mixed Colors',
      isSoldOut: true
    },
    {
      id: 'pink-delight',
      name: 'Pink Delight',
      price: 32.00,
      placeholderText: 'Pink Delight',
      isSoldOut: false
    },
    {
      id: 'purple-romance',
      name: 'Purple Romance',
      price: 38.00,
      placeholderText: 'Purple Romance',
      isSoldOut: false
    },
    {
      id: 'purple-romance',
      name: 'Purple Romance',
      price: 38.00,
      placeholderText: 'Purple Romance',
      isSoldOut: false
    },
    {
      id: 'purple-romance',
      name: 'Purple Romance',
      price: 38.00,
      placeholderText: 'Purple Romance',
      isSoldOut: false
    },
    {
      id: 'purple-romance',
      name: 'Purple Romance',
      price: 38.00,
      placeholderText: 'Purple Romance',
      isSoldOut: false
    }
  ];

  const freshlyPickedFlowers = [
    {
      id: 'spring-mix',
      name: 'Spring Mix',
      price: 45.00,
      placeholderText: 'Colorful Mixed Bouquet',
      isSoldOut: false,
      icon: SlHeart
    },
    {
      id: 'pure-elegance',
      name: 'Pure Elegance',
      price: 55.00,
      placeholderText: 'White Rose Bouquet',
      isSoldOut: false,
      icon: SlStar
    },
    {
      id: 'royal-purple',
      name: 'Royal Purple',
      price: 60.00,
      placeholderText: 'Purple Rose Bouquet',
      isSoldOut: false,
      icon: SlHeart
    }
  ];

  const springCollectionImages = [
    {
      id: 'spring-1',
      placeholderText: 'Beautiful Spring Bouquet with Mixed Flowers',
      icon: SlHeart
    },
    {
      id: 'spring-2',
      placeholderText: 'Elegant Rose Collection',
      icon: SlStar
    },
    {
      id: 'spring-3',
      placeholderText: 'Premium Seasonal Arrangement',
      icon: SlHeart
    }
  ];

  const handleEmailSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setEmail('');
  };

  const handleAddToCart = (flowerId: string) => {
    console.log('Adding to cart:', flowerId);
  };

  return (
    <div className="home-page__content">
      {/* Promotional Banner */}
      <div className="home-page__promo-banner">
        Save $10 on mother's day flowers with flex delivery <a href="#order">Order Now ›</a>
      </div>

      {/* Hero Section */}
      <HeroSection slides={heroSlides} />

      {/* Promotional Banners */}
      <PromotionalBannerSection />

      {/* Featured Flowers Section */}
      <section className="home-page__featured-flowers">
        <div className="home-page__section-header">
          <span className="home-page__section-label">OUR FLOWERS</span>
          <h2 className="home-page__section-title">Featured Flowers</h2>
        </div>
        <FlowerCarousel flowers={featuredFlowers} />
      </section>

      {/* Spring Collection Section */}
      <SpringCollectionSection images={springCollectionImages} />

      {/* Features Section */}
      <section className="home-page__features">
        <div className="home-page__features-container">
          <div className="home-page__feature">
            <div className="home-page__feature-icon">
              <SlHandbag />
            </div>
            <h3 className="home-page__feature-title">Free Delivery</h3>
            <p className="home-page__feature-description">
              All order over $150, amet minim mollit non deserunt ullamco
            </p>
          </div>
          <div className="home-page__feature">
            <div className="home-page__feature-icon">
              <SlCreditCard />
            </div>
            <h3 className="home-page__feature-title">Secure Payment</h3>
            <p className="home-page__feature-description">
              All cards accepted, amet minim mollit non officia consequat duis enim
            </p>
          </div>
          <div className="home-page__feature">
            <div className="home-page__feature-icon">
              <SlStar />
            </div>
            <h3 className="home-page__feature-title">Text sample</h3>
            <p className="home-page__feature-description">
              Weekend sales amet minim mollit non deserunt consequat sunt
            </p>
          </div>
        </div>
      </section>

      {/* Freshly Picked Section */}
      <FreshlyPickedSection 
        flowers={freshlyPickedFlowers} 
        onAddToCart={handleAddToCart}
      />

      {/* Subscription Card Section */}
      <SubscriptionPage 
        onPlanSelect={(planId: string) => {
          console.log('Selected subscription plan:', planId);
        }}
      />

      {/* Newsletter Signup Section */}
      <section className="home-page__newsletter">
        <div className="home-page__newsletter-container">
          <div className="home-page__newsletter-image">
            <div className="home-page__newsletter-placeholder">
              <SlHeart className="home-page__flower-icon" />
              Beautiful Spring Bouquet
            </div>
          </div>
          <div className="home-page__newsletter-content">
            <span className="home-page__newsletter-label">Join Our Mailing List</span>
            <h2 className="home-page__newsletter-title">
              Want More? Sign Up<br/>
              For Discounts
            </h2>
            <form className="home-page__newsletter-form" onSubmit={handleEmailSubscribe}>
              <input
                type="email"
                placeholder="Your Email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="home-page__newsletter-input"
                required
              />
              <div className="home-page__newsletter-btn">
                <Button type="submit">
                  SUBSCRIBE ›
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Customer Support Section */}
      <section className="home-page__support">
        <div className="home-page__support-container">
          <h2 className="home-page__support-title">
            We're Here to Help! With 24/7 Customer Support
          </h2>
          <div className="home-page__support-contact">
            <div className="home-page__support-item">
              <SlBubble className="home-page__support-icon" />
              <span>Chat with us</span>
            </div>
            <div className="home-page__support-item">
              <SlPhone className="home-page__support-icon" />
              <span>1-800-123-4567</span>
            </div>
            <div className="home-page__support-item">
              <SlEnvolope className="home-page__support-icon" />
              <span>contact@example.com</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
