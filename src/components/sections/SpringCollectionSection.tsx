import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlHeart, SlStar } from "react-icons/sl";
import './SpringCollectionSection.css';

interface SpringCollectionImage {
  id: string;
  placeholderText: string;
  icon: React.ComponentType<any>;
}

interface SpringCollectionSectionProps {
  images: SpringCollectionImage[];
}

export const SpringCollectionSection: React.FC<SpringCollectionSectionProps> = ({ images }) => {
  const [springCollectionSlide, setSpringCollectionSlide] = useState<number>(0);

  const goToSpringSlide = (index: number) => {
    if (index === springCollectionSlide) return;
    setSpringCollectionSlide(index);
  };

  return (
    <section className="home-page__spring-collection">
      <div className="home-page__spring-collection-container">
        <div className="home-page__spring-collection-content">
          <div className="home-page__spring-collection-text">
            <h2 className="home-page__spring-collection-title">
              Spring<br/>
              Collection
            </h2>
            <button className="home-page__spring-collection-btn">
              SHOP SPRING FLOWERS ›
            </button>
          </div>
          <div className="home-page__spring-collection-image">
            <motion.div 
              className="home-page__spring-collection-slides"
              animate={{ x: `${-springCollectionSlide * 33.333}%` }}
              transition={{ 
                type: "spring", 
                duration: 0.1
              }}
            >
              {images.map((image, index) => (
                <motion.div
                  key={image.id}
                  className="home-page__spring-collection-placeholder"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring"}}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      delay: 0 + (index * 0.1),
                      type: "spring",
                    }}
                  >
                    {React.createElement(image.icon, { 
                      className: "home-page__flower-icon" 
                    })}
                  </motion.div>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      delay: 0 + (index * 0.1),
                      duration: 0.1
                    }}
                  >
                    {image.placeholderText}
                  </motion.span>
                </motion.div>
              ))}
            </motion.div>
            
            {/* Navigation dots */}
            <div className="home-page__spring-collection-dots">
              {images.map((_, index) => (
                <motion.button
                  key={index}
                  className={`home-page__spring-collection-dot ${springCollectionSlide === index ? 'home-page__spring-collection-dot--active' : ''}`}
                  onClick={() => goToSpringSlide(index)}
                  aria-label={`Go to spring collection slide ${index + 1}`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{
                    backgroundColor: springCollectionSlide === index 
                      ? '#ffffff' 
                      : 'rgba(255, 255, 255, 0.6)'
                  }}
                  transition={{ type: "spring"}}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};