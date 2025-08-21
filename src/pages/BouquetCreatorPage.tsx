import React, { useState, useEffect } from 'react';
import { SlArrowRight, SlOptions, SlRefresh, SlHeart, SlEye } from 'react-icons/sl';
import './BouquetCreatorPage.css';

interface FlowerOption {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  type: string[];
  inStock: boolean;
  featured?: boolean;
}

export const BouquetCreatorPage: React.FC = () => {
  // We'll calculate the max price dynamically from the data
  const [maxPrice, setMaxPrice] = useState<number>(100);
  
  const [filters, setFilters] = useState({
    flowerTypes: [] as string[],
    priceRange: { min: 0, max: 100 }, // Default value, will be updated
    inStock: false
  });
  
  const [displayMode, setDisplayMode] = useState<'grid' | 'list'>('grid');
  const [sortOption, setSortOption] = useState('featured');
  
  const [flowers, setFlowers] = useState<FlowerOption[]>([]);
  const [filteredFlowers, setFilteredFlowers] = useState<FlowerOption[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  
  // Mock flower data
  useEffect(() => {
    const mockFlowers: FlowerOption[] = [
      {
        id: '1',
        name: 'Breath of Spring Bouquet',
        price: 32.0,
        originalPrice: 40.0,
        image: 'https://images.unsplash.com/photo-1561181286-d5b40900762f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Roses', 'Tulips'],
        inStock: true,
        featured: true
      },
      {
        id: '2',
        name: 'Lily Bouquet',
        price: 30.0,
        image: 'https://images.unsplash.com/photo-1599733589089-30ed8acee55b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Lilies'],
        inStock: true
      },
      {
        id: '3',
        name: 'Pink Lily Bouquet',
        price: 25.0,
        originalPrice: 30.0,
        image: 'https://images.unsplash.com/photo-1596438459194-f275f413d6ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Lilies', 'Roses'],
        inStock: true
      },
      {
        id: '4',
        name: 'Practical Iron Plants',
        price: 25.0,
        image: 'https://images.unsplash.com/photo-1595280102482-65d3cf5c1253?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Roses', 'Mixed'],
        inStock: true
      },
      {
        id: '5',
        name: 'Pretty Pink Rose',
        price: 21.0,
        image: 'https://images.unsplash.com/photo-1556807182-1a41132de9d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Roses'],
        inStock: true
      },
      {
        id: '6',
        name: 'Pretty Pink Rose Large',
        price: 25.0,
        image: 'https://images.unsplash.com/photo-1587556930799-8dca6fad6d41?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Roses'],
        inStock: true
      },
      {
        id: '7',
        name: 'Spring Delight',
        price: 45.0,
        image: 'https://images.unsplash.com/photo-1561181286-d5b40900762f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Mixed', 'Orchid'],
        inStock: true
      },
      {
        id: '8',
        name: 'Elegant Orchid Arrangement',
        price: 55.0,
        image: 'https://images.unsplash.com/photo-1566201421919-b94ca3aeb298?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Orchid'],
        inStock: false
      },
      {
        id: '9',
        name: 'Garden Rose Mix',
        price: 35.0,
        originalPrice: 42.0,
        image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Roses', 'Mixed'],
        inStock: true
      },
      {
        id: '10',
        name: 'Summer Tulip Collection',
        price: 28.0,
        image: 'https://images.unsplash.com/photo-1553787434-dd9eb4ea4d25?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        type: ['Tulips'],
        inStock: true
      }
    ];
    
    // Calculate the max price from the data with a 10% buffer
    const highestPrice = Math.max(...mockFlowers.map(flower => flower.price));
    const roundedMaxPrice = Math.ceil(highestPrice * 1.1 / 10) * 10; // Round up to nearest 10
    setMaxPrice(roundedMaxPrice);
    
    // Set flowers data
    setFlowers(mockFlowers);
    
    // Update filters with the correct max price
    setFilters(prev => ({
      ...prev,
      priceRange: { min: 0, max: roundedMaxPrice }
    }));
    
    setDataLoaded(true);
  }, []);

  const allFlowerTypes = ['Roses', 'Lilies', 'Tulips', 'Orchid', 'Mixed'];

  // Apply filters
  const applyFilters = () => {
    if (!flowers.length) return; // Don't filter if no data
    
    let result = [...flowers];
    
    // Filter by flower types
    if (filters.flowerTypes.length > 0) {
      result = result.filter(flower => 
        flower.type.some(type => filters.flowerTypes.includes(type))
      );
    }
    
    // Filter by price range
    result = result.filter(flower => 
      flower.price >= filters.priceRange.min && 
      flower.price <= filters.priceRange.max
    );
    
    // Filter by stock
    if (filters.inStock) {
      result = result.filter(flower => flower.inStock);
    }
    
    // Apply sorting
    switch (sortOption) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-az':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-za':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }
    
    setFilteredFlowers(result);
  };

  // Update filters when changed
  useEffect(() => {
    applyFilters();
  }, [filters, sortOption]);
  
  // Force initial filtering after data is loaded
  useEffect(() => {
    if (dataLoaded) {
      setFilteredFlowers(flowers);
    }
  }, [dataLoaded, flowers]);

  const toggleFlowerType = (type: string) => {
    setFilters(prev => {
      const flowerTypes = prev.flowerTypes.includes(type)
        ? prev.flowerTypes.filter(t => t !== type)
        : [...prev.flowerTypes, type];
      
      return { ...prev, flowerTypes };
    });
  };

  const updatePriceRange = (min: number, max: number) => {
    setFilters(prev => ({
      ...prev,
      priceRange: { min, max }
    }));
  };

  const toggleInStock = () => {
    setFilters(prev => ({
      ...prev,
      inStock: !prev.inStock
    }));
  };

  const resetFilters = () => {
    setFilters({
      flowerTypes: [],
      priceRange: { min: 0, max: 100 },
      inStock: false
    });
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  console.log('BouquetCreatorPage component rendering');
  
  return (
    <div className="bouquet-creator">
      <div className="bouquet-creator__header">
        <div className="bouquet-creator__breadcrumbs">
          <a href="/">Home</a>
          <SlArrowRight className="bouquet-creator__breadcrumb-icon" />
          <span>Create Your Bouquet</span>
        </div>
        <h1 className="bouquet-creator__title">Create Your Bouquet</h1>
      </div>
      
      <div className="bouquet-creator__container">
        <aside className="bouquet-creator__filters">
          <div className="bouquet-creator__filters-header">
            <h2 className="bouquet-creator__filters-title">
              <SlOptions className="bouquet-creator__filters-icon" />
              Filters
            </h2>
            <button 
              className="bouquet-creator__reset-btn"
              onClick={resetFilters}
            >
              <SlRefresh className="bouquet-creator__reset-icon" />
              Reset
            </button>
          </div>
          
          {/* Availability Filter */}
          <div className="bouquet-creator__filter-section">
            <h3 className="bouquet-creator__filter-title">Availability</h3>
            <label className="bouquet-creator__checkbox">
              <input 
                type="checkbox" 
                checked={filters.inStock}
                onChange={toggleInStock}
              />
              <span className="bouquet-creator__checkbox-label">In stock ({flowers.filter(f => f.inStock).length})</span>
            </label>
            <label className="bouquet-creator__checkbox">
              <input 
                type="checkbox" 
                disabled
                checked={!filters.inStock}
              />
              <span className="bouquet-creator__checkbox-label">Out of stock ({flowers.filter(f => !f.inStock).length})</span>
            </label>
          </div>
          
          {/* Price Filter - Updated */}
          <div className="bouquet-creator__filter-section">
            <h3 className="bouquet-creator__filter-title">Price</h3>
            <div className="bouquet-creator__price-slider">
              <input 
                type="range"
                min="0"
                max={maxPrice}
                value={filters.priceRange.max}
                onChange={(e) => updatePriceRange(filters.priceRange.min, parseInt(e.target.value))}
                className="bouquet-creator__range"
              />
              <div className="bouquet-creator__price-inputs">
                <div className="bouquet-creator__price-input">
                  <span>$</span>
                  <input
                    type="number"
                    min="0"
                    max={filters.priceRange.max}
                    value={filters.priceRange.min}
                    onChange={(e) => updatePriceRange(parseInt(e.target.value) || 0, filters.priceRange.max)}
                  />
                </div>
                <span className="bouquet-creator__price-separator">to</span>
                <div className="bouquet-creator__price-input">
                  <span>$</span>
                  <input
                    type="number"
                    min={filters.priceRange.min}
                    max={maxPrice}
                    value={filters.priceRange.max}
                    onChange={(e) => updatePriceRange(filters.priceRange.min, parseInt(e.target.value) || maxPrice)}
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Flower Type Filter */}
          <div className="bouquet-creator__filter-section">
            <h3 className="bouquet-creator__filter-title">Flower Type</h3>
            {allFlowerTypes.map(type => (
              <label key={type} className="bouquet-creator__checkbox">
                <input 
                  type="checkbox" 
                  checked={filters.flowerTypes.includes(type)}
                  onChange={() => toggleFlowerType(type)}
                />
                <span className="bouquet-creator__checkbox-label">
                  {type} ({flowers.filter(f => f.type.includes(type)).length})
                </span>
              </label>
            ))}
          </div>
        </aside>
        
        <main className="bouquet-creator__products">
          <div className="bouquet-creator__products-header">
            <div className="bouquet-creator__product-count">
              {filteredFlowers.length} products
            </div>
            <div className="bouquet-creator__sort">
              <label htmlFor="sort">Sort by:</label>
              <select 
                id="sort"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="bouquet-creator__sort-select"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-az">Name: A-Z</option>
                <option value="name-za">Name: Z-A</option>
              </select>
            </div>
            <div className="bouquet-creator__view-options">
              <button 
                className={`bouquet-creator__view-btn ${displayMode === 'grid' ? 'bouquet-creator__view-btn--active' : ''}`}
                onClick={() => setDisplayMode('grid')}
              >
                <svg viewBox="0 0 20 20" className="bouquet-creator__view-icon">
                  <rect x="1" y="1" width="7" height="7" />
                  <rect x="12" y="1" width="7" height="7" />
                  <rect x="1" y="12" width="7" height="7" />
                  <rect x="12" y="12" width="7" height="7" />
                </svg>
              </button>
              <button
                className={`bouquet-creator__view-btn ${displayMode === 'list' ? 'bouquet-creator__view-btn--active' : ''}`}
                onClick={() => setDisplayMode('list')}
              >
                <svg viewBox="0 0 20 20" className="bouquet-creator__view-icon">
                  <rect x="1" y="1" width="18" height="4" />
                  <rect x="1" y="8" width="18" height="4" />
                  <rect x="1" y="15" width="18" height="4" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className={`bouquet-creator__product-grid ${displayMode === 'list' ? 'bouquet-creator__product-grid--list' : ''}`}>
            {filteredFlowers.length > 0 ? (
              filteredFlowers.map(flower => (
                <div key={flower.id} className="bouquet-creator__product-card">
                  <div className="bouquet-creator__product-image">
                    {!flower.inStock && (
                      <div className="bouquet-creator__sold-out">SOLD OUT</div>
                    )}
                    {flower.originalPrice && (
                      <div className="bouquet-creator__sale-tag">SALE</div>
                    )}
                    <img src={flower.image} alt={flower.name} />
                    
                    <button className="bouquet-creator__quick-view" disabled={!flower.inStock}>
                      <SlEye style={{ marginRight: '6px' }} /> Quick View
                    </button>
                    
                    <button 
                      className={`bouquet-creator__favorite-btn ${favorites.includes(flower.id) ? 'active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        toggleFavorite(flower.id);
                      }}
                    >
                      <SlHeart className="bouquet-creator__favorite-icon" />
                    </button>
                  </div>
                  
                  <div className="bouquet-creator__product-info">
                    <div>
                      <h3 className="bouquet-creator__product-name">{flower.name}</h3>
                      <div className="bouquet-creator__product-price">
                        {flower.originalPrice && (
                          <span className="bouquet-creator__original-price">${flower.originalPrice.toFixed(2)}</span>
                        )}
                        <span className="bouquet-creator__current-price">${flower.price.toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <div className="bouquet-creator__product-actions">
                      <button 
                        className="bouquet-creator__customize-btn"
                        disabled={!flower.inStock}
                      >
                        Customize
                      </button>
                      <button 
                        className="bouquet-creator__add-to-cart-btn"
                        disabled={!flower.inStock}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bouquet-creator__no-results">
                <p>No products match your selected filters.</p>
                <button 
                  className="bouquet-creator__reset-filters-btn"
                  onClick={resetFilters}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};