import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { SlArrowLeft, SlArrowRight, SlMinus, SlPlus, SlStar, SlHeart, SlShareAlt } from 'react-icons/sl';
import './DetailPage.css';

// Define interface for the product
interface RelatedProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
}

interface ProductDetail {
  id: string;
  name: string;
  category?: string;
  sku?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  inStock: boolean;
  rating?: number;
  reviewCount?: number;
  images: string[];
  description?: string;
  specifications?: Array<{name: string, value: string}>;
  type?: string[];
  subscriptionType?: 'free' | 'premium';
  featured?: boolean;
  relatedProducts?: RelatedProduct[];
}

// Add this interface to match the data structure from BouquetStorePage
interface FlowerOption {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  type: string[];
  subscriptionType: 'free' | 'premium';
  inStock: boolean;
  featured?: boolean;
}

export const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  
  // Get the flower data from location state
  const selectedFlower = location.state?.selectedFlower as FlowerOption | undefined;
  
  // Set up state for our product
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isFavorite, setIsFavorite] = useState(false);

  console.log("DetailPage mounted");
  console.log("URL params:", id);
  console.log("Location state:", location.state);

  useEffect(() => {
    console.log("Starting to process flower data");
    
    if (selectedFlower) {
      console.log("Using data from navigation:", selectedFlower);
      // Convert the FlowerOption to ProductDetail
      const productDetail: ProductDetail = {
        id: selectedFlower.id,
        name: selectedFlower.name,
        category: 'FLOWERS',
        sku: `FL-${selectedFlower.id}`,
        price: selectedFlower.price,
        originalPrice: selectedFlower.originalPrice,
        discount: selectedFlower.originalPrice 
          ? selectedFlower.originalPrice - selectedFlower.price 
          : undefined,
        inStock: selectedFlower.inStock,
        rating: 5, // Default rating
        reviewCount: 12, // Default review count
        images: [
          selectedFlower.image,
          // Add additional placeholder images for the gallery
          'https://images.unsplash.com/photo-1557428894-56bcc97113fe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=736&q=80',
          'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80'
        ],
        description: 'A beautiful arrangement of premium flowers, carefully selected and arranged by our expert florists. This bouquet will bring joy and freshness to any space.',
        specifications: [
          { name: 'Flower Types', value: selectedFlower.type.join(', ') },
          { name: 'Colors', value: 'Mixed' },
          { name: 'Height', value: 'Approximately 16 inches' },
          { name: 'Vase', value: 'Optional (not included)' },
          { name: 'Subscription', value: selectedFlower.subscriptionType === 'premium' ? 'Premium' : 'Standard' }
        ],
        // Add related products
        relatedProducts: [
          {
            id: '2',
            name: 'Summer Bouquet',
            price: 30.0,
            image: 'https://images.unsplash.com/photo-1557428894-56bcc97113fe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=736&q=80'
          },
          {
            id: '3',
            name: 'Summer Bouquet',
            price: 36.0,
            originalPrice: 54.0,
            image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=636&q=80'
          },
          {
            id: '4',
            name: 'Pretty Pink Rose',
            price: 25.0,
            image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
          }
        ]
      };
      
      setProduct(productDetail);
      setLoading(false);
    } else if (id) {
      console.log("No flower data passed, fetching by ID:", id);
      // If no data was passed, fetch it based on the ID
      // Implement your API fetch here
      // For now, let's simulate it with a timeout
      setTimeout(() => {
        // Create mock data similar to above
        const mockProduct: ProductDetail = {
          id,
          name: `Bouquet ${id}`,
          category: 'FLOWERS',
          sku: `FL-${id}`,
          price: 40.0,
          originalPrice: 50.0,
          discount: 10.0,
          inStock: true,
          rating: 4,
          reviewCount: 8,
          images: [
            'https://images.unsplash.com/photo-1557428894-56bcc97113fe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=736&q=80',
            'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80'
          ],
          description: 'A beautiful bouquet, fetched by ID.',
          specifications: [
            { name: 'Flower Types', value: 'Roses, Lilies' },
            { name: 'Colors', value: 'Mixed' },
            { name: 'Height', value: 'Approximately 16 inches' },
            { name: 'Vase', value: 'Optional (not included)' },
            { name: 'Subscription', value: 'Standard' }
          ],
          relatedProducts: [
            {
              id: '2',
              name: 'Summer Bouquet',
              price: 30.0,
              image: 'https://images.unsplash.com/photo-1557428894-56bcc97113fe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=736&q=80'
            },
            {
              id: '3',
              name: 'Summer Bouquet',
              price: 36.0,
              originalPrice: 54.0,
              image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=636&q=80'
            },
            {
              id: '4',
              name: 'Pretty Pink Rose',
              price: 25.0,
              image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
            }
          ]
        };
        
        setProduct(mockProduct);
        setLoading(false);
      }, 800);
    } else {
      console.log("No ID or flower data available");
    }
  }, [selectedFlower, id]);

  // Process product data for display
  useEffect(() => {
    if (product) {
      // If we got data from navigation state, we might need to format it
      // For example, calculating discount if it's not already provided
      if (product.originalPrice && !product.discount) {
        const calculatedDiscount = product.originalPrice - product.price;
        setProduct(prev => prev ? {
          ...prev,
          discount: parseFloat(calculatedDiscount.toFixed(2))
        } : prev);
      }
      
      // Handle any other data preparation
    }
  }, [product]);

  const handlePrevImage = () => {
    if (!product) return;
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? product.images.length - 1 : prevIndex - 1
    );
  };

  const handleNextImage = () => {
    if (!product) return;
    setCurrentImageIndex((prevIndex) => 
      prevIndex === product.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    console.log(`Added ${quantity} of ${product.name} to cart`);
    // Implement your cart functionality here
  };

  const handleBuyNow = () => {
    if (!product) return;
    console.log(`Buy now: ${quantity} of ${product.name}`);
    // Implement your checkout functionality here
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  if (loading) {
    return (
      <div className="detail-page">
        <div className="detail-page__loading">
          <div className="detail-page__loading-spinner"></div>
          <p>Loading product details...</p>
        </div>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="detail-page">
        <div className="detail-page__error">
          <h2>Product Not Found</h2>
          <p>Sorry, we couldn't find the product you're looking for.</p>
          <Link to="/bouquet-store" className="detail-page__back-btn">
            Return to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-page__breadcrumbs">
        <Link to="/">Home</Link> / <Link to="/bouquet-store">Flowers</Link> / {product.name}
      </div>
      
      <div className="detail-page__main">
        {/* Product Image Gallery */}
        <div className="detail-page__gallery">
          <div className="detail-page__main-image-container">
            <button 
              className="detail-page__gallery-nav detail-page__gallery-nav--prev"
              onClick={handlePrevImage}
              aria-label="Previous image"
            >
              <SlArrowLeft />
            </button>
            <img 
              src={product.images[currentImageIndex]} 
              alt={product.name}
              className="detail-page__main-image"
            />
            <button 
              className="detail-page__gallery-nav detail-page__gallery-nav--next"
              onClick={handleNextImage}
              aria-label="Next image"
            >
              <SlArrowRight />
            </button>
          </div>
          
          <div className="detail-page__thumbnails">
            {product.images.map((image, index) => (
              <button
                key={index}
                className={`detail-page__thumbnail ${currentImageIndex === index ? 'detail-page__thumbnail--active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
                aria-label={`View image ${index + 1}`}
              >
                <img src={image} alt={`${product.name} thumbnail ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>
        
        {/* Product Information */}
        <div className="detail-page__info">
          <div className="detail-page__category">{product.category || 'FLOWERS'}</div>
          <h1 className="detail-page__name">{product.name}</h1>
          
          <div className="detail-page__sku">
            SKU: <span>{product.sku}</span>
          </div>
          
          <div className="detail-page__stock-status">
            {product.inStock ? (
              <span className="detail-page__in-stock">In stock</span>
            ) : (
              <span className="detail-page__out-of-stock">Out of stock</span>
            )}
          </div>
          
          <div className="detail-page__ratings">
            <div className="detail-page__stars">
              {[...Array(5)].map((_, i) => (
                <SlStar 
                  key={i} 
                  className={i < (product.rating ?? 0) ? 'detail-page__star--filled' : 'detail-page__star'} 
                />
              ))}
            </div>
            <a href="#reviews" className="detail-page__reviews-link">
              {product.reviewCount} reviews
            </a>
          </div>
          
          <div className="detail-page__price-container">
            <span className="detail-page__price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <>
                <span className="detail-page__original-price">${product.originalPrice.toFixed(2)}</span>
                {typeof product.discount === 'number' && (
                  <span className="detail-page__discount">SAVE ${product.discount.toFixed(2)}</span>
                )}
              </>
            )}
          </div>
          
          <div className="detail-page__quantity">
            <label>Quantity</label>
            <div className="detail-page__quantity-selector">
              <button 
                className="detail-page__quantity-btn" 
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
              >
                <SlMinus />
              </button>
              <input 
                type="number" 
                className="detail-page__quantity-input" 
                value={quantity} 
                onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                min="1"
              />
              <button 
                className="detail-page__quantity-btn"
                onClick={() => handleQuantityChange(quantity + 1)}
              >
                <SlPlus />
              </button>
            </div>
          </div>
          
          <div className="detail-page__actions">
            <button 
              className="detail-page__add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              ADD TO CART
            </button>
            
            <button 
              className="detail-page__buy-now-btn"
              onClick={handleBuyNow}
              disabled={!product.inStock}
            >
              BUY IT NOW
            </button>
          </div>
          
          <div className="detail-page__social-actions">
            <button 
              className={`detail-page__favorite-btn ${isFavorite ? 'detail-page__favorite-btn--active' : ''}`} 
              onClick={handleToggleFavorite}
            >
              <SlHeart /> {isFavorite ? 'Added to Wishlist' : 'Add to Wishlist'}
            </button>
            
            <button className="detail-page__share-btn">
              <SlShareAlt /> Share
            </button>
          </div>
        </div>
      </div>
      
      {/* Product Details Tabs */}
      <div className="detail-page__tabs">
        <div className="detail-page__tab-buttons">
          <button 
            className={`detail-page__tab-btn ${activeTab === 'description' ? 'detail-page__tab-btn--active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            DESCRIPTION
          </button>
          <button 
            className={`detail-page__tab-btn ${activeTab === 'custom' ? 'detail-page__tab-btn--active' : ''}`}
            onClick={() => setActiveTab('custom')}
          >
            CUSTOM
          </button>
          <button 
            className={`detail-page__tab-btn ${activeTab === 'review' ? 'detail-page__tab-btn--active' : ''}`}
            onClick={() => setActiveTab('review')}
          >
            REVIEW
          </button>
        </div>
        
        <div className="detail-page__tab-content">
          {activeTab === 'description' && (
            <div className="detail-page__description">
              <p>{product.description}</p>
              <div className="detail-page__specifications">
                <h3>Specifications</h3>
                <table className="detail-page__specs-table">
                  <tbody>
                    {product.specifications?.map((spec, index) => (
                      <tr key={index}>
                        <td>{spec.name}</td>
                        <td>{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {activeTab === 'custom' && (
            <div className="detail-page__custom">
              <h3>Customize Your Bouquet</h3>
              <p>Choose from additional options to make this arrangement truly special:</p>
              <div className="detail-page__custom-options">
                <div className="detail-page__custom-option">
                  <input type="checkbox" id="vase-upgrade" />
                  <label htmlFor="vase-upgrade">Upgrade to Premium Vase (+$10)</label>
                </div>
                <div className="detail-page__custom-option">
                  <input type="checkbox" id="add-chocolates" />
                  <label htmlFor="add-chocolates">Add Box of Chocolates (+$15)</label>
                </div>
                <div className="detail-page__custom-option">
                  <input type="checkbox" id="add-card" />
                  <label htmlFor="add-card">Add Gift Card (+$5)</label>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'review' && (
            <div className="detail-page__reviews" id="reviews">
              <div className="detail-page__reviews-summary">
                <div className="detail-page__reviews-avg">
                  <span className="detail-page__reviews-score">5.0</span>
                  <div className="detail-page__reviews-stars">
                    {[...Array(5)].map((_, i) => (
                      <SlStar key={i} className="detail-page__star--filled" />
                    ))}
                  </div>
                  <span className="detail-page__reviews-count">Based on {product.reviewCount} reviews</span>
                </div>
                
                <button className="detail-page__write-review-btn">
                  Write a review
                </button>
              </div>
              
              <div className="detail-page__review-list">
                <div className="detail-page__review">
                  <div className="detail-page__review-header">
                    <span className="detail-page__reviewer">Jane D.</span>
                    <div className="detail-page__review-stars">
                      {[...Array(5)].map((_, i) => (
                        <SlStar key={i} className="detail-page__star--filled" />
                      ))}
                    </div>
                    <span className="detail-page__review-date">July 15, 2023</span>
                  </div>
                  <p className="detail-page__review-text">
                    Beautiful arrangement that arrived on time. The recipient was very happy with the quality and freshness of the flowers.
                  </p>
                </div>
                
                <div className="detail-page__review">
                  <div className="detail-page__review-header">
                    <span className="detail-page__reviewer">Michael S.</span>
                    <div className="detail-page__review-stars">
                      {[...Array(5)].map((_, i) => (
                        <SlStar key={i} className={i < 4 ? 'detail-page__star--filled' : 'detail-page__star'} />
                      ))}
                    </div>
                    <span className="detail-page__review-date">June 22, 2023</span>
                  </div>
                  <p className="detail-page__review-text">
                    Great value for the price. Flowers lasted over a week. Would order again.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Shipping Info */}
      <div className="detail-page__info-bar">
        <div className="detail-page__info-item">
          <div className="detail-page__info-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M16 2v4M8 2v4M2 10h20" />
            </svg>
          </div>
          <div className="detail-page__info-content">
            <h4>Shipping & Returns</h4>
            <p>Free shipping on orders over $50</p>
          </div>
        </div>
        
        <div className="detail-page__info-item">
          <div className="detail-page__info-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="detail-page__info-content">
            <h4>Warranty</h4>
            <p>Freshness guarantee for 7 days</p>
          </div>
        </div>
        
        <div className="detail-page__info-item">
          <div className="detail-page__info-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4l3 3" />
            </svg>
          </div>
          <div className="detail-page__info-content">
            <h4>Secure Payment</h4>
            <p>Multiple payment options available</p>
          </div>
        </div>
      </div>
      
      {/* Featured Products */}
      {/* {product.relatedProducts && product.relatedProducts.length > 0 && (
        <div className="detail-page__featured">
          <h2 className="detail-page__featured-title">Featured products</h2>
          
          <div className="detail-page__featured-grid">
            {product.relatedProducts.map((relatedProduct) => (
              <div key={relatedProduct.id} className="detail-page__featured-product">
                <Link to={`/detail/${relatedProduct.id}`} className="detail-page__featured-link">
                  <div className="detail-page__featured-image-container">
                    <img 
                      src={relatedProduct.image} 
                      alt={relatedProduct.name}
                      className="detail-page__featured-image"
                    />
                  </div>
                  <h3 className="detail-page__featured-name">{relatedProduct.name}</h3>
                  <div className="detail-page__featured-price">
                    <span className="detail-page__featured-current-price">${relatedProduct.price.toFixed(2)}</span>
                    {relatedProduct.originalPrice && (
                      <span className="detail-page__featured-original-price">${relatedProduct.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )} */}
    </div>
  );
};