import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../UI/Button';
import { SlHeart, SlArrowLeft, SlArrowRight } from "react-icons/sl";
import './HeroSection.css';

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  buttonText: string;
  theme: string;
  placeholderText: string;
}

interface HeroSectionProps {
  slides: HeroSlide[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  // Update carousel background when slide changes
  useEffect(() => {
    const carousel = document.querySelector('.home-page__hero-carousel') as HTMLElement;
    if (carousel) {
      const currentTheme = slides[currentSlide].theme;
      if (currentTheme === 'mothers-day') {
        carousel.style.background = 'linear-gradient(135deg, #ffeaa7, #fdcb6e)';
      } else if (currentTheme === 'queen') {
        carousel.style.background = 'linear-gradient(135deg, #e17055, #d63031)';
      }
    }
  }, [currentSlide, slides]);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section className="home-page__hero-carousel">
      <div className="home-page__hero-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className={`home-page__hero home-page__hero--${slides[currentSlide].theme}`}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ 
              duration: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            <motion.div 
              className="home-page__hero-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: 0,
                duration: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            >
              <motion.h1 
                className="home-page__hero-title"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: 0,
                  duration: 0.3,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                {slides[currentSlide].id === 'mothers-day' ? (
                  <>
                    It's <span className="home-page__hero-title--italic">Almost</span><br/>
                    Mom's Day
                  </>
                ) : (
                  <>
                    For the <span className="home-page__hero-title--italic">Queen</span><br/>
                    of Our Lives
                  </>
                )}
              </motion.h1>
              <motion.p 
                className="home-page__hero-subtitle"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: 0,
                  duration: 0.4,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                {slides[currentSlide].subtitle}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: 0,
                  duration: 0.3,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                <Button size="large">
                  {slides[currentSlide].buttonText}
                </Button>
              </motion.div>
            </motion.div>
            <motion.div 
              className="home-page__hero-image"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: 0,
                duration: 0.2,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            >
              <div className={`home-page__hero-placeholder ${slides[currentSlide].theme === 'queen' ? 'home-page__hero-placeholder--purple' : ''}`}>
                <SlHeart className="home-page__flower-icon" />
                {slides[currentSlide].placeholderText}
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <motion.button 
          className="home-page__carousel-arrow home-page__carousel-arrow--prev"
          onClick={prevSlide}
          aria-label="Previous slide"
          whileHover={{ 
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.15)",
            scale: 1.1
          }}
          whileTap={{ opacity: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <SlArrowLeft />
        </motion.button>
        <motion.button 
          className="home-page__carousel-arrow home-page__carousel-arrow--next"
          onClick={nextSlide}
          aria-label="Next slide"
          whileHover={{ 
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.15)",
            scale: 1.1
          }}
          whileTap={{ opacity: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <SlArrowRight />
        </motion.button>

        {/* Bar Indicators */}
        <div className="home-page__carousel-dots">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              className={`home-page__carousel-dot ${currentSlide === index ? 'home-page__carousel-dot--active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              animate={{
                backgroundColor: currentSlide === index 
                  ? "rgba(255, 255, 255, 1)" 
                  : "rgba(255, 255, 255, 0.5)"
              }}
              transition={{ 
                duration: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};