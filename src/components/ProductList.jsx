import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

const ProductList = ({ onShowProducts, onShowCart, onShowHome, onShowAbout }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  const plants = {
    'Air Purifying Plants': [
      {
        id: 1,
        name: 'Snake Plant',
        price: 25.99,
        thumbnail: 'https://images.unsplash.com/photo-1598880940371-c756e015fea1?w=300&h=300&fit=crop',
        description: 'Excellent air purifier, thrives in low light'
      },
      {
        id: 2,
        name: 'Spider Plant',
        price: 18.99,
        thumbnail: 'https://images.unsplash.com/photo-1572688484279-a2e897067b2d?w=300&h=300&fit=crop',
        description: 'Easy to care for, produces baby plants'
      },
      {
        id: 3,
        name: 'Peace Lily',
        price: 29.99,
        thumbnail: 'https://images.unsplash.com/photo-1593691509543-c55ce32e045c?w=300&h=300&fit=crop',
        description: 'Beautiful white flowers, removes toxins'
      },
      {
        id: 4,
        name: 'Boston Fern',
        price: 22.99,
        thumbnail: 'https://images.unsplash.com/photo-1596329698808-69610244342a?w=300&h=300&fit=crop',
        description: 'Lush green fronds, natural humidifier'
      },
      {
        id: 5,
        name: 'Aloe Vera',
        price: 15.99,
        thumbnail: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=300&h=300&fit=crop',
        description: 'Medicinal properties, easy maintenance'
      },
      {
        id: 6,
        name: 'Rubber Plant',
        price: 32.99,
        thumbnail: 'https://images.unsplash.com/photo-1610555356070-d0efb6505f81?w=300&h=300&fit=crop',
        description: 'Large glossy leaves, effective air cleaner'
      }
    ],
    'Low Light Plants': [
      {
        id: 7,
        name: 'ZZ Plant',
        price: 27.99,
        thumbnail: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=300&h=300&fit=crop',
        description: 'Extremely hardy, tolerates neglect'
      },
      {
        id: 8,
        name: 'Pothos',
        price: 16.99,
        thumbnail: 'https://images.unsplash.com/photo-1596724857861-d277d5e25133?w=300&h=300&fit=crop',
        description: 'Trailing vine, very forgiving'
      },
      {
        id: 9,
        name: 'Cast Iron Plant',
        price: 34.99,
        thumbnail: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300&h=300&fit=crop',
        description: 'Nearly indestructible, dark green leaves'
      },
      {
        id: 10,
        name: 'Chinese Evergreen',
        price: 24.99,
        thumbnail: 'https://images.unsplash.com/photo-1598544668803-3c62f443898c?w=300&h=300&fit=crop',
        description: 'Colorful foliage, low light tolerant'
      },
      {
        id: 11,
        name: 'Dracaena',
        price: 28.99,
        thumbnail: 'https://images.unsplash.com/photo-1611211232932-da3113c5b960?w=300&h=300&fit=crop',
        description: 'Tall and elegant, air purifying'
      },
      {
        id: 12,
        name: 'Philodendron',
        price: 19.99,
        thumbnail: 'https://images.unsplash.com/photo-1612363228106-89643548d662?w=300&h=300&fit=crop',
        description: 'Heart-shaped leaves, easy care'
      }
    ],
    'Succulents': [
      {
        id: 13,
        name: 'Echeveria',
        price: 12.99,
        thumbnail: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=300&h=300&fit=crop',
        description: 'Rosette-shaped, beautiful colors'
      },
      {
        id: 14,
        name: 'Jade Plant',
        price: 21.99,
        thumbnail: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=300&h=300&fit=crop',
        description: 'Symbol of good luck, long-lived'
      },
      {
        id: 15,
        name: 'Aloe Vera Mini',
        price: 9.99,
        thumbnail: 'https://images.unsplash.com/photo-1567689265664-1c48de61db0b?w=300&h=300&fit=crop',
        description: 'Compact size, healing gel'
      },
      {
        id: 16,
        name: 'Haworthia',
        price: 11.99,
        thumbnail: 'https://images.unsplash.com/photo-1551893665-f843f600794e?w=300&h=300&fit=crop',
        description: 'Zebra stripes, small and cute'
      },
      {
        id: 17,
        name: 'Sedum',
        price: 14.99,
        thumbnail: 'https://images.unsplash.com/photo-1520302630591-a6e1b5e0d34d?w=300&h=300&fit=crop',
        description: 'Ground cover, spreads easily'
      },
      {
        id: 18,
        name: 'Cactus Mix',
        price: 17.99,
        thumbnail: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=300&h=300&fit=crop',
        description: 'Variety pack, low maintenance'
      }
    ]
  };

  const isInCart = (plantId) => {
    return cartItems.some(item => item.id === plantId);
  };

  const handleAddToCart = (plant) => {
    if (!isInCart(plant.id)) {
      dispatch(addItem(plant));
    }
  };

  return (
    <div className="product-list-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-brand">
          <button onClick={onShowHome} className="nav-brand-btn">Paradise Nursery</button>
        </div>
        <div className="nav-links">
          <button onClick={onShowHome} className="nav-link">Home</button>
          <button onClick={onShowProducts} className="nav-link">Plants</button>
          <button onClick={onShowCart} className="nav-link cart-link">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{totalQuantity}</span>
          </button>
        </div>
      </nav>

      {/* Product List Content */}
      <div className="product-list-content">
        <h1 className="page-title">Our Plant Collection</h1>
        
        {Object.entries(plants).map(([category, categoryPlants]) => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="plants-grid">
              {categoryPlants.map((plant) => (
                <div key={plant.id} className="plant-card">
                  <div className="plant-image-container">
                    <img 
                      src={plant.thumbnail} 
                      alt={plant.name} 
                      className="plant-image"
                    />
                  </div>
                  <div className="plant-info">
                    <h3 className="plant-name">{plant.name}</h3>
                    <p className="plant-description">{plant.description}</p>
                    <p className="plant-price">${plant.price.toFixed(2)}</p>
                    <button
                      className={`add-to-cart-btn ${isInCart(plant.id) ? 'disabled' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.id)}
                    >
                      {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
