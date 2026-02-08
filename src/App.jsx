import React, { useState } from 'react';
import { Provider } from 'react-redux';
import store from './store/store';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import AboutUs from './components/AboutUs';
import './App.css';

// Landing Page Component
const LandingPage = ({ setShowProductList }) => {
  return (
    <div className="landing-page">
      <div className="landing-overlay">
        <div className="landing-content">
          <h1 className="company-name">Paradise Nursery</h1>
          <p className="tagline">Bring Nature Home</p>
          <p className="description">
            Discover our beautiful collection of houseplants, carefully curated to bring 
            life, freshness, and tranquility to your living spaces.
          </p>
          <button 
            className="get-started-btn"
            onClick={() => setShowProductList(true)}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [showProductList, setShowProductList] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const handleShowProducts = () => {
    setShowProductList(true);
    setShowCart(false);
    setShowAbout(false);
  };

  const handleShowCart = () => {
    setShowCart(true);
    setShowProductList(false);
    setShowAbout(false);
  };

  const handleShowHome = () => {
    setShowProductList(false);
    setShowCart(false);
    setShowAbout(false);
  };

  const handleShowAbout = () => {
    setShowAbout(true);
    setShowProductList(false);
    setShowCart(false);
  };

  return (
    <Provider store={store}>
      <div className="app-container">
        {showAbout ? (
          <AboutUs 
            onShowProducts={handleShowProducts}
            onShowCart={handleShowCart}
            onShowHome={handleShowHome}
          />
        ) : showCart ? (
          <CartItem 
            onShowProducts={handleShowProducts}
            onShowCart={handleShowCart}
            onShowHome={handleShowHome}
          />
        ) : showProductList ? (
          <ProductList 
            onShowProducts={handleShowProducts}
            onShowCart={handleShowCart}
            onShowHome={handleShowHome}
            onShowAbout={handleShowAbout}
          />
        ) : (
          <LandingPage setShowProductList={setShowProductList} />
        )}
      </div>
    </Provider>
  );
}

export default App;
