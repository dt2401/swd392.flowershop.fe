import React from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';

// Import component styles
import './FlowerCarousel.css';

interface Flower {
  id: string;
  name: string;
  price: number;
  placeholderText: string;
  isSoldOut: boolean;
}

interface FlowerCarouselProps {
  flowers: Flower[];
}

const FlowerCarousel: React.FC<FlowerCarouselProps> = ({ flowers }) => {
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    mode: "free-snap",
    slides: {
      perView: 1,
      spacing: 0,
    },
    breakpoints: {
      "(min-width: 768px)": {
        slides: {
          perView: 1,
          spacing: 0,
        },
      },
    },
  });

  // Group flowers into pages of 8 (2 rows × 4 columns)
  const createPages = () => {
    const pages = [];
    for (let i = 0; i < flowers.length; i += 8) {
      pages.push(flowers.slice(i, i + 8));
    }
    return pages;
  };

  const flowerPages = createPages();

  const goToPrevious = () => {
    instanceRef.current?.prev();
  };

  const goToNext = () => {
    instanceRef.current?.next();
  };

  return (
    <div className="flower-carousel">
      <div ref={sliderRef} className="keen-slider flower-carousel__slider">
        {flowerPages.map((pageFlowers, pageIndex) => (
          <div key={`page-${pageIndex}`} className="keen-slider__slide flower-carousel__slide">
            <div className="flower-carousel__grid">
              {pageFlowers.map((flower, index) => (
                <div 
                  key={`${flower.id}-${pageIndex}-${index}`} 
                  className={`flower-carousel__card ${flower.isSoldOut ? 'flower-carousel__card--sold-out' : ''}`}
                >
                  <div className="flower-carousel__image">
                    <div className="flower-carousel__placeholder">{flower.placeholderText}</div>
                    {flower.isSoldOut && (
                      <span className="flower-carousel__sold-out-badge">SOLD OUT</span>
                    )}
                  </div>
                  <div className="flower-carousel__info">
                    <h3 className="flower-carousel__name">{flower.name}</h3>
                    <div className="flower-carousel__price-container">
                      <p className="flower-carousel__price">${flower.price.toFixed(2)}</p>
                      <button className="flower-carousel__add-to-cart-btn">
                        🛒 ADD TO CART
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {/* Fill empty slots if needed */}
              {pageFlowers.length < 8 && 
                Array.from({ length: 8 - pageFlowers.length }, (_, emptyIndex) => (
                  <div key={`empty-${pageIndex}-${emptyIndex}`} className="flower-carousel__card flower-carousel__card--empty"></div>
                ))
              }
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        className="flower-carousel__arrow flower-carousel__arrow--prev"
        onClick={goToPrevious}
        aria-label="Previous page"
      >
        ←
      </button>
      <button 
        className="flower-carousel__arrow flower-carousel__arrow--next"
        onClick={goToNext}
        aria-label="Next page"
      >
        →
      </button>
    </div>
  );
};

export default FlowerCarousel;
