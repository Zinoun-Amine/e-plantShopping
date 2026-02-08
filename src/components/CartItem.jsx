import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onShowProducts, onShowCart, onShowHome }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const totalAmount = useSelector(state => state.cart.totalAmount);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  // Calculate total cost for each item
  const getItemTotal = (item) => {
    return item.price * item.quantity;
  };

  const handleIncrement = (id, currentQuantity) => {
    dispatch(updateQuantity({ id, quantity: currentQuantity + 1 }));
  };

  const handleDecrement = (id, currentQuantity) => {
    if (currentQuantity > 1) {
      dispatch(updateQuantity({ id, quantity: currentQuantity - 1 }));
    }
  };

  const handleDelete = (id) => {
    dispatch(removeItem(id));
  };

  const handleCheckout = () => {
    alert('Coming Soon! Thank you for shopping with Paradise Nursery.');
  };

  return (
    <div className="cart-container">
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

      {/* Cart Content */}
      <div className="cart-content">
        <h1 className="cart-title">Shopping Cart</h1>
        
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any plants yet.</p>
            <button onClick={onShowProducts} className="continue-shopping-btn">
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items-container">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-image-container">
                    <img 
                      src={item.thumbnail} 
                      alt={item.name} 
                      className="item-image"
                    />
                  </div>
                  
                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-unit-price">${item.price.toFixed(2)} each</p>
                  </div>
                  
                  <div className="item-quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => handleDecrement(item.id, item.quantity)}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>
                    <span className="quantity-display">{item.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => handleIncrement(item.id, item.quantity)}
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="item-total">
                    <p className="total-label">Total</p>
                    <p className="total-amount">
                      ${getItemTotal(item).toFixed(2)}
                    </p>
                  </div>
                  
                  <button 
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                    title="Remove from cart"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="summary-row">
                <span>Total Items:</span>
                <span>{totalQuantity}</span>
              </div>
              <div className="summary-row total">
                <span>Total Amount:</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              
              <div className="cart-actions">
                <button onClick={onShowProducts} className="continue-shopping-btn">
                  ← Continue Shopping
                </button>
                <button 
                  className="checkout-btn"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartItem;
