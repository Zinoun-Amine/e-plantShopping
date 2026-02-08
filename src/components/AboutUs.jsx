import React from 'react';
import './AboutUs.css';

const AboutUs = ({ onShowProducts, onShowCart, onShowHome }) => {
  return (
    <div className="about-us-container">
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
          </button>
        </div>
      </nav>

      <div className="about-us-content">
        <h1>About Paradise Nursery</h1>
        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            Paradise Nursery was founded in 2010 with a simple mission: to bring the beauty and 
            benefits of nature into every home. What started as a small family-owned greenhouse 
            has grown into a thriving online nursery, serving plant lovers across the country.
          </p>
          <p>
            We believe that plants do more than just decorate a space – they purify the air, 
            reduce stress, and bring life to any environment. Our team of expert horticulturists 
            carefully selects and nurtures each plant before it reaches your doorstep.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Our Commitment</h2>
          <p>
            At Paradise Nursery, we are committed to providing the highest quality houseplants 
            and exceptional customer service. Every plant in our collection is:
          </p>
          <ul>
            <li>Hand-selected for health and vitality</li>
            <li>Grown using sustainable and eco-friendly practices</li>
            <li>Carefully packaged to ensure safe delivery</li>
            <li>Backed by our 30-day plant health guarantee</li>
          </ul>
        </div>
        
        <div className="about-section">
          <h2>Our Collection</h2>
          <p>
            We offer a diverse selection of houseplants to suit every space and skill level. 
            From low-maintenance succulents and air-purifying foliage plants to rare and exotic 
            specimens, our collection has something for everyone. Whether you are a seasoned 
            plant parent or just starting your green journey, we are here to help you find 
            the perfect plant companion.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Contact Us</h2>
          <p>
            Have questions about plant care or need help choosing the right plant? 
            Our friendly team is here to help!
          </p>
          <div className="contact-info">
            <p><strong>Email:</strong> info@paradisenursery.com</p>
            <p><strong>Phone:</strong> (555) 123-4567</p>
            <p><strong>Address:</strong> 123 Garden Lane, Green Valley, CA 90210</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
